
import {
  StyleSheet,
  type TextProps,
} from 'react-native';

import {
  Text,
} from '@/components/ui/roboto-text';

import {
  useThemeColor,
} from '@/hooks/use-theme-color';

/*
|--------------------------------------------------------------------------
| STYLEHUB THEMED TEXT
|--------------------------------------------------------------------------
|
| Shared text component using Roboto.
|
| Features:
|
| - Roboto typography
| - Light and dark theme support
| - Regular text
| - Semibold text
| - Titles
| - Subtitles
| - Links
|
*/

export type ThemedTextProps = TextProps & {

  lightColor?: string;

  darkColor?: string;

  type?:
    | 'default'
    | 'title'
    | 'defaultSemiBold'
    | 'subtitle'
    | 'link';

};

/*
|--------------------------------------------------------------------------
| THEMED TEXT COMPONENT
|--------------------------------------------------------------------------
*/

export function ThemedText({

  style,

  lightColor,

  darkColor,

  type = 'default',

  ...rest

}: ThemedTextProps) {

  /*
  |--------------------------------------------------------------------------
  | GET THEME COLOR
  |--------------------------------------------------------------------------
  */

  const color = useThemeColor(

    {
      light: lightColor,
      dark: darkColor,
    },

    'text'

  );

  /*
  |--------------------------------------------------------------------------
  | RENDER ROBOTO TEXT
  |--------------------------------------------------------------------------
  */

  return (

    <Text

      style={[

        {
          color,
        },

        type === 'default'
          ? styles.default
          : undefined,

        type === 'title'
          ? styles.title
          : undefined,

        type === 'defaultSemiBold'
          ? styles.defaultSemiBold
          : undefined,

        type === 'subtitle'
          ? styles.subtitle
          : undefined,

        type === 'link'
          ? styles.link
          : undefined,

        style,

      ]}

      {...rest}

    />

  );

}

/*
|--------------------------------------------------------------------------
| TEXT STYLES
|--------------------------------------------------------------------------
*/

const styles = StyleSheet.create({

  /*
  |--------------------------------------------------------------------------
  | DEFAULT TEXT
  |--------------------------------------------------------------------------
  */

  default: {

    fontSize: 16,

    lineHeight: 24,

  },

  /*
  |--------------------------------------------------------------------------
  | SEMIBOLD TEXT
  |--------------------------------------------------------------------------
  */

  defaultSemiBold: {

    fontSize: 16,

    lineHeight: 24,

    fontWeight: '600',

  },

  /*
  |--------------------------------------------------------------------------
  | TITLE TEXT
  |--------------------------------------------------------------------------
  */

  title: {

    fontSize: 32,

    fontWeight: 'bold',

    lineHeight: 32,

  },

  /*
  |--------------------------------------------------------------------------
  | SUBTITLE TEXT
  |--------------------------------------------------------------------------
  */

  subtitle: {

    fontSize: 20,

    fontWeight: 'bold',

  },

  /*
  |--------------------------------------------------------------------------
  | LINK TEXT
  |--------------------------------------------------------------------------
  */

  link: {

    lineHeight: 30,

    fontSize: 16,

    color: '#0a7ea4',

  },

});
