import { getStorageData, saveStorageData } from "@/storage";
import { ISettingsStates, IUserSettings } from "@/types/ISettings";

export const userSettings: IUserSettings = {
  lang: undefined,
  position: undefined,
  states: {}
};

export const STORAGE_KEY = "asw-user-settings";

export function setUserProfile(profile: string, states: ISettingsStates) {
    userSettings.activeProfile = profile;
    userSettings.states = states;

    saveUserSettings();
}

export function setUserStateSettings(state: ISettingsStates) {
    userSettings.states = {
        ...userSettings.states,
        ...state
    }

    saveUserSettings();
}

export function saveUserSettings() {
    saveStorageData(STORAGE_KEY, userSettings);
}

export function getSavedUserSettings() {
    return getStorageData(STORAGE_KEY);
}