import type { MidasAquatemp } from '../main';
import { Logger } from './loggingController';
import type { TokenManager } from './tokenManager';
import type { ConsumptionFactor, InstanceNumber, UserName } from './types';
import type { Password } from './valueObject';

export type TMode = -1 | 0 | 1 | 2;

export type StateKey =
    | 'error'
    | 'mode'
    | 'info.connection'
    | 'online'
    | 'unreachable'
    | 'errorLevel'
    | 'errorCode'
    | 'errorMessage'
    | 'DeviceCode'
    | 'ProductCode'
    | 'rawJSON'
    | 'consumption'
    | 'suctionTemp'
    | 'tempIn'
    | 'tempOut'
    | 'coilTemp'
    | 'ambient'
    | 'voltage'
    | 'rotor'
    | 'tempSet'
    | 'silent'
    | 'flowSwitch'
    | 'state'
    | 'exhaust';

export const DEFAULT_CONSUMPTION_FACTOR = 1 as ConsumptionFactor;

export class Store {
    static readonly modes: TMode[] = [-1, 0, 1, 2];
    public readonly apiLevel: number = 3;
    public readonly useDeviceMac: boolean = false;
    public cloudURL: string | null = null;
    public device?: string;
    public product?: string;
    public isOnline = false;
    private mode: TMode = 2;
    public readonly logger: Logger;
    private tokenManager?: TokenManager;

    constructor(
        public readonly adapter: MidasAquatemp,
        public readonly username: UserName,
        private readonly password: Password,
        public readonly instance: InstanceNumber,
        private consumptionFactor: ConsumptionFactor,
        apiLevel?: number,
        useDeviceMac?: boolean,
        deviceMac?: string,
    ) {
        this.apiLevel = apiLevel ?? this.apiLevel;
        this.useDeviceMac = useDeviceMac ?? this.useDeviceMac;
        if (useDeviceMac) {
            this.device = deviceMac ?? this.device;
        }
        this.setupEndpoints();
        this.logger = new Logger(this.adapter);
    }

    public getConsumptionFactor(): ConsumptionFactor {
        return this.consumptionFactor;
    }

    public setTokenManager(tokenManager: TokenManager): void {
        this.tokenManager = tokenManager;
    }

    private getDpRoot(): string {
        return `midas-aquatemp.${this.instance}`;
    }

    /**
     * Single place that writes the reachability states, so that `unreachable` is always the inverse of `online`.
     *
     * @param isOnline Whether the device is reachable via the cloud API
     */
    public async saveOnlineState(isOnline: boolean): Promise<void> {
        this.isOnline = isOnline;
        await this.saveValue('info.connection', isOnline);
        await this.saveValue('online', isOnline);
        await this.saveValue('unreachable', !isOnline);
    }

    public async resetOnError(): Promise<void> {
        this.tokenManager?.resetToken();
        this.device = '';
        await this.saveOnlineState(false);
    }

    public async resetDeviceOnly(): Promise<void> {
        this.device = '';
        await this.saveOnlineState(false);
    }

    public async resetAndHandleErrorWithSentry(title: string, e: any): Promise<void> {
        await this.resetOnError();
        this.logger.errorHandler(title, e);
    }

    public setMode(mode: TMode): void {
        this.mode = mode;
    }

    public getMode(): TMode {
        return this.mode;
    }

    public isValidMode(curr: number): curr is TMode {
        return Store.modes.includes(curr as TMode);
    }

    public async saveValue(key: StateKey, value?: ioBroker.StateValue): Promise<void> {
        await this.adapter.setState(this.getStateIdByKey(key), value ?? null, true);
    }

    public getStateIdByKey(key: StateKey): string {
        return `${this.getDpRoot()}.${key}`;
    }

    public async clearStateValues(): Promise<void> {
        await this.saveValue('error', true);
        await this.saveValue('consumption', 0);
        await this.saveValue('state', false);
        await this.saveValue('rawJSON', null);
    }

    public getSUrl(): string {
        return this.apiLevel < 3 ? `${this.cloudURL}/app/device/control.json` : `${this.cloudURL}/app/device/control`;
    }

    public getSUrlUpdateDeviceId(): string {
        return this.apiLevel < 3
            ? `${this.cloudURL}/app/device/getDataByCode.json`
            : `${this.cloudURL}/app/device/getDataByCode`;
    }

    public getOptionsAndSUrl(): {
        sUrl: string;
        options: {
            userName?: UserName;
            user_name?: string;
            password: string;
            type: string;
        };
    } {
        const options = { password: this.password.hashed, type: '2' };
        return this.apiLevel < 3
            ? {
                  sUrl: `${this.cloudURL}/app/user/login.json`,
                  options: {
                      user_name: this.username,
                      ...options,
                  },
              }
            : {
                  sUrl: `${this.cloudURL}/app/user/login`,
                  options: {
                      userName: this.username,
                      ...options,
                  },
              };
    }

    public getUpdateDeviceStatusSUrl(): string {
        return this.apiLevel < 3
            ? `${this.cloudURL}/app/device/getDeviceStatus.json`
            : `${this.cloudURL}/app/device/getDeviceStatus`;
    }

    public getUpdateDeviceIdSUrl(): string {
        return this.apiLevel < 3
            ? `${this.cloudURL}/app/device/deviceList.json`
            : `${this.cloudURL}/app/device/deviceList`;
    }

    private setupEndpoints(): void {
        this.cloudURL =
            this.apiLevel == 3
                ? 'https://cloud.linked-go.com:449/crmservice/api'
                : 'https://cloud.linked-go.com/cloudservice/api';
    }
}
