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
     * @defaukt false
     */
    secure?: boolean;
    host: string;
    email: string;
    password: string;
}
//# sourceMappingURL=mail-config.interface.d.ts.map