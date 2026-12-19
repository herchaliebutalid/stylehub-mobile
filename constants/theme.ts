
/*
|--------------------------------------------------------------------------
| STYLEHUB MOBILE THEME
|--------------------------------------------------------------------------
|
| Shared colors and font configuration
| for the StyleHub mobile application.
|
| Primary font: Roboto
|
| Supported platforms:
| - Android
| - iOS
| - Web
|
*/

/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

import { Platform } from 'react-native';

/*
|--------------------------------------------------------------------------
| TINT COLORS
|--------------------------------------------------------------------------
*/

const tintColorLight = '#0a7ea4';

const tintColorDark = '#fff';

/*
|--------------------------------------------------------------------------
| APPLICATION COLORS
|--------------------------------------------------------------------------
|
| Existing colors are preserved.
|
*/

export const Colors = {

  light: {

    text: '#11181C',

    background: '#fff',

    tint: tintColorLight,

    icon: '#687076',

    tabIconDefault: '#687076',

    tabIconSelected: tintColorLight,

  },

  dark: {

    text: '#ECEDEE',

    background: '#151718',

    tint: tintColorDark,

    icon: '#9BA1A6',

    tabIconDefault: '#9BA1A6',

    tabIconSelected: tintColorDark,

  },

};

/*
|--------------------------------------------------------------------------
| GLOBAL FONT CONFIGURATION
|--------------------------------------------------------------------------
|
| Roboto is the primary sans-serif font.
|
| Font files are loaded in:
|
| app/_layout.tsx
|
| Individual text weights are handled by:
|
| components/ui/roboto-text.tsx
|
*/

export const Fonts = Platform.select({

  /*
  |--------------------------------------------------------------------------
  | IOS
  |--------------------------------------------------------------------------
  */

  ios: {

    sans: 'Roboto_400Regular',

    serif: 'ui-serif',

    rounded: 'ui-rounded',

    mono: 'ui-monospace',

  },

  /*
  |--------------------------------------------------------------------------
  | ANDROID / DEFAULT
  |--------------------------------------------------------------------------
  */

  default: {

    sans: 'Roboto_400Regular',

    serif: 'serif',

    rounded: 'normal',

    mono: 'monospace',

  },

  /*
  |--------------------------------------------------------------------------
  | WEB
  |--------------------------------------------------------------------------
  */

  web: {

    sans:
      "'Roboto_400Regular', Roboto, Arial, sans-serif",

    serif:
      "Georgia, 'Times New Roman', serif",

    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",

    mono:
      "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",

  },

});
