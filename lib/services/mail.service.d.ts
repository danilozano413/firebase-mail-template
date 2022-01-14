import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
import { ConfigInterface } from '..';
/**
 * @return {Mail} Returns a mail transport object by env mailing options
 */
export declare const getMailTransport: (config: Partial<ConfigInterface>) => import("nodemailer").Transporter<SMTPTransport.SentMessageInfo>;
export declare const sendMail: (options?: any, config?: Partial<ConfigInterface>) => Promise<string>;
//# sourceMappingURL=mail.service.d.ts.map