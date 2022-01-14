import { ConfigInterface } from '../../interfaces';
import { AppConfigDefault } from './app-config.default';
import { MailConfigDefault } from './mail-config.default';

export const ConfigDefault: Partial<ConfigInterface> = {
    mail: MailConfigDefault,
    app: AppConfigDefault,
    template: {
        path: 'assets/templates',
        mail: 'mail'
    }
};
