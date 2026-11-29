import { Config, ConfigDefault } from '../constants';
import { ConfigInterface } from '../interfaces';

type Section = Record<string, unknown>;
type AnyConfig = Record<string, Section | undefined>;

export const getDefaultConfig = (): Partial<ConfigInterface> => {
    return ConfigDefault;
};

/**
 * Reads the config from flat environment variables named `<SECTION>_<KEY>`, e.g. `MAIL_HOST`, `MAIL_PORT`,
 * `MAIL_SECURE`, `MAIL_EMAIL`, `MAIL_PASSWORD`, `APP_NAME` or `APP_URL`. Only the text, number and boolean keys of
 * the known sections are read.
 */
export const getEnvConfig = (env: NodeJS.ProcessEnv = process.env): Partial<ConfigInterface> => {
    const config: AnyConfig = {};
    for (const [section, keys] of Object.entries(Config as unknown as AnyConfig)) {
        for (const [key, empty] of Object.entries(keys ?? {})) {
            if (empty !== null) {
                // Objects (social links) cannot come from a variable.
                continue;
            }
            const value = env[`${section}_${key}`.toUpperCase()];
            if (value === undefined || value === '') {
                continue;
            }
            (config[section] ??= {})[key] = parseEnvValue(section, key, value);
        }
    }
    return config as Partial<ConfigInterface>;
};

/**
 * Config of a send: the given config over the environment over the defaults. Returns a new object every time: the
 * defaults are never modified, so a warm function instance does not keep the config of an earlier send.
 */
export const getConfig = (
    userConfig: Partial<ConfigInterface> = {},
    env: NodeJS.ProcessEnv = process.env
): Required<ConfigInterface> => {
    return merge(
        structuredClone(Config) as unknown as AnyConfig,
        getDefaultConfig() as AnyConfig,
        getEnvConfig(env) as AnyConfig,
        userConfig as AnyConfig
    ) as unknown as Required<ConfigInterface>;
};

/** Merges the sections key by key; null and undefined values do not override. */
const merge = (target: AnyConfig, ...sources: AnyConfig[]): AnyConfig => {
    for (const source of sources) {
        for (const [section, values] of Object.entries(source ?? {})) {
            if (!values || typeof values !== 'object') {
                continue;
            }
            const current = (target[section] ??= {});
            for (const [key, value] of Object.entries(values)) {
                if (value !== undefined && value !== null) {
                    current[key] = typeof value === 'object' ? structuredClone(value) : value;
                }
            }
        }
    }
    return target;
};

const NUMBER_KEYS = new Set(['mail.port']);
const BOOLEAN_KEYS = new Set(['mail.secure', 'mail.requireTLS']);

const parseEnvValue = (section: string, key: string, value: string): unknown => {
    const name = `${section}.${key}`;
    if (NUMBER_KEYS.has(name)) {
        return Number(value);
    }
    if (BOOLEAN_KEYS.has(name)) {
        return value.trim().toLowerCase() === 'true';
    }
    return value;
};
