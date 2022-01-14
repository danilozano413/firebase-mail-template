"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = void 0;
const Profile = {
    name: null,
    image: null,
    url: null,
    phone: null,
    email: null,
    social: {}
};
exports.Config = {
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
//# sourceMappingURL=config.js.map