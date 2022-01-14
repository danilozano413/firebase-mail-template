"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = exports.getEnvConfig = exports.getDefaultConfig = void 0;
const constants_1 = require("../constants");
const getDefaultConfig = () => {
    return constants_1.ConfigDefault;
};
exports.getDefaultConfig = getDefaultConfig;
const getEnvConfig = () => {
    return process.env;
};
exports.getEnvConfig = getEnvConfig;
const getConfig = (userConfig = {}) => {
    const defaultConfig = (0, exports.getDefaultConfig)();
    const envConfig = (0, exports.getEnvConfig)();
    const config = constants_1.Config;
    for (const section in config) {
        for (const key in config[section]) {
            config[section][key] =
                getItemSectionKeyValue(userConfig, section, key) ||
                    getItemSectionKeyValue(envConfig, section, key) ||
                    getItemSectionKeyValue(defaultConfig, section, key);
            // console.log(`Config ${section} ${key} -> ${config[section][key]}`);
            // console.log(`user config ${getItemSectionKeyValue(userConfig || {}, section, key)}`);
            // console.log(`env config ${getItemSectionKeyValue(envConfig || {}, section, key)}`);
            // console.log(`default config ${getItemSectionKeyValue(defaultConfig || {}, section, key)}`);
        }
    }
    return config;
};
exports.getConfig = getConfig;
const getItemKeyValue = (item, key) => {
    return item !== undefined ? item[key] : undefined;
};
const getItemSectionKeyValue = (item, section, key) => {
    return getItemKeyValue(getItemKeyValue(item, section), key);
};
//# sourceMappingURL=config.service.js.map