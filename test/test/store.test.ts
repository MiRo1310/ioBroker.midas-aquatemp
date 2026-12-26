import { expect } from 'chai';
import { beforeEach, describe, it } from 'mocha';
import { DEFAULT_CONSUMPTION_FACTOR, Store } from '../../src/lib/store.ts';
import type { MidasAquatemp } from '../../src/main.ts';
import { TokenManager } from '../../src/lib/tokenManager.ts';
import { ApiClient } from '../../src/lib/apiClient.ts';
import { utils } from '@iobroker/testing';
import type { InstanceNumber, UserName } from '../../src/lib/types.ts';
import { Password } from '../../src/lib/valueObject.ts';

const TEST_INSTANCE_NUMBER = 0 as InstanceNumber;
const TEST_PASSWORD = Password.create('pass') as Password;

const { adapter } = utils.unit.createMocks({});

describe('Store', () => {
    let store: Store;

    beforeEach(() => {
        store = new Store(
            adapter as unknown as MidasAquatemp,
            'user@test.com' as UserName,
            Password.create('password123') as Password,
            TEST_INSTANCE_NUMBER,
            DEFAULT_CONSUMPTION_FACTOR,
        );
    });

    describe('getDpRoot', () => {
        it('returns correct data point root path for instance 0', () => {
            expect(store.getStateIdByKey('mode')).to.equal('midas-aquatemp.0.mode');
        });

        it('includes instance number in the path', () => {
            const s = new Store(
                adapter as unknown as MidasAquatemp,
                'user' as UserName,
                TEST_PASSWORD,
                5 as InstanceNumber,
                DEFAULT_CONSUMPTION_FACTOR,
            );
            expect(s.getStateIdByKey('state')).to.equal('midas-aquatemp.5.state');
        });
    });

    describe('setMode / getMode', () => {
        it('defaults to mode 2 (auto)', () => {
            expect(store.getMode()).to.equal(2);
        });

        it('returns the mode that was set', () => {
            store.setMode(-1);
            expect(store.getMode()).to.equal(-1);

            store.setMode(0);
            expect(store.getMode()).to.equal(0);

            store.setMode(1);
            expect(store.getMode()).to.equal(1);
        });
    });

    describe('isValidMode', () => {
        it('returns true for all valid modes (-1, 0, 1, 2)', () => {
            expect(store.isValidMode(-1)).to.be.true;
            expect(store.isValidMode(0)).to.be.true;
            expect(store.isValidMode(1)).to.be.true;
            expect(store.isValidMode(2)).to.be.true;
        });

        it('returns false for invalid modes', () => {
            expect(store.isValidMode(3)).to.be.false;
            expect(store.isValidMode(-2)).to.be.false;
            expect(store.isValidMode(99)).to.be.false;
        });
    });

    describe('constructor defaults', () => {
        it('applies default apiLevel 3', () => {
            expect(store.apiLevel).to.equal(3);
        });

        it('applies custom apiLevel', () => {
            const s = new Store(
                adapter as unknown as MidasAquatemp,
                'u' as UserName,
                TEST_PASSWORD,
                TEST_INSTANCE_NUMBER,
                DEFAULT_CONSUMPTION_FACTOR,
                2,
            );
            expect(s.apiLevel).to.equal(2);
        });

        it('sets device from deviceMac when useDeviceMac is true', () => {
            const mac = 'AA:BB:CC:DD:EE:FF';
            const s = new Store(
                adapter as unknown as MidasAquatemp,
                'u' as UserName,
                TEST_PASSWORD,
                TEST_INSTANCE_NUMBER,
                DEFAULT_CONSUMPTION_FACTOR,
                3,
                true,
                mac,
            );
            expect(s.device).to.equal(mac);
            expect(s.useDeviceMac).to.be.true;
        });

        it('ignores deviceMac when useDeviceMac is false', () => {
            const s = new Store(
                adapter as unknown as MidasAquatemp,
                'u' as UserName,
                TEST_PASSWORD,
                TEST_INSTANCE_NUMBER,
                DEFAULT_CONSUMPTION_FACTOR,
                3,
                false,
                'AA:BB:CC',
            );
            expect(s.device).to.be.undefined;
        });
    });

    describe('resetOnErrorHandler', () => {
        let tokenManager: TokenManager;
        let storeV3: Store;
        beforeEach(() => {
            storeV3 = new Store(
                adapter as unknown as MidasAquatemp,
                'user@test.com' as UserName,
                TEST_PASSWORD,
                TEST_INSTANCE_NUMBER,
                DEFAULT_CONSUMPTION_FACTOR,
                3,
            );
            const apiClient = new ApiClient(storeV3);
            tokenManager = new TokenManager(storeV3, apiClient);
        });

        it('clears token, device and reachable flag', async () => {
            (tokenManager as any).token = 'some-token';
            storeV3.device = 'device-123';
            storeV3.isOnline = true;

            await storeV3.resetOnError();
            expect(tokenManager.getValidTokenOrNull()).to.be.null;
            expect(storeV3.device).to.equal('');
            expect(storeV3.isOnline).to.be.false;
            const online = await adapter.getStateAsync('midas-aquatemp.0.online');
            expect(online?.val).to.be.false;
            const unreachable = await adapter.getStateAsync('midas-aquatemp.0.unreachable');
            expect(unreachable?.val).to.be.true;
        });
    });

    describe('resetDeviceOnly', () => {
        let tokenManager: TokenManager;
        let storeV3: Store;
        beforeEach(() => {
            storeV3 = new Store(
                adapter as unknown as MidasAquatemp,
                'user@test.com' as UserName,
                TEST_PASSWORD,
                TEST_INSTANCE_NUMBER,
                DEFAULT_CONSUMPTION_FACTOR,
                3,
            );
            const apiClient = new ApiClient(storeV3);
            tokenManager = new TokenManager(storeV3, apiClient);
        });

        it('clears device and reachable but keeps the token', async () => {
            (tokenManager as any).token = 'some-token';
            storeV3.device = 'device-123';
            storeV3.isOnline = true;

            await storeV3.resetDeviceOnly();

            expect(tokenManager.getValidTokenOrNull()).to.equal('some-token');
            expect(storeV3.device).to.equal('');
            expect(storeV3.isOnline).to.be.false;
            const online = await adapter.getStateAsync('midas-aquatemp.0.online');
            expect(online?.val).to.be.false;
            const unreachable = await adapter.getStateAsync('midas-aquatemp.0.unreachable');
            expect(unreachable?.val).to.be.true;
        });
    });

    describe('saveOnlineState', () => {
        for (const isOnline of [true, false]) {
            it(`writes unreachable as the inverse of online (online=${isOnline})`, async () => {
                await store.saveOnlineState(isOnline);

                const val = async (key: string): Promise<unknown> =>
                    (await adapter.getStateAsync(`midas-aquatemp.0.${key}`))?.val;
                expect(store.isOnline).to.equal(isOnline);
                expect(await val('info.connection')).to.equal(isOnline);
                expect(await val('online')).to.equal(isOnline);
                expect(await val('unreachable')).to.equal(!isOnline);
            });
        }
    });

    describe('clearStateValues', () => {
        it('sets initial error=true, consumption=0, state=false, rawJSON=null', async () => {
            await store.clearStateValues();

            const error = await adapter.getStateAsync('midas-aquatemp.0.error');
            const consumption = await adapter.getStateAsync('midas-aquatemp.0.consumption');
            const state = await adapter.getStateAsync('midas-aquatemp.0.state');
            const rawJSON = await adapter.getStateAsync('midas-aquatemp.0.rawJSON');

            expect(error?.val).to.be.true;
            expect(consumption?.val).to.equal(0);
            expect(state?.val).to.be.false;
            expect(rawJSON?.val).to.be.null;
        });
    });

    describe('getStateIdByKey', () => {
        it('returns correct full path for a simple key', () => {
            expect(store.getStateIdByKey('mode')).to.equal('midas-aquatemp.0.mode');
        });

        it('returns correct full path for info.connection', () => {
            expect(store.getStateIdByKey('info.connection')).to.equal('midas-aquatemp.0.info.connection');
        });

        it('includes instance number in the path', () => {
            const store1 = new Store(
                adapter as unknown as MidasAquatemp,
                'user' as UserName,
                TEST_PASSWORD,
                5 as InstanceNumber,
                DEFAULT_CONSUMPTION_FACTOR,
            );
            expect(store1.getStateIdByKey('state')).to.equal('midas-aquatemp.5.state');
        });
    });
});
