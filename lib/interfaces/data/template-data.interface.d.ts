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
        title?: string;
        description?: string;
        url: string;
        name: string;
    };
    config: ConfigInterface;
}
//# sourceMappingURL=template-data.interface.d.ts.map