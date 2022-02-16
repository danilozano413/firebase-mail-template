import { Config, ConfigDefault } from '../constants';
import { ConfigInterface } from '../interfaces';

export const getDefaultConfig = (): Partial<ConfigInterface> => {
    return ConfigDefault;
};

export const getEnvConfig = (): Partial<ConfigInterface> => {
    return process.env as Partial<ConfigInterface>;
};

export const getConfig = (userConfig: Partial<ConfigInterface> = {}): Required<ConfigInterface> => {
    const defaultConfig = getDefaultConfig();
    const envConfig = getEnvConfig();

    const config: Partial<ConfigInterface> | any = Config;
    for (const section in config) {
        for (const key in (config as any)[section]) {
            config[section][key] =
                getItemSectionKeyValue(userConfig, section, key) ||
                getItemSectionKeyValue(envConfig, section, key) ||
                getItemSectionKeyValue(defaultConfig, section, key);
        }
    }

    // set user custom config
    for (const section in userConfig) {
        if (config[section] === undefined) {
            config[section] = {};
        }
        for (const key in (userConfig as any)[section]) {
            config[section][key] =
                getItemSectionKeyValue(config, section, key) || getItemSectionKeyValue(userConfig, section, key);
        }
    }
    return config;
};

const getItemKeyValue = (item: any, key: string) => {
    return item !== undefined ? item[key] : undefined;
};
const getItemSectionKeyValue = (item: any, section: string, key: string) => {
    return getItemKeyValue(getItemKeyValue(item, section), key);
};
