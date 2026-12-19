// services/favorites.js
// The reader's saved recipes: one keyed state shared by every screen, written
// to localStorage so a favourite survives a restart.
import { useState, getData, saveData } from 'flet-box';

const KEY = 'sabor:favoritos:v1';

const read = () => {
    try {
        const saved = getData(KEY);
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
};

const [favorites, setFavorites] = useState('sabor-favoritos', read());

export const favoritesList = () => {
    const value = favorites.valueOf();
    return Array.isArray(value) ? value : [];
};

export const isFavorite = (id) => favoritesList().includes(id);

export const toggleFavorite = (id) => {
    const next = isFavorite(id) ? favoritesList().filter((item) => item !== id) : [id, ...favoritesList()];
    saveData(KEY, next);
    setFavorites(next);
    return next.includes(id);
};
