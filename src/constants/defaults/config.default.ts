import { ConfigInterface } from '../../interfaces';
import { AppConfigDefault } from './app-config.default';

export const ConfigDefault: Partial<ConfigInterface> = {
    app: AppConfigDefault,
    template: {
        path: 'assets/template',
        mail: 'mail'
    }
};
