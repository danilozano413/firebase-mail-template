import * as path from 'path';
import { twig } from 'twig';
import { ConfigInterface } from '../interfaces';
import { TemplateDataInterface } from '../interfaces/data/template-data.interface';
import { getConfig } from './config.service';

/**
 * Renders `index.html.twig` of the mail templates. `template.path` is relative to the package (`assets/templates`)
 * or absolute, to use your own templates.
 */
export const renderMailTemplate = async (
    data?: Partial<TemplateDataInterface>,
    config?: Partial<ConfigInterface>
): Promise<string> => {
    const fullConfig = getConfig(config);
    const template = path.resolve(
        __dirname,
        '..',
        fullConfig.template.path,
        fullConfig.template.mail ?? '',
        'index.html.twig'
    );

    return twig({ path: template, async: false }).render({
        ...(data ?? {}),
        title: data?.title || fullConfig.app.name,
        config: fullConfig
    });
};
