import { AdminAppConfigInterface } from './admin-config.interface';
import { AppConfigInterface } from './app-config.interface';
import { CompanyAppConfigInterface } from './company-config.interface';
import { MailConfigInterface } from './mail-config.interface';
import { TemplateConfigInterface } from './template-config.interface';
export interface ConfigInterface {
    mail: MailConfigInterface;
    app: AppConfigInterface;
    admin?: AdminAppConfigInterface;
    company?: CompanyAppConfigInterface;
    template?: TemplateConfigInterface;
}
//# sourceMappingURL=config.interface.d.ts.map