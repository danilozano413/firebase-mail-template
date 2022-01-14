"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = exports.AppConfig = void 0;
const Profile = {
    name: null,
    image: null,
    url: null,
    phone: null,
    email: null,
    social: {}
};
exports.AppConfig = Object.assign({ color: null }, Object.assign({}, Profile));
exports.Config = {
    mail: {
        email: null,
        host: null,
        password: null,
        port: null,
        type: null
    },
    app: exports.AppConfig,
    admin: Object.assign({}, Profile),
    company: Object.assign({}, Profile),
    template: {
        path: null,
        mail: null
    }
};
//# sourceMappingURL=config.js.map