import { createTransport } from 'nodemailer';

import * as Mail from 'nodemailer/lib/mailer';
import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
import * as SMTPConnection from 'nodemailer/lib/smtp-connection';

import { renderMailTemplate } from './template.service';
import { getConfig } from './config.service';

/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
export const getMailTransport = () => {
    const config = getConfig();

    // https://myaccount.google.com/lesssecureapps https://g.co/allowaccess
    // firebase functions:config:set gmail.email="senderEmail@gmail.com" gmail.password="yourPassword"
    const mailOptions: SMTPTransport.Options = {
        service: 'SMTP',
        host: config?.mail?.host,
        port: config?.mail?.port,
        secure: false,
        auth: {
            type: 'login',
            user: config?.mail?.email,
            pass: config?.mail?.password
        },
        requireTLS: true,
        tls: {
            ciphers: 'SSLv3'
        }
    };
    // functions.logger.log(`get mail options`, mailOptions);
    if (
        !mailOptions?.host ||
        mailOptions?.auth?.user ||
        (mailOptions?.auth as unknown as SMTPConnection.AuthenticationTypeLogin)?.pass
    ) {
        throw { message: 'SMTP not configured' };
    }

    const mailTransport = createTransport(mailOptions);
    return mailTransport;
};

export const sendMail = async (options?: any) => {
    // render template
    const template = await renderMailTemplate(options?.data);
    const config = getConfig();

    const mailTransport = getMailTransport();
    const mailOptions: Mail.Options = {
        from: `${config.app.name} <${config.mail?.email}>`,
        to: config.admin?.email,

        ...options,

        subject: `${options?.subject || options?.data?.title} | ${config?.app?.name} `,
        text: `${config?.app?.name} | ${options?.text || options?.subject || options?.data?.title}`

        // html: template
    };

    await mailTransport.sendMail(mailOptions);

    return template;
};
