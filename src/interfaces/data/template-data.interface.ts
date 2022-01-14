import { ConfigInterface } from '../config/config.interface';

/**
 * @properties used on templates
 */
export interface TemplateDataInterface {
    /**
     * @description Icon for title
     */
    icon?: string;

    title: string;
    description?: string;

    /**
     * @description banner inside of body
     */
    image?: string;

    action?: {
        description?: string;
        url?: string;
    };

    config: ConfigInterface;
}
