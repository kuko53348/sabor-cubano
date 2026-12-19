// screens/RootScreen.js
// The welcome: the Cuban table as a cutout, the pitch, and one way in. It is a
// stage, not a menu - one image, one sentence, one button.
import { Container, Column, Row, Text, Icon, Image, Button, colors, goTo, shadow } from 'flet-box';
import { useWide } from '../components/ui.js';
import { RECIPES, CATEGORIES } from '../database/recipes.js';

const Stat = ({ icon, value, label }) =>
    Row({
        gap: 8,
        alignItems: 'center',
        children: [
            Icon({ name: icon, size: 16, color: colors.terrace }),
            Text({ text: value, size: 14, weight: '600', color: colors.text }),
            Text({ text: label, size: 12, color: colors.textSecondary })
        ]
    });

export const RootScreen = () => {
    const wide = useWide();
    return Container({
        flex: 1,
        width: '100%',
        overflow: 'auto',
        padding: wide ? 40 : 16,
        alignItems: wide ? 'flex-start' : 'center',
        justifyContent: wide ? 'center' : 'flex-end',
        // The terrace is the stage: a full-bleed photo of a Cuban restaurant
        // behind the card, with a scrim so the card keeps its edge on a bright
        // afternoon shot.
        bgImage: 'linear-gradient(180deg, rgba(19, 16, 12, 0.05) 0%, rgba(19, 16, 12, 0.28) 55%, rgba(19, 16, 12, 0.62) 100%), url("./src/assets/root-bg.webp")',
        bgSize: 'cover, cover',
        bgPosition: 'center, center',
        bgRepeat: 'no-repeat, no-repeat',
        children: [
            Container({
                width: '100%',
                maxWidth: 460,
                borderRadius: 24,
                padding: wide ? 32 : 20,
                bgColor: colors.surface,
                shadow: shadow(0, 12, 32, 0, 'rgba(0, 0, 0, 0.35)'),
                gap: 16,
                children: [
                    Row({
                        gap: 12,
                        alignItems: 'center',
                        children: [
                            // One Cuban detail, not a badge: the flag sits where
                            // a generic app icon would, so the welcome reads as Cuba
                            // before the title does.
                            Container({
                                width: 44,
                                height: 44,
                                borderRadius: 16,
                                bgColor: colors.card,
                                borderWidth: 1,
                                borderColor: colors.border,
                                alignItems: 'center',
                                justifyContent: 'center',
                                children: [Image({ src: './src/assets/cuba-flag.svg', alt: 'Bandera de Cuba', width: 28, height: 19 })]
                            }),
                            Column({
                                gap: 4,
                                children: [
                                    Text({ text: 'Sabor Cubano', size: 18, weight: '700', color: colors.text }),
                                    // The wall yellow carries dark words, never light
                                    // ones: as a pill it can be the same yellow as
                                    // the button and stay readable in both themes.
                                    Container({
                                        width: 'auto',
                                        alignSelf: 'flex-start',
                                        paddingTop: 4,
                                        paddingBottom: 4,
                                        paddingLeft: 8,
                                        paddingRight: 8,
                                        borderRadius: 999,
                                        bgColor: colors.terrace,
                                        children: [Text({ text: 'COCINA CUBANA', size: 12, weight: '600', letterSpacing: 1.2, color: colors.onTerrace })]
                                    })
                                ]
                            })
                        ]
                    }),
                    Text({
                        text: 'El sabor de Cuba,\nreceta a receta.',
                        size: wide ? 40 : 32,
                        weight: 'bold',
                        color: colors.text,
                        lineHeight: 1.05
                    }),
                    Text({
                        text: 'Del ajiaco al mojito: ' + RECIPES.length + ' recetas de la cocina cubana con ingredientes, pasos y fotos. Guarda tus favoritas y cocina sin internet.',
                        size: 16,
                        color: colors.textSecondary,
                        lineHeight: 1.5
                    }),
                    Row({
                        gap: 16,
                        wrap: 'wrap',
                        children: [
                            Stat({ icon: 'restaurant_menu', value: String(RECIPES.length), label: 'recetas' }),
                            Stat({ icon: 'category', value: String(CATEGORIES.length), label: 'categorías' }),
                            Stat({ icon: 'wifi_off', value: 'Offline', label: 'sin internet' })
                        ]
                    }),
                    Button({
                        text: 'Entrar a la cocina',
                        iconRight: 'arrow_forward',
                        size: 'large',
                        variant: 'filled',
                        fullWidth: true,
                        height: 48,
                        borderRadius: 999,
                        // The wall's yellow, not the brand: the button belongs
                        // to the terrace behind it.
                        bgColor: colors.terrace,
                        color: colors.onTerrace,
                        onPress: () => goTo('/home')
                    })
                ]
            })
        ]
    });
};

export default RootScreen;
