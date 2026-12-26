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
var tokenManager_exports = {};
__export(tokenManager_exports, {
  TokenManager: () => TokenManager
});
module.exports = __toCommonJS(tokenManager_exports);
var import_utils = require("./utils");
var import_apiClient = require("./apiClient");
var import_consecutiveErrorTracker = require("./consecutiveErrorTracker");
class TokenManager {
  constructor(store, apiClient) {
    this.store = store;
    this.apiClient = apiClient;
    store.setTokenManager(this);
    this.errorHandler = new import_consecutiveErrorTracker.ConsecutiveErrorTracker(
      (error) => this.store.resetAndHandleErrorWithSentry("Error in updateToken", error),
      this.store.adapter
    );
  }
  store;
  apiClient;
  token = null;
  deviceController;
  errorHandler;
  setDeviceController(deviceController) {
    this.deviceController = deviceController;
  }
  async ensureValidToken() {
    if (this.isValidToken()) {
      return;
    }
    try {
      await this.fetchToken();
    } catch (error) {
      throw new import_apiClient.ResetError("GetToken", { cause: error, sendToSentry: !(error instanceof import_apiClient.ApiError) });
    }
  }
  async fetchToken() {
    const { logger } = this.store;
    logger.debug("Requesting new authentication token");
    const { sUrl, options } = this.store.getOptionsAndSUrl();
    const data = await this.apiClient.request(sUrl, options);
    const token = data?.object_result?.["x-token"] ?? data?.objectResult?.["x-token"] ?? null;
    this.token = token;
    if (token) {
      logger.info("Authentication successful");
    } else {
      logger.error(`Login failed: ${JSON.stringify(data)}`);
      await this.store.resetOnError();
    }
  }
  async updateTokenAndDeviceId() {
    try {
      await this.ensureValidToken();
      if (!this.isValidToken()) {
        return;
      }
      if (!this.deviceController) {
        this.store.logger.warn("DeviceController not set \u2014 cannot update device");
        return;
      }
      if (this.store.useDeviceMac) {
        await this.deviceController.updateDeviceStatus();
        return;
      }
      await this.deviceController.fetchDevice();
      this.errorHandler.resetErrors();
    } catch (error) {
      await this.store.resetOnError();
      await this.errorHandler.addError(error);
    }
  }
  resetToken() {
    this.token = null;
  }
  getValidTokenOrNull() {
    if (this.isValidToken()) {
      return this.token;
    }
    this.store.adapter.log.debug("No valid token available");
    return null;
  }
  isValidToken() {
    return (0, import_utils.isDefined)(this.token) && this.token !== "";
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  TokenManager
});
//# sourceMappingURL=tokenManager.js.map
