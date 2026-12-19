// screens/RecipeScreen.js
// One recipe: the photo, what it needs, and how it is made. The ingredient
// checkboxes are the one bit of state this screen owns; they are keyed by
// recipe and row, so opening another recipe never inherits a tick.
import { Container, Column, Row, Text, Icon, Card, Image, GridView, Button, colors, useParams, goTo, goBack, useState } from 'flet-box';
import { Page, EmptyState, RecipeCard, useWide } from '../components/ui.js';
import { RECIPES, getRecipe } from '../database/recipes.js';
import { isFavorite, toggleFavorite } from '../services/favorites.js';

const IngredientRow = ({ text, recipeId, index }) => {
    const [done, setDone] = useState('sabor-ing:' + recipeId + ':' + index, false);
    const checked = done.valueOf() === true;
    return Row({
        width: '100%',
        gap: 12,
        alignItems: 'flex-start',
        // The rows already breathe with the card's padding: 4 top and bottom
        // keeps a tap target of 28 while halving the air between lines.
        paddingTop: 4,
        paddingBottom: 4,
        cursor: 'pointer',
        onPress: () => setDone(!checked),
        children: [
            Icon({
                name: checked ? 'check_circle' : 'radio_button_unchecked',
                size: 20,
                color: checked ? colors.success : colors.border
            }),
            Text({
                text,
                size: 16,
                color: checked ? colors.textDisabled : colors.text,
                decoration: checked ? 'line-through' : undefined,
                lineHeight: 1.4,
                flex: 1
            })
        ]
    });
};

// The number labels the step instead of sitting beside it: a badge in a Row
// steals a column from every line, and the paragraph ends up narrow and ragged.
// Above the text, the number costs one short line and the step reads full width.
const StepRow = ({ text, index }) =>
    Column({
        width: '100%',
        gap: 4,
        children: [
            Text({ text: 'PASO ' + (index + 1), size: 12, weight: '600', letterSpacing: 1.2, color: colors.primary }),
            Text({ text, size: 14, color: colors.text, lineHeight: 1.5 })
        ]
    });

const SectionTitle = ({ icon, title, note = null }) =>
    Row({
        gap: 8,
        alignItems: 'center',
        children: [
            Icon({ name: icon, size: 20, color: colors.primary }),
            Text({ text: title, size: 18, weight: '600', color: colors.text }),
            ...(note ? [Text({ text: note, size: 12, color: colors.textSecondary })] : [])
        ]
    });

export const RecipeScreen = () => {
    const wide = useWide();
    const params = useParams();
    const recipe = getRecipe(params.id);

    if (!recipe) {
        return Page({
            children: [
                EmptyState({
                    icon: 'search_off',
                    title: 'Receta no encontrada',
                    text: 'Puede que el enlace esté viejo. Vuelve al recetario y elige otra.',
                    action: Button({ text: 'Ver recetas', borderRadius: 999, onPress: () => goTo('/recetas') })
                })
            ]
        });
    }

    const favorite = isFavorite(recipe.id);
    const heart = Icon({
        name: favorite ? 'favorite' : 'favorite_border',
        size: 22,
        color: favorite ? colors.primary : colors.textSecondary
    });
    const heartButton = Container({
        width: 44,
        height: 44,
        borderRadius: 999,
        bgColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        'aria-label': favorite ? 'Quitar de favoritos' : 'Guardar en favoritos',
        onPress: () => {
            const on = toggleFavorite(recipe.id);
            heart.update({ name: on ? 'favorite' : 'favorite_border', color: on ? colors.primary : colors.textSecondary });
            heartButton.update({ 'aria-label': on ? 'Quitar de favoritos' : 'Guardar en favoritos' });
        },
        children: [heart]
    });

    const sameShelf = RECIPES.filter((item) => item.category === recipe.category && item.id !== recipe.id).slice(0, wide ? 4 : 2);

    const ingredientsBlock = recipe.ingredients.length
        ? Column({
              gap: 8,
              width: '100%',
              children: [
                  SectionTitle({ icon: 'shopping_basket', title: 'Ingredientes', note: recipe.ingredients.length + ' en total' }),
                  Card({
                      bgColor: colors.card,
                      elevation: 0,
                      showBorder: true,
                      borderColor: colors.border,
                      borderRadius: 24,
                      padding: 16,
                      children: recipe.ingredients.map((line, index) => IngredientRow({ text: line, recipeId: recipe.id, index }))
                  })
              ]
          })
        : null;

    const stepsBlock = recipe.steps.length
        ? Column({
              gap: 8,
              width: '100%',
              children: [
                  SectionTitle({ icon: 'local_fire_department', title: 'Preparación', note: recipe.steps.length + ' pasos' }),
                  Card({
                      bgColor: colors.card,
                      elevation: 0,
                      showBorder: true,
                      borderColor: colors.border,
                      borderRadius: 24,
                      padding: 16,
                      child: Column({ gap: 16, children: recipe.steps.map((line, index) => StepRow({ text: line, index })) })
                  })
              ]
          })
        : null;

    return Page({
        wide: true,
        children: [
            // No app bar in this app: the back control belongs to the screen.
            Row({
                children: [
                    Container({
                        width: 40,
                        height: 40,
                        borderRadius: 999,
                        bgColor: colors.card,
                        borderWidth: 1,
                        borderColor: colors.border,
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        'aria-label': 'Volver',
                        onPress: () => goBack(),
                        children: [Icon({ name: 'arrow_back', size: 20, color: colors.text })]
                    })
                ]
            }),
            Image({
                src: recipe.image,
                alt: recipe.title,
                width: '100%',
                height: wide ? 320 : 200,
                fit: 'cover',
                borderRadius: 24
            }),
            Row({
                width: '100%',
                gap: 12,
                alignItems: 'flex-start',
                children: [
                    Column({
                        gap: 8,
                        flex: 1,
                        children: [
                            Text({ text: recipe.title, size: wide ? 32 : 24, weight: 'bold', color: colors.text, lineHeight: 1.15 }),
                            Row({
                                gap: 8,
                                wrap: 'wrap',
                                alignItems: 'center',
                                children: [
                                    Container({
                                        paddingTop: 4,
                                        paddingBottom: 4,
                                        paddingLeft: 12,
                                        paddingRight: 12,
                                        borderRadius: 999,
                                        bgColor: colors.primaryBg,
                                        children: [Text({ text: recipe.category, size: 12, weight: '600', color: colors.primary })]
                                    }),
                                    Text({
                                        text: recipe.ingredients.length + ' ingredientes · ' + recipe.steps.length + ' pasos',
                                        size: 12,
                                        color: colors.textSecondary
                                    })
                                ]
                            })
                        ]
                    }),
                    heartButton
                ]
            }),
            ingredientsBlock,
            stepsBlock,
            !recipe.steps.length
                ? Text({ text: 'Esta receta viene sin pasos separados: todo está en la lista de ingredientes.', size: 14, color: colors.textSecondary, lineHeight: 1.5 })
                : null,
            sameShelf.length
                ? Column({
                      gap: 12,
                      width: '100%',
                      children: [
                          SectionTitle({ icon: 'auto_awesome', title: 'Sigue cocinando' }),
                          GridView({
                              columns: wide ? 4 : 2,
                              spacing: 12,
                              children: sameShelf.map((item) => RecipeCard({ recipe: item, compact: !wide }))
                          })
                      ]
                  })
                : null
        ]
    });
};

export default RecipeScreen;
