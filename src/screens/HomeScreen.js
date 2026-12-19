// screens/HomeScreen.js
// The front door: a photographic welcome, the shelves, and what to cook today.
// Every choice on it is one tap from a recipe.
import { Container, Column, Row, Text, Icon, Card, Image, Button, GridView, Stack, colors, goTo } from 'flet-box';
import { Page, SectionHeader, RecipeCard, useWide } from '../components/ui.js';
import { DoodleBackground } from '../components/DoodleBackground.js';
import { CATEGORIES, CATEGORY_ICONS, RECIPES, categoryCount, featuredRecipes, recipeOfTheDay, surpriseRecipe } from '../database/recipes.js';

const HERO_SCRIM =
    'linear-gradient(180deg, rgba(24, 12, 6, 0.45) 0%, rgba(24, 12, 6, 0.82) 55%, rgba(24, 12, 6, 0.97) 100%)';

const Hero = () => {
    const wide = useWide();
    const recipe = recipeOfTheDay();
    const height = wide ? 360 : 300;
    // One container, two background layers: the scrim over the photo. A Stack
    // would be positioned outside the rounded box and the corners would not clip.
    return Container({
        width: '100%',
        height,
        borderRadius: 24,
        padding: wide ? 28 : 20,
        justifyContent: 'space-between',
        bgImage: HERO_SCRIM + ', url("' + recipe.image + '")',
        bgSize: 'cover',
        bgPosition: 'center',
        children: [
            Row({
                gap: 8,
                alignItems: 'center',
                children: [
                    Container({
                        paddingTop: 4,
                        paddingBottom: 4,
                        paddingLeft: 12,
                        paddingRight: 12,
                        borderRadius: 999,
                        bgColor: colors.overlay,
                        borderColor: colors.glassBorder,
                        borderWidth: 1,
                        children: [
                            Text({ text: 'COCINA CUBANA', size: 12, weight: '600', letterSpacing: 1.2, color: colors.onPhoto })
                        ]
                    })
                ]
            }),
            Column({
                gap: 12,
                width: '100%',
                children: [
                    Text({
                        text: 'El sabor de Cuba,\nreceta a receta.',
                        size: wide ? 40 : 28,
                        weight: 'bold',
                        color: colors.onPhoto,
                        lineHeight: 1.08
                    }),
                    Text({
                        text: RECIPES.length + ' recetas de la cocina cubana: carnes, mar, arroces, postres y cócteles.',
                        size: 14,
                        color: colors.onPhoto,
                        lineHeight: 1.5
                    }),
                    Row({
                        gap: 8,
                        wrap: true,
                        children: [
                            Button({
                                text: 'Explorar recetas',
                                iconRight: 'arrow_forward',
                                onPress: () => goTo('/recetas'),
                                bgColor: colors.primary,
                                color: colors.onPrimary,
                                borderRadius: 999,
                                height: 40
                            }),
                            Button({
                                text: 'Sorpréndeme',
                                iconLeft: 'casino',
                                variant: 'outlined',
                                onPress: () => goTo('/recetas/' + surpriseRecipe().id),
                                color: colors.onPhoto,
                                textColor: colors.onPhoto,
                                borderColor: colors.glassBorder,
                                borderRadius: 999,
                                height: 40
                            })
                        ]
                    })
                ]
            })
        ]
    });
};

const ShelfTile = ({ category }) =>
    Card({
        onPress: () => goTo('/recetas?cat=' + encodeURIComponent(category)),
        cursor: 'pointer',
        bgColor: colors.card,
        elevation: 0,
        showBorder: true,
        borderColor: colors.border,
        padding: 12,
        borderRadius: 20,
        children: [
            Row({
                gap: 12,
                alignItems: 'center',
                children: [
                    Container({
                        width: 38,
                        height: 38,
                        borderRadius: 12,
                        bgColor: colors.primaryBg,
                        alignItems: 'center',
                        justifyContent: 'center',
                        children: [Icon({ name: CATEGORY_ICONS[category] || 'restaurant', size: 20, color: colors.primary })]
                    }),
                    Column({
                        gap: 4,
                        flex: 1,
                        children: [
                            Text({ text: category, size: 14, weight: '600', color: colors.text }),
                            Text({ text: categoryCount(category) + ' recetas', size: 12, color: colors.textSecondary })
                        ]
                    })
                ]
            })
        ]
    });

export const HomeScreen = () => {
    const wide = useWide();
    const featured = featuredRecipes(wide ? 8 : 4);
    const today = recipeOfTheDay();

    // The doodle is the wallpaper: a fixed layer behind the page, so the
    // texture stays put while the content scrolls over it.
    return Stack({
        width: '100%',
        flex: 1,
        children: [
            Page({
            wide: true,
            gap: wide ? 32 : 24,
            children: [
                Hero(),
                Column({
                    gap: 12,
                    width: '100%',
                    children: [
                        SectionHeader({ title: 'Explora por categoría' }),
                        GridView({
                            columns: wide ? 4 : 2,
                            spacing: 12,
                            children: CATEGORIES.map((category) => ShelfTile({ category }))
                        })
                    ]
                }),
                Column({
                    gap: 12,
                    width: '100%',
                    children: [
                        SectionHeader({
                            title: 'Para empezar a cocinar',
                            action: Button({ text: 'Ver todas', variant: 'text', onPress: () => goTo('/recetas'), textColor: colors.primary })
                        }),
                        GridView({
                            columns: wide ? 4 : 2,
                            spacing: 12,
                            children: featured.map((recipe) => RecipeCard({ recipe, compact: !wide }))
                        })
                    ]
                }),
                Card({
                    onPress: () => goTo('/recetas/' + today.id),
                    cursor: 'pointer',
                    bgColor: colors.primaryBg,
                    elevation: 0,
                    padding: 16,
                    borderRadius: 24,
                    children: [
                        Row({
                            gap: 12,
                            alignItems: 'center',
                            children: [
                                Image({ src: today.image, alt: '', width: 72, height: 72, fit: 'cover', borderRadius: 20 }),
                                Column({
                                    gap: 4,
                                    flex: 1,
                                    children: [
                                        Text({ text: 'RECETA DEL DÍA', size: 12, weight: '600', letterSpacing: 1.2, color: colors.primary }),
                                        Text({ text: today.title, size: 16, weight: '600', color: colors.text }),
                                        Text({ text: today.category + ' · ' + today.ingredients.length + ' ingredientes', size: 12, color: colors.textSecondary })
                                    ]
                                }),
                                Icon({ name: 'chevron_right', size: 24, color: colors.primary })
                            ]
                        })
                    ]
                }),
                Text({
                    text: RECIPES.length + ' recetas de Cuba, de la abuela al plato. Hecho en Cuba.',
                    size: 12,
                    color: colors.textSecondary,
                    align: 'center',
                    width: '100%'
                })
            ]
        }),
            DoodleBackground()
        ]
    });
};

export default HomeScreen;
