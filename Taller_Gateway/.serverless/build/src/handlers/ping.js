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

// src/handlers/ping.ts
var ping_exports = {};
__export(ping_exports, {
  ping: () => ping
});
module.exports = __toCommonJS(ping_exports);
async function ping(event) {
  console.log("Evento desde apigateway: ", event);
  console.log("Hola desde la lambda ping!");
  console.log("Actualizar gateway");
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      success: true,
      message: "Hola desde la Lambda PING!"
    })
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ping
});
//# sourceMappingURL=ping.js.map
