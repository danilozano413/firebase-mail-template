import { createTransport, Transporter } from 'nodemailer';

import * as Mail from 'nodemailer/lib/mailer';
import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
import * as SMTPConnection from 'nodemailer/lib/smtp-connection';

import { renderMailTemplate } from './template.service';
import { getConfig } from './config.service';
import { ConfigInterface } from '..';

/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
export const getMailTransport = (config: Partial<ConfigInterface>): Transporter<SMTPTransport.SentMessageInfo> => {
    config = getConfig(config);

    // https://myaccount.google.com/lesssecureapps https://g.co/allowaccess
    // firebase functions:config:set gmail.email="senderEmail@gmail.com" gmail.password="yourPassword"
    const mailOptions: SMTPTransport.Options = {
        service: config?.mail?.type || 'SMTP',
        host: config?.mail?.host,
        port: config?.mail?.port || 587,
        auth: {
            type: 'login',
            user: config?.mail?.email,
            pass: config?.mail?.password
        },

        secure: true,
        ignoreTLS: true,
        tls: {
            //  ciphers: 'SSLv3'
            rejectUnauthorized: false
        }
    };

    if (config?.mail?.secure) {
        mailOptions.secure = true;
        mailOptions.ignoreTLS = false;
        mailOptions.requireTLS = true;
        mailOptions.opportunisticTLS = true;
        mailOptions.tls = { ciphers: 'SSLv3' };
    }

    if (
        !mailOptions?.host ||
        !mailOptions?.auth?.user ||
        !(mailOptions?.auth as unknown as SMTPConnection.AuthenticationTypeLogin)?.pass
    ) {
        console.error('SMTP not configured');
        throw { message: 'SMTP not configured' };
    }

    const mailTransport = createTransport(mailOptions);
    return mailTransport;
};

export const sendMail = async (
    options?: Partial<Mail.Options> | any,
    config?: Partial<ConfigInterface>
): Promise<string> => {
    config = getConfig(config);

    // render template
    const template = await renderMailTemplate(options?.data, config).catch((error) => {
        console.error('Error on render template', options?.data);
        throw error;
    });

    const mailTransport = getMailTransport(config);
    const mailOptions: Mail.Options = {
        from: `${config.app.name} <${config.mail?.email}>`,
        to: config.admin?.email,

        ...options,

        subject: `${options?.subject || options?.data?.title} | ${config?.app?.name} `,
        text: `${config?.app?.name} | ${options?.text || options?.subject || options?.data?.title}`,

        html: template
    };

    console.log('Send email by nodemailer to ' + mailOptions.to);
    await mailTransport.sendMail(mailOptions).catch((error) => {
        console.error('Error on send nodemail', error);
        throw error;
    });

    return template;
};
