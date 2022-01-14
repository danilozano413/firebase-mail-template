import { ConfigInterface, ProfileInterface } from '../interfaces';

const Profile: Required<ProfileInterface> = {
    name: null,
    image: null,
    url: null,

    phone: null,
    email: null,
    social: {}
};

export const Config: Required<ConfigInterface> = {
    mail: {
        email: null,
        host: null,
        password: null,
        port: null,
        type: null
    },
    app: Object.assign({}, Profile),
    admin: Object.assign({}, Profile),
    company: Object.assign({}, Profile),
    template: {
        path: null,
        mail: null
    }
};
