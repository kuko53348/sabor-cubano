// app.js - Sabor Cubano: la cocina cubana, receta a receta.
// Mobile gets the bottom bar and the drawer; desktop gets the sidebar. The
// routes are the whole app: home, the book, one recipe, favourites, settings.
import { runApp, Scaffold, colors, useState, atLeast, onBreakpointChange, ensureErrorReporter } from 'flet-box';
import './database/themes.js';
import { APP_NAME, APP_VERSION, APP_REPO, FRAMEWORK_REPO } from './core/appInfo.js';
import { backgroundGradient } from './database/backgrounds.js';
import { t } from './core/i18n.js';
import { DrawerMenu } from './components/layouts/DrawerMenu.js';
import { BottomNav } from './components/layouts/BottomNav.js';
import { Sidebar, sidebarWidth } from './components/layouts/Sidebar.js';

import { RootScreen } from './screens/RootScreen.js';
import { HomeScreen } from './screens/HomeScreen.js';
import { RecipesScreen } from './screens/RecipesScreen.js';
import { RecipeScreen } from './screens/RecipeScreen.js';
import { FavoritesScreen } from './screens/FavoritesScreen.js';
import { PreferencesScreen } from './screens/PreferencesScreen.js';

ensureErrorReporter({
    githubRepo: APP_REPO,
    frameworkRepo: FRAMEWORK_REPO,
    appName: APP_NAME,
    appVersion: APP_VERSION
});

const routes = {
    // The welcome is a stage: no bars, just the way in.
    '/': { body: RootScreen, bottomBar: false, leftNavBar: false },
    '/home': HomeScreen,
    '/recetas': RecipesScreen,
    '/recetas/:id': RecipeScreen,
    '/favoritos': FavoritesScreen,
    '/ajustes': PreferencesScreen
};

const [isWide, setIsWide] = useState('sabor-is-wide-shell', atLeast('lg'));
onBreakpointChange(() => setIsWide(atLeast('lg')));

const MyApp = () => {
    // Labels are read through t() inside the render pass: changing the
    // language in Ajustes is a structural read, so the shell rebuilds in
    // place with the new labels instead of reloading the page.
    const nav = [
        { icon: 'home', label: t('home'), route: '/home' },
        { icon: 'menu_book', label: t('recipes'), route: '/recetas' },
        { icon: 'favorite', label: t('favorites'), route: '/favoritos' }
    ];
    // The bar carries the three places worth a thumb; everything else lives in
    // the drawer the last button opens. The desktop sidebar shows the whole menu
    // at once because it has the room.
    const bottomMenu = [...nav, { icon: 'menu', label: t('menu'), action: 'drawer' }];
    // Ajustes carries the About section the framework SettingsScreen ships, so
    // there is no separate /about page: one drawer item, one screen.
    const drawerMenu = [...nav, { icon: 'tune', label: t('settings'), route: '/ajustes' }];
    const isMobile = !isWide.valueOf();
    let drawer = null;
    let bottomBar = null;
    let leftNavBar = null;
    if (isMobile) {
        drawer = DrawerMenu({ items: drawerMenu });
        bottomBar = () => BottomNav({ items: bottomMenu });
    } else {
        leftNavBar = () => Sidebar({ items: drawerMenu });
    }
    return Scaffold({
        routes,
        gradient: backgroundGradient(),
        // No app bar: the bottom bar and the drawer are the whole chrome.
        appBar: false,
        drawer,
        bottomBar,
        leftNavBar,
        leftNavBarWidth: sidebarWidth(),
        backgroundColor: colors.background,
        closeDrawerOnNavigate: true
    });
};

runApp(MyApp, 'root');
