import { AppConfigInterface, ConfigInterface, ProfileInterface } from '../interfaces';

const Profile: Required<ProfileInterface> = {
    name: null,
    image: null,
    url: null,

    phone: null,
    email: null,
    social: {}
};

export const AppConfig: Required<AppConfigInterface> = {
    color: null,
    ...structuredClone(Profile)
};

/** Every key of the config (null when empty). Never modified: `getConfig` returns a copy. */
export const Config: Required<ConfigInterface> = {
    mail: {
        email: null,
        host: null,
        password: null,
        port: null,
        secure: null,
        requireTLS: null,
        type: null
    },
    app: AppConfig,
    admin: structuredClone(Profile),
    company: structuredClone(Profile),
    template: {
        path: null,
        mail: null
    }
};
