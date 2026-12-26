"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var store_exports = {};
__export(store_exports, {
  DEFAULT_CONSUMPTION_FACTOR: () => DEFAULT_CONSUMPTION_FACTOR,
  Store: () => Store
});
module.exports = __toCommonJS(store_exports);
var import_loggingController = require("./loggingController");
const DEFAULT_CONSUMPTION_FACTOR = 1;
class Store {
  constructor(adapter, username, password, instance, consumptionFactor, apiLevel, useDeviceMac, deviceMac) {
    this.adapter = adapter;
    this.username = username;
    this.password = password;
    this.instance = instance;
    this.consumptionFactor = consumptionFactor;
    this.apiLevel = apiLevel ?? this.apiLevel;
    this.useDeviceMac = useDeviceMac ?? this.useDeviceMac;
    if (useDeviceMac) {
      this.device = deviceMac ?? this.device;
    }
    this.setupEndpoints();
    this.logger = new import_loggingController.Logger(this.adapter);
  }
  adapter;
  username;
  password;
  instance;
  consumptionFactor;
  static modes = [-1, 0, 1, 2];
  apiLevel = 3;
  useDeviceMac = false;
  cloudURL = null;
  device;
  product;
  isOnline = false;
  mode = 2;
  logger;
  tokenManager;
  getConsumptionFactor() {
    return this.consumptionFactor;
  }
  setTokenManager(tokenManager) {
    this.tokenManager = tokenManager;
  }
  getDpRoot() {
    return `midas-aquatemp.${this.instance}`;
  }
  /**
   * Single place that writes the reachability states, so that `unreachable` is always the inverse of `online`.
   *
   * @param isOnline Whether the device is reachable via the cloud API
   */
  async saveOnlineState(isOnline) {
    this.isOnline = isOnline;
    await this.saveValue("info.connection", isOnline);
    await this.saveValue("online", isOnline);
    await this.saveValue("unreachable", !isOnline);
  }
  async resetOnError() {
    this.tokenManager?.resetToken();
    this.device = "";
    await this.saveOnlineState(false);
  }
  async resetDeviceOnly() {
    this.device = "";
    await this.saveOnlineState(false);
  }
  async resetAndHandleErrorWithSentry(title, e) {
    await this.resetOnError();
    this.logger.errorHandler(title, e);
  }
  setMode(mode) {
    this.mode = mode;
  }
  getMode() {
    return this.mode;
  }
  isValidMode(curr) {
    return Store.modes.includes(curr);
  }
  async saveValue(key, value) {
    await this.adapter.setState(this.getStateIdByKey(key), value ?? null, true);
  }
  getStateIdByKey(key) {
    return `${this.getDpRoot()}.${key}`;
  }
  async clearStateValues() {
    await this.saveValue("error", true);
    await this.saveValue("consumption", 0);
    await this.saveValue("state", false);
    await this.saveValue("rawJSON", null);
  }
  getSUrl() {
    return this.apiLevel < 3 ? `${this.cloudURL}/app/device/control.json` : `${this.cloudURL}/app/device/control`;
  }
  getSUrlUpdateDeviceId() {
    return this.apiLevel < 3 ? `${this.cloudURL}/app/device/getDataByCode.json` : `${this.cloudURL}/app/device/getDataByCode`;
  }
  getOptionsAndSUrl() {
    const options = { password: this.password.hashed, type: "2" };
    return this.apiLevel < 3 ? {
      sUrl: `${this.cloudURL}/app/user/login.json`,
      options: {
        user_name: this.username,
        ...options
      }
    } : {
      sUrl: `${this.cloudURL}/app/user/login`,
      options: {
        userName: this.username,
        ...options
      }
    };
  }
  getUpdateDeviceStatusSUrl() {
    return this.apiLevel < 3 ? `${this.cloudURL}/app/device/getDeviceStatus.json` : `${this.cloudURL}/app/device/getDeviceStatus`;
  }
  getUpdateDeviceIdSUrl() {
    return this.apiLevel < 3 ? `${this.cloudURL}/app/device/deviceList.json` : `${this.cloudURL}/app/device/deviceList`;
  }
  setupEndpoints() {
    this.cloudURL = this.apiLevel == 3 ? "https://cloud.linked-go.com:449/crmservice/api" : "https://cloud.linked-go.com/cloudservice/api";
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_CONSUMPTION_FACTOR,
  Store
});
//# sourceMappingURL=store.js.map
