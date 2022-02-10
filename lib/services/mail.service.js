"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMail = exports.getMailTransport = void 0;
const nodemailer_1 = require("nodemailer");
const template_service_1 = require("./template.service");
const config_service_1 = require("./config.service");
/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
const getMailTransport = (config) => {
    var _a, _b, _c, _d, _e, _f;
    config = (0, config_service_1.getConfig)(config);
    // https://myaccount.google.com/lesssecureapps https://g.co/allowaccess
    // firebase functions:config:set gmail.email="senderEmail@gmail.com" gmail.password="yourPassword"
    const mailOptions = {
        service: 'SMTP',
        host: (_a = config === null || config === void 0 ? void 0 : config.mail) === null || _a === void 0 ? void 0 : _a.host,
        port: (_b = config === null || config === void 0 ? void 0 : config.mail) === null || _b === void 0 ? void 0 : _b.port,
        secure: false,
        auth: {
            type: 'login',
            user: (_c = config === null || config === void 0 ? void 0 : config.mail) === null || _c === void 0 ? void 0 : _c.email,
            pass: (_d = config === null || config === void 0 ? void 0 : config.mail) === null || _d === void 0 ? void 0 : _d.password
        },
        requireTLS: true,
        tls: {
            ciphers: 'SSLv3'
        }
    };
    if (!(mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.host) ||
        !((_e = mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.auth) === null || _e === void 0 ? void 0 : _e.user) ||
        !((_f = mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.auth) === null || _f === void 0 ? void 0 : _f.pass)) {
        console.error('SMTP not configured');
        throw { message: 'SMTP not configured' };
    }
    const mailTransport = (0, nodemailer_1.createTransport)(mailOptions);
    return mailTransport;
};
exports.getMailTransport = getMailTransport;
const sendMail = async (options, config) => {
    var _a, _b, _c, _d, _e, _f;
    config = (0, config_service_1.getConfig)(config);
    // render template
    const template = await (0, template_service_1.renderMailTemplate)(options === null || options === void 0 ? void 0 : options.data, config);
    const mailTransport = (0, exports.getMailTransport)(config);
    const mailOptions = Object.assign(Object.assign({ from: `${config.app.name} <${(_a = config.mail) === null || _a === void 0 ? void 0 : _a.email}>`, to: (_b = config.admin) === null || _b === void 0 ? void 0 : _b.email }, options), { subject: `${(options === null || options === void 0 ? void 0 : options.subject) || ((_c = options === null || options === void 0 ? void 0 : options.data) === null || _c === void 0 ? void 0 : _c.title)} | ${(_d = config === null || config === void 0 ? void 0 : config.app) === null || _d === void 0 ? void 0 : _d.name} `, text: `${(_e = config === null || config === void 0 ? void 0 : config.app) === null || _e === void 0 ? void 0 : _e.name} | ${(options === null || options === void 0 ? void 0 : options.text) || (options === null || options === void 0 ? void 0 : options.subject) || ((_f = options === null || options === void 0 ? void 0 : options.data) === null || _f === void 0 ? void 0 : _f.title)}` });
    console.log('Send email by nodemailer');
    await mailTransport.sendMail(mailOptions);
    return template;
};
exports.sendMail = sendMail;
//# sourceMappingURL=mail.service.js.map