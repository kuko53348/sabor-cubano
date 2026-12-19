// screens/PreferencesScreen.js
// The app manager: the framework's Settings screen, wired to this app's
// language, background, shell presets, community group and license. Each app
// trims it with its own rows.
import { SettingsScreen as FletBoxSettings } from 'flet-box';
import { APP_NAME, APP_VERSION, APP_REPO, APP_COMMUNITY, APP_LICENSE, FRAMEWORK_REPO } from '../core/appInfo.js';
import { LANGUAGES, currentLanguage, changeLanguage } from '../core/i18n.js';
import { uiPrefs, sidebarPinnedNow, currentRailPosition } from '../core/uiPrefs.js';
import { BACKGROUNDS, currentBackground, changeBackground } from '../database/backgrounds.js';

export const PreferencesScreen = () => FletBoxSettings({
    appName: APP_NAME,
    appVersion: APP_VERSION,
    appRepo: APP_REPO,
    frameworkRepo: FRAMEWORK_REPO,
    // The community group row (above Appearance) and the license in About.
    communityUrl: APP_COMMUNITY,
    license: APP_LICENSE,
    // Languages: the choice is stored and the app reads it through t().
    languages: LANGUAGES,
    language: currentLanguage().valueOf(),
    // Labels read t() inside the app render, so the language change repaints
    // the shell in place — no reload, and deep routes stay alive on any host.
    onLanguage: (id) => changeLanguage(id),
    // Theme is the framework's own; the background is this app's gradient.
    backgrounds: BACKGROUNDS,
    background: currentBackground().valueOf(),
    onBackground: (id) => changeBackground(id),
    // This app has no AppBar: the row would edit a pref nothing paints.
    showAppBarTheme: false,
    // The shell's sidebar: the same prefs the navigation reads, applied live.
    sidebarPinned: sidebarPinnedNow(),
    onSidebarPinned: (pinned) => uiPrefs.set({ sidebarPinned: pinned }),
    railPosition: currentRailPosition(),
    onRailPosition: (position) => uiPrefs.set({ railPosition: position })
});
