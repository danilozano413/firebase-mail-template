import { SocialInterface } from './social.interface';

export interface ProfileInterface {
    name: string;
    image: string;

    url: string;

    email: string;
    phone: string;

    social: SocialInterface;
}
