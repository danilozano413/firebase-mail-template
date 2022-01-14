import { ProfileInterface } from '../profile.interface';

export interface AppConfigInterface extends Partial<ProfileInterface> {
    color?: string;
}
