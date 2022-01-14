import * as path from 'path';
import { twig } from 'twig';
import { ConfigInterface } from '..';
import { TemplateDataInterface } from '../interfaces/data/template-data.interface';
import { getConfig } from './config.service';

export const renderMailTemplate = async (data?: Partial<TemplateDataInterface>, config?: Partial<ConfigInterface>) => {
    config = getConfig(config);
    const template = path.join(__dirname, '..', config.template.path, config.template.mail, 'index.html.twig');

    data = {
        ...(data || {}),
        title: data?.title || config.app.name,
        config: config as ConfigInterface
    };

    return await twig({
        path: template,
        async: false
    }).render(data);
};
