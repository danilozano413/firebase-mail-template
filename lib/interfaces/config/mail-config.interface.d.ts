export interface MailConfigInterface {
    /**
     * @default 'SMPT'
     */
    type?: string;
    /**
     * @default 587
     */
    port?: number;
    /**
     * @default false
     */
    secure?: boolean;
    host: string;
    email: string;
    password: string;
}
//# sourceMappingURL=mail-config.interface.d.ts.map