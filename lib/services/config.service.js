"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = exports.getFriebaseConfig = exports.getEnvConfig = exports.getDefaultConfig = void 0;
const constants_1 = require("../constants");
const functions = require("firebase-functions");
const getDefaultConfig = () => {
    return constants_1.ConfigDefault;
};
exports.getDefaultConfig = getDefaultConfig;
const getEnvConfig = () => {
    return process.env;
};
exports.getEnvConfig = getEnvConfig;
/**
 *
 * @returns Firebase config patched with default values
 */
const getFriebaseConfig = () => {
    return functions.config();
};
exports.getFriebaseConfig = getFriebaseConfig;
const getConfig = () => {
    const defaultConfig = (0, exports.getDefaultConfig)();
    const envConfig = (0, exports.getEnvConfig)();
    const firebaseConfig = (0, exports.getFriebaseConfig)();
    const config = constants_1.Config;
    for (const section in config) {
        for (const key in config[section]) {
            config[section][key] =
                getItemSectionKeyValue(firebaseConfig, section, key) ||
                    getItemSectionKeyValue(envConfig, section, key) ||
                    getItemSectionKeyValue(defaultConfig, section, key);
        }
    }
    return config;
};
exports.getConfig = getConfig;
const getItemKeyValue = (item, key) => {
    return item !== undefined ? item[key] : undefined;
};
const getItemSectionKeyValue = (item, section, key) => {
    return getItemKeyValue(getItemKeyValue(item, key), section);
};
//# sourceMappingURL=config.service.js.map