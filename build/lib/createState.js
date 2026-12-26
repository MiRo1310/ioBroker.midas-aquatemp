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
var createState_exports = {};
__export(createState_exports, {
  createObjects: () => createObjects
});
module.exports = __toCommonJS(createState_exports);
const createObjects = async (store) => {
  const { logger, adapter } = store;
  const tempState = {
    type: "number",
    role: "value.temperature",
    unit: "\xB0C",
    def: 0
  };
  const booleanState = {
    type: "boolean",
    role: "state",
    def: false
  };
  const stringState = {
    type: "string",
    def: "",
    role: "state"
  };
  const powerState = {
    type: "number",
    role: "value.power",
    unit: "W",
    def: 0
  };
  const objects = [
    {
      id: store.getStateIdByKey("ambient"),
      name: {
        en: "Ambient temperature",
        de: "Umgebungstemperatur",
        ru: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",
        pt: "Temperatura ambiente",
        nl: "Omgevingstemperatuur",
        fr: "Temp\xE9rature ambiante",
        it: "Temperatura ambiente",
        es: "Temperatura ambiente",
        pl: "Temperatura otoczenia",
        uk: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043D\u0430\u0432\u043A\u043E\u043B\u0438\u0448\u043D\u044C\u043E\u0433\u043E \u0441\u0435\u0440\u0435\u0434\u043E\u0432\u0438\u0449\u0430",
        "zh-cn": "\u73AF\u5883\u6E29\u5EA6"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("info.connection"),
      name: {
        en: "Connection",
        de: "Verbindung",
        ru: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435",
        pt: "Conex\xE3o",
        nl: "Verbinding",
        fr: "Connexion",
        it: "Connessione",
        es: "Conexi\xF3n",
        pl: "Po\u0142\u0105czenie",
        uk: "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044F",
        "zh-cn": "\u8FDE\u63A5"
      },
      ...booleanState,
      role: "indicator.connected"
    },
    {
      id: store.getStateIdByKey("online"),
      name: {
        en: "Online",
        de: "Online",
        ru: "\u041E\u043D\u043B\u0430\u0439\u043D",
        pt: "Online",
        nl: "Online",
        fr: "En ligne",
        it: "Online",
        es: "En l\xEDnea",
        pl: "Online",
        uk: "\u041E\u043D\u043B\u0430\u0439\u043D",
        "zh-cn": "\u5728\u7EBF"
      },
      ...booleanState,
      role: "indicator.reachable"
    },
    {
      id: store.getStateIdByKey("unreachable"),
      name: {
        en: "Unreachable",
        de: "Nicht erreichbar",
        ru: "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
        pt: "Inacess\xEDvel",
        nl: "Onbereikbaar",
        fr: "Injoignable",
        it: "Non raggiungibile",
        es: "Inaccesible",
        pl: "Nieosi\u0105galny",
        uk: "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
        "zh-cn": "\u65E0\u6CD5\u8BBF\u95EE"
      },
      ...booleanState,
      role: "indicator.maintenance.unreach",
      def: true
    },
    {
      id: store.getStateIdByKey("consumption"),
      name: {
        en: "Power consumption",
        de: "Stromverbrauch",
        ru: "\u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u044D\u043D\u0435\u0440\u0433\u0438\u0438",
        pt: "Consumo de energia",
        nl: "Energieverbruik",
        fr: "Consommation d'\xE9nergie",
        it: "Consumo energetico",
        es: "Consumo de energ\xEDa",
        pl: "Zu\u017Cycie energii",
        uk: "\u0421\u043F\u043E\u0436\u0438\u0432\u0430\u043D\u0430 \u043F\u043E\u0442\u0443\u0436\u043D\u0456\u0441\u0442\u044C",
        "zh-cn": "\u7535\u529B\u6D88\u8017"
      },
      ...powerState
    },
    {
      id: store.getStateIdByKey("voltage"),
      name: {
        en: "Voltage",
        de: "Spannung",
        ru: "\u041D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435",
        pt: "Tensao",
        nl: "Spanning",
        fr: "Tension",
        it: "Tensione",
        es: "Tension",
        pl: "Napiecie",
        uk: "Napruha",
        "zh-cn": "\u7535\u538B"
      },
      type: "number",
      role: "value.voltage",
      unit: "V",
      def: 0
    },
    {
      id: store.getStateIdByKey("error"),
      name: {
        en: "Error",
        de: "Fehler",
        ru: "\u041E\u0448\u0438\u0431\u043A\u0430",
        pt: "Erro",
        nl: "Fout",
        fr: "Erreur",
        it: "Errore",
        es: "Error",
        pl: "B\u0142\u0105d",
        uk: "\u041F\u043E\u043C\u0438\u043B\u043A\u0430",
        "zh-cn": "\u9519\u8BEF"
      },
      ...booleanState,
      role: "indicator.error"
    },
    {
      id: store.getStateIdByKey("errorCode"),
      name: {
        en: "Error code",
        de: "Fehlercode",
        ru: "\u041A\u043E\u0434 \u043E\u0448\u0438\u0431\u043A\u0438",
        pt: "C\xF3digo de erro",
        nl: "Foutcode",
        fr: "Code d'erreur",
        it: "Codice errore",
        es: "C\xF3digo de error",
        pl: "Kod b\u0142\u0119du",
        uk: "\u041A\u043E\u0434 \u043F\u043E\u043C\u0438\u043B\u043A\u0438",
        "zh-cn": "\u9519\u8BEF\u4EE3\u7801"
      },
      ...stringState,
      role: "text"
    },
    {
      id: store.getStateIdByKey("errorLevel"),
      name: {
        en: "Error level",
        de: "Fehlerlevel",
        ru: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u0448\u0438\u0431\u043E\u043A",
        pt: "N\xEDvel de erro",
        nl: "Foutniveau",
        fr: "Niveau d'erreur",
        it: "Livello di errore",
        es: "Nivel de error",
        pl: "Poziom b\u0142\u0119du",
        uk: "\u0420\u0456\u0432\u0435\u043D\u044C \u043F\u043E\u043C\u0438\u043B\u043E\u043A",
        "zh-cn": "\u9519\u8BEF\u7EA7\u522B"
      },
      type: "number",
      def: 0,
      role: "state"
    },
    {
      id: store.getStateIdByKey("errorMessage"),
      name: {
        en: "Errormessage",
        de: "Fehlermeldung",
        ru: "\u041E\u0448\u0438\u0431\u043A\u0438",
        pt: "Erro",
        nl: "Foutmelding",
        fr: "Message d'erreur",
        it: "Messaggio di errore",
        es: "Errores",
        pl: "Errormessage",
        uk: "\u041F\u043E\u043C\u0438\u043B\u043A\u0430",
        "zh-cn": "\u9519\u8BEF\u6D88\u606F"
      },
      ...stringState,
      role: "text"
    },
    {
      id: store.getStateIdByKey("mode"),
      name: {
        en: "Mode",
        de: "Modus",
        ru: "\u0420\u0435\u0436\u0438\u043C",
        pt: "Modo",
        nl: "Modus",
        fr: "Mode",
        it: "Modalit\xE0",
        es: "Modo",
        pl: "Tryb",
        uk: "\u0420\u0435\u0436\u0438\u043C",
        "zh-cn": "\u6A21\u5F0F"
      },
      type: "number",
      def: -1,
      states: { "-1": "off", 0: "cool", 1: "heat", 2: "auto" },
      write: true,
      role: "level.mode.airconditioner"
    },
    {
      id: store.getStateIdByKey("rotor"),
      name: {
        en: "Fan speed",
        de: "L\xFCfterdrehzahl",
        ru: "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440\u0430",
        pt: "Velocidade do ventilador",
        nl: "Ventilatorsnelheid",
        fr: "Vitesse du ventilateur",
        it: "Velocit\xE0 del ventilatore",
        es: "Velocidad del ventilador",
        pl: "Pr\u0119dko\u015B\u0107 wentylatora",
        uk: "\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0442\u043E\u0440\u0430",
        "zh-cn": "\u6247\u5F62\u901F\u5EA6"
      },
      type: "number",
      unit: "rpm",
      def: 0,
      role: "value"
    },
    {
      id: store.getStateIdByKey("silent"),
      name: {
        en: "Silent",
        de: "Silent",
        ru: "\u041C\u043E\u043B\u0447\u0430\u043D\u0438\u0435",
        pt: "Silencioso",
        nl: "Stil",
        fr: "Silencieux",
        it: "Silente",
        es: "Silent",
        pl: "Cichy",
        uk: "\u0421\u0438\u0434\u0456\u043D\u043D\u044F",
        "zh-cn": "\u5B89\u9759"
      },
      ...booleanState,
      write: true,
      role: "switch.mode.silent"
    },
    {
      id: store.getStateIdByKey("state"),
      name: {
        en: "Status",
        de: "Status",
        ru: "\u0421\u0442\u0430\u0442\u0443\u0441",
        pt: "Estado",
        nl: "Status",
        fr: "\xC9tat",
        it: "Stato",
        es: "Situaci\xF3n",
        pl: "Status",
        uk: "\u0421\u0442\u0430\u0442\u0443\u0441 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0438",
        "zh-cn": "\u72B6\u6001"
      },
      ...booleanState,
      write: true,
      role: "switch.power"
    },
    {
      id: store.getStateIdByKey("tempIn"),
      name: {
        en: "Input temperature",
        de: "Eingangstemperatur",
        ru: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0432\u0445\u043E\u0434\u0430",
        pt: "Temperatura de entrada",
        nl: "Invoertemperatuur",
        fr: "Temp\xE9rature d'entr\xE9e",
        it: "Temperatura di ingresso",
        es: "Temperatura de entrada",
        pl: "Temperatura wlotu",
        uk: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0432\u0432\u0435\u0434\u0435\u043D\u043D\u044F",
        "zh-cn": "\u8F93\u5165\u6E29\u5EA6"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("tempOut"),
      name: {
        en: "Output temperature",
        de: "Ausgangstemperatur",
        ru: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",
        pt: "Temperatura de sa\xEDda",
        nl: "Uitvoertemperatuur",
        fr: "Temp\xE9rature de sortie",
        it: "Temperatura di uscita",
        es: "Temperatura de salida",
        pl: "Temperatura wyj\u015Bciowa",
        uk: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0432\u0438\u0445\u043E\u0434\u0443",
        "zh-cn": "\u8F93\u51FA\u6E29\u5EA6"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("tempSet"),
      name: {
        en: "Target temperature",
        de: "Solltemperatur",
        ru: "\u0417\u0430\u0434\u0430\u043D\u043D\u0430\u044F \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",
        pt: "Temperatura de refer\xEAncia",
        nl: "Ingestelde temperatuur",
        fr: "Temp\xE9rature de consigne",
        it: "Temperatura impostata",
        es: "Temperatura de consigna",
        pl: "Temperatura zadana",
        uk: "\u0417\u0430\u0434\u0430\u043D\u0430 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",
        "zh-cn": "\u8BBE\u5B9A\u6E29\u5EA6"
      },
      ...tempState,
      role: "level.temperature",
      write: true
    },
    {
      id: store.getStateIdByKey("suctionTemp"),
      name: {
        en: "Air intake temperature",
        de: "Lufteintrittstemperatur",
        ru: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0432\u043E\u0437\u0434\u0443\u0445\u0430",
        pt: "Temperatura de entrada de ar",
        nl: "Luchtinlaattemperatuur",
        fr: "Temp\xE9rature d'admission d'air",
        it: "Temperatura di aspirazione dell'aria",
        es: "Temperatura de consumo de aire",
        pl: "Temperatura wlotu powietrza",
        uk: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u0437\u0430\u0431\u043E\u0440\u0443 \u043F\u043E\u0432\u0456\u0442\u0440\u044F",
        "zh-cn": "\u7A7A\u6C14\u6444\u5165\u6E29\u5EA6"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("coilTemp"),
      name: {
        en: "Compressor temperature",
        de: "Kompressortemperatur",
        ru: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043A\u043E\u043C\u043F\u0440\u0435\u0441\u0441\u043E\u0440\u0430",
        pt: "Temperatura do compressor",
        nl: "Compressortemperatuur",
        fr: "Temp\xE9rature du compresseur",
        it: "Temperatura del compressore",
        es: "Temperatura del compresor",
        pl: "Temperatura spr\u0119\u017Carki",
        uk: "\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043A\u043E\u043C\u043F\u0440\u0435\u0441\u043E\u0440\u0430",
        "zh-cn": "\u538B\u7F29\u5668\u6E29\u5EA6"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("exhaust"),
      name: {
        en: "Compressor output",
        de: "Kompressorausgang",
        ru: "\u0412\u044B\u0445\u043E\u0434 \u043A\u043E\u043C\u043F\u0440\u0435\u0441\u0441\u043E\u0440\u0430",
        pt: "Sa\xEDda do compressor",
        nl: "Compressoruitvoer",
        fr: "Sortie du compresseur",
        it: "Uscita del compressore",
        es: "Salida del compresor",
        pl: "Wyj\u015Bcie kompresora",
        uk: "\u041A\u043E\u043C\u043F\u0440\u0435\u0441\u043E\u0440\u0438",
        "zh-cn": "\u538B\u7F29\u5668\u8F93\u51FA"
      },
      ...tempState
    },
    {
      id: store.getStateIdByKey("ProductCode"),
      name: {
        en: "Productcode",
        de: "Produktcode",
        ru: "\u041A\u043E\u0434 \u0442\u043E\u0432\u0430\u0440\u0430",
        pt: "C\xF3digo do produto",
        nl: "Productcode",
        fr: "Code produit",
        it: "Codice prodotto",
        es: "C\xF3digo de producto",
        pl: "Kod producenta",
        uk: "\u041A\u043E\u0434 \u0442\u043E\u0432\u0430\u0440\u0443",
        "zh-cn": "\u4EA7\u54C1\u4EE3\u7801"
      },
      ...stringState,
      role: "info.model"
    },
    {
      id: store.getStateIdByKey("DeviceCode"),
      name: {
        en: "Device ID",
        de: "Ger\xE4te ID",
        ru: "ID \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",
        pt: "ID do dispositivo",
        nl: "Apparaat-ID",
        fr: "ID du p\xE9riph\xE9rique",
        it: "ID dispositivo",
        es: "ID de dispositivo",
        pl: "Identyfikator urz\u0105dzenia",
        uk: "\u041A\u043E\u0434 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u044E",
        "zh-cn": "\u8BBE\u5907\u6807\u8BC6"
      },
      ...stringState,
      role: "info.serial"
    },
    {
      id: store.getStateIdByKey("rawJSON"),
      name: {
        en: "JSON",
        de: "JSON",
        ru: "JSON",
        pt: "JSON",
        nl: "JSON",
        fr: "JSON",
        it: "JSON",
        es: "JSON",
        pl: "JSON",
        uk: "\u0421\u041E\u041D\u0426\u0415",
        "zh-cn": "\u8D3E\u68EE"
      },
      type: "string",
      role: "json"
    },
    {
      id: store.getStateIdByKey("flowSwitch"),
      name: {
        en: "Flow switch",
        de: "Str\xF6mungsschalter",
        ru: "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0442\u043E\u043A\u0430",
        pt: "Interruptor de fluxo",
        nl: "Stroomschakelaar",
        fr: "Interrupteur de d\xE9bit",
        it: "Interruttore di flusso",
        es: "Interruptor de flujo",
        pl: "Prze\u0142\u0105cznik przep\u0142ywu",
        uk: "\u041F\u0435\u0440\u0435\u043C\u0438\u043A\u0430\u0447 \u043F\u043E\u0442\u043E\u043A\u0443",
        "zh-cn": "\u6D41\u7A0B\u5207\u6362"
      },
      ...booleanState,
      role: "sensor"
    }
  ];
  for (const { id, name, role, unit, type, def, write = false, states } of objects) {
    logger.debug(`Create object: ${id}`);
    await adapter.extendObject(id, {
      type: "state",
      common: { read: true, write, type, unit, role, name, def, states },
      native: {}
    });
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createObjects
});
//# sourceMappingURL=createState.js.map
