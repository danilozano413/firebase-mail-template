import * as functions from 'firebase-functions';
import { createTransport } from 'nodemailer';

import * as Mail from 'nodemailer/lib/mailer';
import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
import * as SMTPConnection from 'nodemailer/lib/smtp-connection';

import { renderMailTemplate } from './template.service';

/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
export const getMailTransport = () => {
    // https://myaccount.google.com/lesssecureapps https://g.co/allowaccess
    // firebase functions:config:set gmail.email="senderEmail@gmail.com" gmail.password="yourPassword"
    const mailOptions: SMTPTransport.Options = {
        service: 'SMTP',
        host: functions.config()?.mail?.host,
        port: functions.config()?.mail?.port,
        secure: false,
        auth: {
            type: 'login',
            user: functions.config()?.mail?.email,
            pass: functions.config()?.mail?.password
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
        functions.logger.error(`SMTP not configured`, mailOptions);
    }

    const mailTransport = createTransport(mailOptions);
    return mailTransport;
};

export const sendMail = async (options?: any) => {
    // render template
    const template = await renderMailTemplate(options?.data);
    const mailTransport = getMailTransport();
    const mailOptions: Mail.Options = {
        from: `${functions.config()?.app?.name} <${functions.config()?.mail?.email}>`,
        to: functions.config().app?.admin?.email,

        ...options,

        subject: `${options?.subject || options?.data?.title} | ${functions.config()?.app?.name} `,
        text: `${functions.config()?.app?.name} | ${options?.text || options?.subject || options?.data?.title}`

        // html: template
    };
    functions.logger.info(`Sending email, ${mailOptions.subject} to ${mailOptions.to} `);

    await mailTransport.sendMail(mailOptions);

    return template;
};
