import type { ConnectionOptions } from 'tls';

export interface MailConfigInterface {
    /**
     * Well-known nodemailer service (e.g. `gmail`, `outlook365`); when set it fills in host, port and security.
     * Leave it empty for a plain SMTP server.
     */
    type?: string;

    /**
     * @default 587
     */
    port?: number;

    /**
     * true: TLS from the start (implicit TLS, port 465). false: plain connection upgraded with STARTTLS (port 587).
     * @default true on port 465, false on any other port
     */
    secure?: boolean;

    /**
     * Only when `secure` is false: refuse to send (and to log in) if the server does not offer STARTTLS. Turn it off
     * only for a local test server without TLS.
     * @default true
     */
    requireTLS?: boolean;

    /**
     * Extra TLS options for the connection. The certificate of the server is always checked unless
     * `rejectUnauthorized: false` is given here (only for a local test server with a self-signed certificate).
     */
    tls?: ConnectionOptions;

    host: string;

    email: string;
    password: string;
}
