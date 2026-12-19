// screens/FavoritesScreen.js
// What the reader saved, in the order they saved it. The list reads the same
// keyed state the heart on a recipe writes, so the two can never disagree.
import { Column, GridView, Button, colors, goTo } from 'flet-box';
import { Page, PageTitle, RecipeCard, EmptyState, useWide } from '../components/ui.js';
import { getRecipe } from '../database/recipes.js';
import { favoritesList } from '../services/favorites.js';

export const FavoritesScreen = () => {
    const wide = useWide();
    const saved = favoritesList().map(getRecipe).filter(Boolean);

    return Page({
        wide: true,
        children: [
            PageTitle({ title: 'Favoritos', subtitle: 'Las recetas que guardaste para volver a ellas, en el orden en que las marcaste.' }),
            ...(saved.length
                ? [
                      GridView({
                          columns: wide ? 4 : 2,
                          spacing: 12,
                          children: saved.map((recipe) => RecipeCard({ recipe, compact: !wide }))
                      })
                  ]
                : [
                      EmptyState({
                          icon: 'favorite_border',
                          title: 'Todavía no guardaste ninguna',
                          text: 'Toca el corazón en una receta y la encuentras aquí, también sin internet.',
                          action: Button({ text: 'Explorar recetas', borderRadius: 999, onPress: () => goTo('/recetas') })
                      })
                  ]),
            Column({ height: 8 })
        ]
    });
};

export default FavoritesScreen;
