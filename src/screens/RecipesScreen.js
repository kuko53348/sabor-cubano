// screens/RecipesScreen.js
// The whole book, one search away. Typing patches only the results panel - the
// input keeps its focus and its text - and the shelf picker is a button that
// opens the category menu, so the page is results, not chrome.
import { Container, Row, Column, Text, Icon, Input, Modal, GridView, Button, colors, useQueryParams, goTo } from 'flet-box';
import { Page, PageTitle, RecipeCard, EmptyState, useWide } from '../components/ui.js';
import { CATEGORIES, CATEGORY_ICONS, categoryCount, searchRecipes } from '../database/recipes.js';

const ALL = 'Todas';

export const RecipesScreen = () => {
    const wide = useWide();
    const query = useQueryParams();
    let term = '';
    let shelf = query.cat && CATEGORIES.includes(query.cat) ? query.cat : ALL;

    const countText = Text({ text: '', size: 12, color: colors.textSecondary });
    const results = Container({ width: '100%' });
    const columns = wide ? 4 : 2;

    const paint = () => {
        const list = searchRecipes(term, shelf);
        countText.update({
            text: list.length + (list.length === 1 ? ' receta' : ' recetas') + (shelf !== ALL ? ' en ' + shelf : '') + (term ? ' para "' + term + '"' : '')
        });
        filterButton.update({ text: shelf });
        results.update({
            child: list.length
                ? GridView({ columns, spacing: 12, children: list.map((recipe) => RecipeCard({ recipe, compact: !wide })) })
                : EmptyState({
                      icon: 'search_off',
                      title: 'Nada por aquí',
                      text: 'No encontramos recetas con esa búsqueda. Prueba con "pollo", "arroz" o "postre".',
                      action: Button({
                          text: 'Limpiar búsqueda',
                          variant: 'outlined',
                          borderRadius: 999,
                          onPress: () => {
                              term = '';
                              shelf = ALL;
                              paint();
                          }
                      })
                  })
        });
    };

    // One row per shelf: the same icon and count the category grid uses.
    const shelfRow = (category) =>
        Row({
            width: '100%',
            gap: 12,
            alignItems: 'center',
            paddingTop: 8,
            paddingBottom: 8,
            paddingLeft: 12,
            paddingRight: 12,
            borderRadius: 16,
            cursor: 'pointer',
            onPress: () => {
                shelf = category;
                paint();
                categoryModal.close();
            },
            children: [
                Container({
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    bgColor: colors.primaryBg,
                    alignItems: 'center',
                    justifyContent: 'center',
                    children: [Icon({ name: CATEGORY_ICONS[category] || 'category', size: 20, color: colors.primary })]
                }),
                Text({ text: category, size: 16, weight: '500', color: colors.text, flex: 1 }),
                Text({ text: String(category === ALL ? searchRecipes('', ALL).length : categoryCount(category)), size: 12, color: colors.textSecondary })
            ]
        });

    const categoryModal = Modal({
        title: 'Categorías',
        content: Container({
            maxHeight: 400,
            overflow: 'auto',
            child: Column({
                gap: 4,
                children: [ALL, ...CATEGORIES].map((category) => shelfRow(category))
            })
        }),
        closeOnOverlayClick: true,
        closeOnEsc: true,
        borderRadius: 24,
        maxWidth: 420,
        actions: [Button({ text: 'Cerrar', variant: 'text', onPress: () => categoryModal.close(), textColor: colors.textSecondary })]
    });

    const filterButton = Button({
        text: shelf,
        iconLeft: 'category',
        iconRight: 'expand_more',
        variant: 'outlined',
        borderRadius: 999,
        borderColor: colors.border,
        textColor: colors.text,
        onPress: () => categoryModal.open()
    });

    paint();

    return Page({
        wide: true,
        children: [
            PageTitle({ title: 'Recetas', subtitle: 'Cocina cubana completa: busca por nombre, por ingrediente o por lo que tienes en la nevera.' }),
            Input({
                placeholder: 'Busca por receta, ingrediente o paso…',
                iconLeft: 'search',
                clearable: true,
                fullWidth: true,
                borderRadius: 999,
                variant: 'filled',
                onChange: (value) => {
                    term = value;
                    paint();
                }
            }),
            Row({ gap: 8, alignItems: 'center', wrap: true, children: [filterButton] }),
            countText,
            results
        ]
    });
};

export default RecipesScreen;
