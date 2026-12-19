// components/layouts/Sidebar.js
import { CollapsibleSideBar, Row, Text, Icon, Container, colors, goTo, getCurrentPath } from 'flet-box';
import { t } from '../../core/i18n.js';
import { uiPrefs, sidebarPinnedNow, currentRailPosition } from '../../core/uiPrefs.js';

export const SIDEBAR_EXPANDED = 240;
export const SIDEBAR_COLLAPSED = 72;

/** Width the shell must give the sidebar for its current pin. */
export const sidebarWidth = () => (sidebarPinnedNow() ? SIDEBAR_EXPANDED : SIDEBAR_COLLAPSED);

// Scaffold re-runs this on every route change, so the active row can read the
// route itself instead of being rebuilt by the app.
export const Sidebar = ({ items = [] } = {}) => {
    const defaultItems = [
        { icon: 'home', label: 'Inicio', route: '/home' },
        { icon: 'menu_book', label: 'Recetas', route: '/recetas' },
        { icon: 'favorite', label: 'Favoritos', route: '/favoritos' },
        { icon: 'tune', label: 'Ajustes', route: '/ajustes' }
    ];
    const menuItems = items.length ? items : defaultItems;
    const currentRoute = getCurrentPath();
    const entries = menuItems.map((item) => {
        const icon = Icon({ name: item.icon, size: 22, color: colors.textSecondary });
        const label = Text({ text: item.label, size: 14, weight: '500', color: colors.textSecondary, lineClamp: 1 });
        const row = Row({
            width: '100%',
            height: 44,
            gap: 12,
            paddingLeft: 12,
            paddingRight: 12,
            borderRadius: 999,
            alignItems: 'center',
            cursor: 'pointer',
            'aria-label': item.label,
            onPress: () => goTo(item.route),
            children: [icon, label]
        });
        return { item, row, icon, label };
    });
    // A fresh mark per header: the rail swaps the whole header row in, and a
    // shared Icon node would be moved out of the expanded one on the first swap.
    const brandMark = () => Container({
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        children: [Icon({ name: 'soup_kitchen', size: 24, color: colors.primary, 'aria-label': 'Sabor Cubano' })]
    });
    const sidebar = CollapsibleSideBar({
        id: 'app-sidebar',
        header: Row({
            width: '100%',
            gap: 12,
            paddingLeft: 16,
            alignItems: 'center',
            children: [brandMark(), Text({ text: 'Sabor Cubano', size: 16, weight: '700', color: colors.text, lineClamp: 1 })]
        }),
        collapsedHeader: Row({ width: '100%', paddingLeft: 16, alignItems: 'center', children: [brandMark()] }),
        widthExpanded: SIDEBAR_EXPANDED,
        widthCollapsed: SIDEBAR_COLLAPSED,
        railGroups: [{ items: entries.map((entry) => entry.row), position: 'center' }],
        pinned: sidebarPinnedNow(),
        railPosition: currentRailPosition(),
        railBgColor: colors.surface2,
        onPinChange: (pinned) => uiPrefs.set({ sidebarPinned: pinned }),
        // Rows and panel follow the real level, not a width measured
        // mid-transition (that is how labels ended up beside the icons).
        onExpansionChange: () => sync()
    });

    const layout = (narrow) => {
        entries.forEach(({ row, label }) => {
            row.update({
                width: narrow ? 44 : '100%',
                justifyContent: narrow ? 'center' : 'flex-start',
                paddingLeft: narrow ? 0 : 12,
                paddingRight: narrow ? 0 : 12,
                gap: narrow ? 0 : 12
            });
            label.update({ visible: !narrow });
        });
    };
    const paintPanel = () => {
        const expanded = (sidebar.getExpansion?. () || 'rail') !== 'rail';
        sidebar.update({
            bgColor: expanded ? colors.surface : 'transparent',
            borderRight: expanded ? '1px solid ' + colors.border : 'none'
        });
    };
    const sync = () => {
        layout((sidebar.getExpansion?. () || 'rail') === 'rail');
        paintPanel();
    };
    const observer = new ResizeObserver(() => {
        // The level is the only truth; re-apply it once the bar is rendered.
        if (sidebar.getBoundingClientRect().width > 0) sync();
    });
    observer.observe(sidebar);

    entries.forEach(({ item, row, icon, label }) => {
        const active = item.route === currentRoute;
        row.update({ bgColor: active ? colors.surface2 : 'transparent' });
        icon.update({ color: active ? colors.primary : colors.textSecondary });
        label.update({ color: active ? colors.primary : colors.textSecondary, weight: active ? '700' : '500' });
    });
    // The sidebar follows the shell prefs (Settings → Pin sidebar /
    // Rail position) without rebuilding: pin moves the level, the rail
    // position moves the pill anchors.
    const offPrefs = uiPrefs.subscribe(() => {
        if (sidebar.isPinned?. () !== sidebarPinnedNow()) {
            sidebar.setPinned(sidebarPinnedNow());
        }
        sidebar.setRailPosition(currentRailPosition());
        sync();
    });
    sidebar.onUnmount(() => {
        observer.disconnect();
        offPrefs();
    });
    return sidebar;
};

export default Sidebar;
