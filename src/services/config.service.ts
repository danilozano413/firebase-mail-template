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

    const config: any = Config;
    for (const section in config) {
        for (const key in (config as any)[section]) {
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

const getItemKeyValue = (item: any, key: string) => {
    return item !== undefined ? item[key] : undefined;
};
const getItemSectionKeyValue = (item: any, section: string, key: string) => {
    return getItemKeyValue(getItemKeyValue(item, section), key);
};
