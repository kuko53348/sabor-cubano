// database/themes.js
// The one place an app changes its colors.
//
// Every widget reads its colors from the framework's tokens (colors.text,
// colors.primary, colors.border...), so a value changed here changes buttons,
// text, inputs, dialogs and every surface at once - no screen has to be
// touched. Theme choice itself is handled by the framework and follows the
// saved or system setting.
import { palettes, registerPalette, getData, saveData, getTheme, applyPalette } from 'flet-box';

// Color theme: one entry per token, starting at the framework's own value.
// Replace a value with a color to change it, or delete a line to keep the
// framework's. Any other token of the palette can be added the same way: this
// object is merged over palettes.light / dark.
// Sabor Cubano's palette: warm paper and a tomato-clay brand, with the deep
// green of a palm as the second voice. Every value still lands on a token, so
// a screen never writes a hex of its own.
const CUBAN = {
  light: {
    primary: '#B4432B',
    onPrimary: '#FFFFFF',
    primaryBg: '#F8E6DE',
    secondary: '#2E6B4F',
    onSecondary: '#FFFFFF',
    background: '#FFF7EC',
    surface: '#FFFFFF',
    surface2: '#FBF1E3',
    card: '#FFFCF7',
    text: '#2B1A12',
    textSecondary: '#7A6154',
    textDisabled: '#B8A597',
    border: '#ECDFCE',
    divider: '#F2E8DA',
    success: '#2F6B3A',
    successStrong: '#245A2E',
    warning: '#B7791F',
    warningStrong: '#8A5A12',
    danger: '#B3261E',
    dangerStrong: '#8F1D16',
    error: '#B3261E',
    errorBg: '#FBE7E4',
    // Not framework tokens: ink over a photograph is white in both themes,
    // and the frosted border has to exist on the light photo too.
    onPhoto: '#FFFFFF',
    // The restaurant wall on the welcome photo: the one warm yellow the UI
    // borrows so the button and the picture read as the same place. It carries
    // dark words only - the wall itself is too light for text on a card.
    terrace: '#E89A2E',
    onTerrace: '#3A2208',
    glass: 'rgba(255, 252, 247, 0.78)',
    glassBorder: 'rgba(255, 255, 255, 0.75)'
  },
  dark: {
    primary: '#E8825F',
    onPrimary: '#2A1008',
    primaryBg: '#3A2118',
    secondary: '#8FC7A8',
    onSecondary: '#10241A',
    background: '#13100C',
    surface: '#1E1813',
    surface2: '#251D17',
    card: '#251D17',
    text: '#F8EFE2',
    textSecondary: '#C9B6A4',
    textDisabled: '#7E6C5E',
    border: '#3A2D23',
    divider: '#2A211A',
    success: '#7FBF8B',
    successStrong: '#A5D8AE',
    warning: '#E0B15C',
    warningStrong: '#F0C97E',
    danger: '#F09A8E',
    dangerStrong: '#F7B7AE',
    error: '#F09A8E',
    errorBg: '#3A1B16',
    onPhoto: '#FFFFFF',
    // Same wall, a touch brighter so it holds on the dark page.
    terrace: '#F0A94A',
    onTerrace: '#2A1604',
    // Warm frosted pane, so glass chrome matches the dark palette instead of
    // the framework's default cool zinc glass.
    glass: 'rgba(30, 24, 19, 0.78)',
    glassBorder: 'rgba(248, 239, 226, 0.24)'
  }
};

const themed = (base, mode) => ({
  ...base,
  ...CUBAN[mode]
});

// One color theme per mode: a value that reads on white rarely reads on the
// dark page, so they are edited separately.
export const colorTheme = {
  light: themed(palettes.light, 'light'),
  dark: themed(palettes.dark, 'dark'),
};

export const lightColors = { ...palettes.light, ...colorTheme.light };
export const darkColors = { ...palettes.dark, ...colorTheme.dark };

// Registered under the framework's own palette names: setTheme('light') and
// the system preference both open with these colors.
registerPalette('light', lightColors);
registerPalette('dark', darkColors);

// ── Per-token overrides (Ajustes -> Colores) ───────────────────────────────
// What the color modal writes: token -> color, per mode, stored so it
// survives a restart. The base is kept aside because re-registering over the
// live palette would make every change permanent (an override could never be
// undone).
const BASE = { light: { ...lightColors }, dark: { ...darkColors } };
const OVERRIDES_KEY = 'color-theme-overrides.v1';

export const COLOR_TOKENS = [
  'primary',
  'onPrimary',
  'text',
  'textSecondary',
  'background',
  'surface',
  'card',
  'border',
  'success',
  'warning',
  'danger',
  'focusRing',
];

export const COLOR_TOKEN_LABELS = {
  primary: 'Brand',
  onPrimary: 'On brand',
  text: 'Text',
  textSecondary: 'Soft text',
  background: 'Background',
  surface: 'Panel',
  card: 'Card',
  border: 'Border',
  success: 'Success',
  warning: 'Warning',
  danger: 'Danger',
  focusRing: 'Focus',
};

const readOverrides = () => {
  try {
    return getData(OVERRIDES_KEY) || {};
  } catch {
    return {};
  }
};

const paintOverrides = () => {
  const overrides = readOverrides();
  for (const mode of ['light', 'dark']) {
    registerPalette(mode, { ...BASE[mode], ...(overrides[mode] || {}) });
  }
  applyPalette(getTheme());
};

/** The color a token shows right now (override, else the base). */
export const colorValue = (token, mode = getTheme()) =>
  (readOverrides()[mode] || {})[token] || (BASE[mode] || BASE.light)[token] || '#000000';

/** The colors offered for any token: the palette's families and neutrals. */
export const colorSwatches = (mode = getTheme()) => {
  const base = BASE[mode] || BASE.light;
  const names = [
    'primary',
    'secondary',
    'success',
    'warning',
    'danger',
    'info',
    'focusRing',
    'text',
    'textSecondary',
    'background',
    'surface',
    'card',
    'border',
    'gray200',
    'gray400',
    'gray600',
    'gray800',
  ];
  return [...new Set(names.map((name) => base[name]).filter(Boolean))];
};

export const setColorToken = (token, value) => {
  const mode = getTheme();
  const overrides = readOverrides();
  overrides[mode] = { ...(overrides[mode] || {}), [token]: value };
  saveData(OVERRIDES_KEY, overrides);
  paintOverrides();
};

export const resetColorTheme = () => {
  saveData(OVERRIDES_KEY, {});
  paintOverrides();
};

// Saved overrides apply from the first paint, without flashing the base.
const savedOverrides = readOverrides();
for (const mode of ['light', 'dark']) {
  registerPalette(mode, { ...BASE[mode], ...(savedOverrides[mode] || {}) });
}
