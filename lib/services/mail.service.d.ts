import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
export declare const getMailTransport: () => import("nodemailer").Transporter<SMTPTransport.SentMessageInfo>;
export declare const sendMail: (options?: any) => Promise<string>;
//# sourceMappingURL=mail.service.d.ts.map