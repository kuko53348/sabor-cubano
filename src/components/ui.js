// components/ui.js
// The pieces every screen shares: the page frame, a section title, the category
// chip, the recipe card and the empty state. One definition each, so the app
// cannot drift from itself screen by screen.
import { Container, Column, Row, Text, Icon, Chip, Card, Image, Button, colors, goTo, useState, atLeast, onBreakpointChange } from 'flet-box';

// One breakpoint subscription at module scope: the answer survives re-renders
// and no component adds a listener per render.
const [isWide, setIsWide] = useState('sabor-is-wide', atLeast('md'));
onBreakpointChange(() => setIsWide(atLeast('md')));

export const useWide = () => isWide.valueOf() === true;

export const Page = ({ children, gap = 24, wide = false }) => {
    const w = useWide();
    return Container({
        flex: 1,
        width: '100%',
        overflow: 'auto',
        padding: w ? 32 : 16,
        child: Column({
            width: '100%',
            maxWidth: wide ? 1120 : 880,
            margin: '0 auto',
            gap: w ? gap : 16,
            children
        })
    });
};

export const PageTitle = ({ title, subtitle, actions = null }) =>
    Row({
        width: '100%',
        gap: 12,
        alignItems: 'flex-start',
        children: [
            Column({
                gap: 8,
                flex: 1,
                children: [
                    Text({ text: title, size: useWide() ? 32 : 24, weight: 'bold', color: colors.text, lineHeight: 1.2 }),
                    subtitle ? Text({ text: subtitle, size: 14, color: colors.textSecondary, lineHeight: 1.5 }) : null
                ]
            }),
            ...(actions ? [actions] : [])
        ]
    });

export const SectionHeader = ({ title, action = null }) =>
    Row({
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        children: [
            Text({ text: title, size: 18, weight: '600', color: colors.text }),
            ...(action ? [action] : [])
        ]
    });

export const CategoryChip = ({ label, active = false, icon = null, onPress }) =>
    Chip({
        label,
        icon,
        onPress,
        variant: active ? 'filled' : 'outlined',
        color: active ? colors.primary : colors.card,
        textColor: active ? colors.onPrimary : colors.textSecondary,
        borderColor: active ? colors.primary : colors.border,
        size: 13,
        borderRadius: 999,
        gap: 8
    });

export const RecipeCard = ({ recipe, compact = false }) =>
    Card({
        onPress: () => goTo('/recetas/' + recipe.id),
        cursor: 'pointer',
        bgColor: colors.card,
        elevation: 0,
        showBorder: true,
        borderColor: colors.border,
        padding: 0,
        borderRadius: 24,
        children: [
            Image({
                src: recipe.image,
                alt: '',
                width: '100%',
                height: compact ? 108 : 140,
                fit: 'cover',
                borderRadius: 24
            }),
            Column({
                gap: 4,
                padding: 12,
                children: [
                    // The shelf first, the name second: a title can run three
                    // lines, and the category was the line that got pushed out.
                    Row({
                        gap: 8,
                        alignItems: 'center',
                        children: [
                            Container({ width: 6, height: 6, borderRadius: 999, bgColor: colors.primary }),
                            Text({ text: recipe.category, size: 12, color: colors.textSecondary })
                        ]
                    }),
                    // Two lines at most: the grid rows stay even instead of
                    // growing with the longest name in the list.
                    Text({
                        text: recipe.title,
                        size: compact ? 13 : 14,
                        weight: '600',
                        color: colors.text,
                        lineHeight: 1.25,
                        lineClamp: 2,
                        display: '-webkit-box',
                        webkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    })
                ]
            })
        ]
    });

export const EmptyState = ({ icon = 'restaurant_menu', title, text, action = null }) =>
    Column({
        gap: 12,
        alignItems: 'center',
        padding: 32,
        children: [
            Container({
                width: 64,
                height: 64,
                borderRadius: 999,
                bgColor: colors.primaryBg,
                alignItems: 'center',
                justifyContent: 'center',
                children: [Icon({ name: icon, size: 32, color: colors.primary })]
            }),
            Text({ text: title, size: 18, weight: '600', color: colors.text, align: 'center' }),
            text ? Text({ text, size: 14, color: colors.textSecondary, align: 'center', lineHeight: 1.5 }) : null,
            ...(action ? [action] : [])
        ]
    });

export const BrandMark = ({ size = 36 }) =>
    Container({
        width: size,
        height: size,
        borderRadius: 12,
        bgColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        children: [Icon({ name: 'soup_kitchen', size: Math.round(size * 0.6), color: colors.onPrimary })]
    });
