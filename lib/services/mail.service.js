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
    var _a, _b, _c, _d, _e, _f, _g, _h;
    config = (0, config_service_1.getConfig)(config);
    // https://myaccount.google.com/lesssecureapps https://g.co/allowaccess
    // firebase functions:config:set gmail.email="senderEmail@gmail.com" gmail.password="yourPassword"
    const mailOptions = {
        service: ((_a = config === null || config === void 0 ? void 0 : config.mail) === null || _a === void 0 ? void 0 : _a.type) || 'SMTP',
        host: (_b = config === null || config === void 0 ? void 0 : config.mail) === null || _b === void 0 ? void 0 : _b.host,
        port: ((_c = config === null || config === void 0 ? void 0 : config.mail) === null || _c === void 0 ? void 0 : _c.port) || 587,
        auth: {
            type: 'login',
            user: (_d = config === null || config === void 0 ? void 0 : config.mail) === null || _d === void 0 ? void 0 : _d.email,
            pass: (_e = config === null || config === void 0 ? void 0 : config.mail) === null || _e === void 0 ? void 0 : _e.password
        },
        secure: true,
        ignoreTLS: true,
        tls: {
            //  ciphers: 'SSLv3'
            rejectUnauthorized: false
        }
    };
    if ((_f = config === null || config === void 0 ? void 0 : config.mail) === null || _f === void 0 ? void 0 : _f.secure) {
        mailOptions.secure = true;
        mailOptions.ignoreTLS = false;
        mailOptions.requireTLS = true;
        mailOptions.opportunisticTLS = true;
        mailOptions.tls = { ciphers: 'SSLv3' };
    }
    if (!(mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.host) ||
        !((_g = mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.auth) === null || _g === void 0 ? void 0 : _g.user) ||
        !((_h = mailOptions === null || mailOptions === void 0 ? void 0 : mailOptions.auth) === null || _h === void 0 ? void 0 : _h.pass)) {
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
    const template = await (0, template_service_1.renderMailTemplate)(options === null || options === void 0 ? void 0 : options.data, config).catch((error) => {
        console.error('Error on render template', options === null || options === void 0 ? void 0 : options.data);
        throw error;
    });
    const mailTransport = (0, exports.getMailTransport)(config);
    const mailOptions = Object.assign(Object.assign({ from: `${config.app.name} <${(_a = config.mail) === null || _a === void 0 ? void 0 : _a.email}>`, to: (_b = config.admin) === null || _b === void 0 ? void 0 : _b.email }, options), { subject: `${(options === null || options === void 0 ? void 0 : options.subject) || ((_c = options === null || options === void 0 ? void 0 : options.data) === null || _c === void 0 ? void 0 : _c.title)} | ${(_d = config === null || config === void 0 ? void 0 : config.app) === null || _d === void 0 ? void 0 : _d.name} `, text: `${(_e = config === null || config === void 0 ? void 0 : config.app) === null || _e === void 0 ? void 0 : _e.name} | ${(options === null || options === void 0 ? void 0 : options.text) || (options === null || options === void 0 ? void 0 : options.subject) || ((_f = options === null || options === void 0 ? void 0 : options.data) === null || _f === void 0 ? void 0 : _f.title)}`, html: template });
    console.log('Send email by nodemailer to ' + mailOptions.to);
    await mailTransport.sendMail(mailOptions).catch((error) => {
        console.error('Error on send nodemail', error);
        throw error;
    });
    return template;
};
exports.sendMail = sendMail;
//# sourceMappingURL=mail.service.js.map