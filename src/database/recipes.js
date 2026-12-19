// database/recipes.js
// The recipe book as data: the JSON extracted from the original app, grouped
// once with the framework's list helpers so every screen reads the same shapes.
import { createList, random, sort } from 'flet-box';
import book from '../data/recipes.js';

// The source app filed one recipe under "Inicio"; it belongs with the rest.
const ALIASES = { Inicio: 'Más recetas' };

export const RECIPES = book.recipes.map((recipe) => ({
    ...recipe,
    category: ALIASES[recipe.category] || recipe.category
}));

export const CATEGORIES = sort([...new Set(RECIPES.map((recipe) => recipe.category))]);

// One icon per shelf, so a category is recognisable before it is read.
export const CATEGORY_ICONS = {
    Carnes: 'kebab_dining',
    'Del Mar': 'set_meal',
    Arroces: 'rice_bowl',
    Frituras: 'fastfood',
    Verduras: 'eco',
    'De cuchara': 'soup_kitchen',
    Postres: 'cake',
    'Cócteles': 'local_bar',
    Pastas: 'ramen_dining',
    'Más recetas': 'auto_awesome'
};

const GROUPS = createList.groupBy(RECIPES, 'category');

export const categoryCount = (category) => (GROUPS[category] || []).length;

export const getRecipe = (id) => RECIPES.find((recipe) => recipe.id === id);

// The one search every list uses: title first, then what is inside the recipe,
// so "pollo" finds a dish whose title never says chicken.
export const searchRecipes = (query = '', category = 'Todas') => {
    const shelf = category === 'Todas' ? RECIPES : GROUPS[category] || [];
    const text = String(query || '').trim();
    return text ? createList.search(shelf, text, ['title', 'ingredients', 'steps']) : shelf;
};

export const featuredRecipes = (count = 8) => RECIPES.filter((recipe) => recipe.image).slice(0, count);

// Stable for the whole day: the same recipe opens all day and changes at midnight.
export const recipeOfTheDay = () => {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return RECIPES[seed % RECIPES.length];
};

export const surpriseRecipe = () => random.choice(RECIPES);

export const BOOK_SOURCE = book.source;
