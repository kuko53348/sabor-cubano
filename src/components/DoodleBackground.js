// components/DoodleBackground.js
// The wallpaper of the home: the Cuban kitchen doodles in a single ink per
// theme - brown on the light page, cream on the dark one - faded to 0.05 and
// softly blurred, the way WhatsApp and Telegram paint theirs. The theme is
// read on every render, so flipping it in Ajustes swaps the ink in place.
// The red of the original illustration is gone on purpose: a wallpaper has to
// sit under both themes without tinting them.
import { Container, getTheme } from 'flet-box';

const INK = {
    dark: './src/assets/doodle-cuba-dark.webp',
    light: './src/assets/doodle-cuba-light.webp'
};

export const DoodleBackground = () =>
    Container({
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 0,
        pointerEvents: 'none',
        bgImage: 'url("' + (INK[getTheme()] || INK.light) + '")',
        bgSize: 'cover',
        bgPosition: 'center',
        bgRepeat: 'no-repeat',
        opacity: 0.03,
        filter: 'blur(8px)'
    });

export default DoodleBackground;
