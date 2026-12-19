// components/layouts/DrawerMenu.js
import { Drawer, DrawerItem, Container, Column, Text, colors, closeDrawer } from 'flet-box';
import { APP_NAME, APP_VERSION } from '../../core/appInfo.js';
import { t } from '../../core/i18n.js';
import { BrandMark } from '../ui.js';

export const DrawerMenu = ({ items = [] } = {}) => {
    const menuItems = items.length
        ? items
        : [
              { icon: 'home', label: 'Inicio', route: '/home' },
              { icon: 'menu_book', label: 'Recetas', route: '/recetas' },
              { icon: 'favorite', label: 'Favoritos', route: '/favoritos' },
              { icon: 'tune', label: 'Ajustes', route: '/ajustes' }
          ];
    return Drawer({
        header: Container({
            padding: 24,
            backgroundColor: colors.surface,
            borderBottom: '1px solid ' + colors.border,
            child: Column({
                alignItems: 'center',
                gap: 8,
                children: [
                    BrandMark({ size: 44 }),
                    Text({ text: APP_NAME, size: 18, weight: 'bold', color: colors.text }),
                    Text({ text: t('tagline'), size: 12, color: colors.textSecondary })
                ]
            })
        }),
        body: menuItems.map((item) =>
            DrawerItem({ icon: item.icon, label: item.label, route: item.route, onPress: () => closeDrawer() })
        ),
        footer: Container({
            padding: 16,
            borderTop: '1px solid ' + colors.border,
            child: Text({ text: t('version') + ' ' + APP_VERSION, size: 12, color: colors.textSecondary, align: 'center' })
        })
    });
};

export default DrawerMenu;
