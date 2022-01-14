export interface MailConfigInterface {
    /**
     * @default 'SMPT'
     */
    type?: string;
    /**
     * @default '587'
     */
    port?: string;

    host: string;

    email: string;
    password: string;
}
