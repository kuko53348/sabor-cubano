// database/backgrounds.js
// The app's background system: a gradient per preset (the shell repaints when
// the Settings screen changes it), a "cover" preset tinted by whatever the app
// is showing, and an optional wallpaper image an app can layer on top.
import { useState, Storage } from 'flet-box';

export const BACKGROUNDS = [
    { id: 'cover', label: 'Cover' },
    { id: 'default', label: 'Default' },
    { id: 'ocean', label: 'Ocean' },
    { id: 'sunset', label: 'Sunset' },
    { id: 'forest', label: 'Forest' },
    { id: 'black', label: 'Black' }
];

const GRADIENTS = {
    default: '',
    ocean: 'linear-gradient(160deg, #0b2545 0%, #13315c 55%, #08101c 100%)',
    sunset: 'linear-gradient(160deg, #3b0d1a 0%, #7a1f3d 55%, #14060b 100%)',
    forest: 'linear-gradient(160deg, #0b2a1d 0%, #14532d 55%, #06130c 100%)',
    black: '#000000'
};

// The "cover" preset: tinted by whatever the app is showing, darkened so text
// stays readable on top. The screen that opens something calls
// setBackgroundCover(url) and the shell follows.
const COVER_TINT = 'linear-gradient(180deg, rgba(9, 9, 11, 0.45) 0%, rgba(9, 9, 11, 0.92) 78%)';
const coverGradient = (url) => (url ? `${COVER_TINT}, url("${url}") center / cover no-repeat` : '');

const stored = Storage.getData('background') || 'default';
const [background, setBackgroundState] = useState('template-background', stored);
const [coverUrl, setCoverState] = useState('template-background-cover', '');
const [gradient, setGradientState] = useState(
    'template-background-gradient',
    stored === 'cover' ? coverGradient(Storage.getData('background-cover') || '') : GRADIENTS[stored] || ''
);

export const currentBackground = () => background;
export const backgroundGradient = () => gradient;

/** Follows what the app is showing (a video, a song): its artwork tints "cover". */
export const setBackgroundCover = (url) => {
    const clean = String(url || '');
    if (!clean || clean === coverUrl) return;
    Storage.saveData('background-cover', clean);
    setCoverState(clean);
    if (background === 'cover') setGradientState(coverGradient(clean));
};

export const changeBackground = (id) => {
    Storage.saveData('background', id);
    setBackgroundState(id);
    setGradientState(id === 'cover' ? coverGradient(coverUrl || Storage.getData('background-cover') || '') : GRADIENTS[id] || '');
};
