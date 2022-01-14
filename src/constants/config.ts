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
    ...Object.assign({}, Profile)
};

export const Config: Required<ConfigInterface> = {
    mail: {
        email: null,
        host: null,
        password: null,
        port: null,
        type: null
    },
    app: AppConfig,
    admin: Object.assign({}, Profile),
    company: Object.assign({}, Profile),
    template: {
        path: null,
        mail: null
    }
};
