import { Config, ConfigDefault } from '../constants';
import { ConfigInterface } from '../interfaces';
import * as functions from 'firebase-functions';

export const getDefaultConfig = (): Partial<ConfigInterface> => {
    return ConfigDefault;
};

export const getEnvConfig = (): Partial<ConfigInterface> => {
    return process.env as Partial<ConfigInterface>;
};

/**
 *
 * @returns Firebase config patched with default values
 */
export const getFriebaseConfig = (): Partial<ConfigInterface> => {
    return functions.config();
};

export const getConfig = (): Required<ConfigInterface> => {
    const defaultConfig = getDefaultConfig();
    const envConfig = getEnvConfig();
    const firebaseConfig = getFriebaseConfig();

    const config: Required<ConfigInterface> = Config;
    for (const section in config) {
        for (const key in (config as any)[section]) {
            (config as any)[section][key] =
                getItemSectionKeyValue(firebaseConfig, section, key) ||
                getItemSectionKeyValue(envConfig, section, key) ||
                getItemSectionKeyValue(defaultConfig, section, key);
        }
    }

    return config;
};

const getItemKeyValue = (item: any, key: string) => {
    return item !== undefined ? item[key] : undefined;
};
const getItemSectionKeyValue = (item: any, section: string, key: string) => {
    return getItemKeyValue(getItemKeyValue(item, key), section);
};
