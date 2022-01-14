"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigDefault = void 0;
const app_config_default_1 = require("./app-config.default");
const mail_config_default_1 = require("./mail-config.default");
exports.ConfigDefault = {
    mail: mail_config_default_1.MailConfigDefault,
    app: app_config_default_1.AppConfigDefault,
    template: {
        path: 'assets/templates',
        mail: 'mail'
    }
};
//# sourceMappingURL=config.default.js.map