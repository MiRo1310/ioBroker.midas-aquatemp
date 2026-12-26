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
var valueObject_exports = {};
__export(valueObject_exports, {
  Password: () => Password
});
module.exports = __toCommonJS(valueObject_exports);
var import_node_crypto = require("node:crypto");
class Password {
  #hashed;
  constructor(hashed) {
    this.#hashed = hashed;
  }
  static create(value) {
    if (typeof value !== "string" || value === "") {
      return void 0;
    }
    return new Password((0, import_node_crypto.createHash)("md5").update(value).digest("hex"));
  }
  get hashed() {
    return this.#hashed;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Password
});
//# sourceMappingURL=valueObject.js.map
