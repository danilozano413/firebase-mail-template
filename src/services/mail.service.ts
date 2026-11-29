import { createTransport, SendMailOptions, Transporter } from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';

import { renderMailTemplate } from './template.service';
import { getConfig } from './config.service';
import { ConfigInterface, TemplateDataInterface } from '../interfaces';

export interface SendMailOptionsInterface extends SendMailOptions {
    /** Data of the template (title, description, image, action...). */
    data?: Partial<TemplateDataInterface>;
}

export interface SendMailResultInterface {
    /** Rendered HTML of the email. */
    html: string;
    /** What the SMTP server answered (message id, accepted and rejected recipients). */
    info: SMTPTransport.SentMessageInfo;
}

export class MailConfigError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'MailConfigError';
    }
}

/**
 * SMTP options of the config. The connection is always encrypted and the certificate checked: implicit TLS when
 * `secure` (port 465 by default), otherwise STARTTLS is required (port 587).
 */
export const getTransportOptions = (config: Partial<ConfigInterface>): SMTPTransport.Options => {
    const { mail } = getConfig(config);

    if (!(mail.type || mail.host) || !mail.email || !mail.password) {
        throw new MailConfigError('SMTP not configured: host, email and password are needed');
    }

    const port = Number(mail.port) || 587;
    const secure = mail.secure ?? port === 465;
    const options: SMTPTransport.Options = {
        host: mail.host || undefined,
        port,
        secure,
        requireTLS: !secure && mail.requireTLS !== false,
        auth: { user: mail.email, pass: mail.password },
        ...(mail.tls ? { tls: mail.tls } : {})
    };
    if (mail.type) {
        options.service = mail.type;
    }
    return options;
};

export const getMailTransport = (config: Partial<ConfigInterface>): Transporter<SMTPTransport.SentMessageInfo> => {
    return createTransport(getTransportOptions(config));
};

/**
 * Renders the template with `options.data` and sends it. The subject and the text get the name of the app; `from`
 * defaults to the app with the SMTP account and `to` to the admin email.
 */
export const sendMail = async (
    options: SendMailOptionsInterface = {},
    config?: Partial<ConfigInterface>
): Promise<SendMailResultInterface> => {
    const fullConfig = getConfig(config);
    const { data, ...message } = options;
    const title = message.subject || data?.title;

    const transport = getMailTransport(fullConfig);
    const html = await renderMailTemplate(data, fullConfig);

    try {
        const info = await transport.sendMail({
            from: { name: fullConfig.app.name ?? '', address: fullConfig.mail.email },
            to: fullConfig.admin?.email ?? undefined,

            ...message,

            subject: [title, fullConfig.app.name].filter(Boolean).join(' | '),
            text: [fullConfig.app.name, message.text || title].filter(Boolean).join(' | '),
            html
        });
        return { html, info };
    } finally {
        transport.close();
    }
};
