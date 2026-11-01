export interface ISettingsStates {
    fontSize?: number,
    contrast?: string | false,
    [key: string]: unknown;
}

export interface ISettings {
    lang?: string;
    states?: ISettingsStates;
    updatedAt?: Date;
}

export interface IUserSettings {
    lang?: string;
    position?: string;
    activeProfile?: string;
    states: ISettingsStates;
}
