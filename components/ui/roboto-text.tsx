
import { forwardRef } from 'react';

import {
    Text as NativeText,
    TextInput as NativeTextInput,
    StyleSheet,
    type StyleProp,
    type TextInputProps,
    type TextProps,
    type TextStyle,
} from 'react-native';

/*
|--------------------------------------------------------------------------
| STYLEHUB GLOBAL ROBOTO TYPOGRAPHY
|--------------------------------------------------------------------------
|
| Shared text components for the entire mobile application.
|
| Supported features:
|
| - Roboto font family
| - Multiple font weights
| - Italic text
| - Existing font sizes
| - Existing text colors
| - Existing text alignment
| - Existing text input behavior
|
*/

/*
|--------------------------------------------------------------------------
| SELECT ROBOTO FONT WEIGHT
|--------------------------------------------------------------------------
*/

function robotoFontFor(
  style: StyleProp<TextStyle>
): string {

  const flattened = StyleSheet.flatten(style);

  const rawWeight = flattened?.fontWeight;

  const weight =
    rawWeight === 'bold'
      ? 700
      : Number(rawWeight ?? 400) || 400;

  /*
  |--------------------------------------------------------------------------
  | ITALIC
  |--------------------------------------------------------------------------
  */

  if (flattened?.fontStyle === 'italic') {

    return weight >= 600
      ? 'Roboto_700Bold_Italic'
      : 'Roboto_400Regular_Italic';

  }

  /*
  |--------------------------------------------------------------------------
  | FONT WEIGHTS
  |--------------------------------------------------------------------------
  */

  if (weight >= 900) {
    return 'Roboto_900Black';
  }

  if (weight >= 800) {
    return 'Roboto_800ExtraBold';
  }

  if (weight >= 700) {
    return 'Roboto_700Bold';
  }

  if (weight >= 600) {
    return 'Roboto_600SemiBold';
  }

  if (weight >= 500) {
    return 'Roboto_500Medium';
  }

  if (weight <= 300) {
    return 'Roboto_300Light';
  }

  return 'Roboto_400Regular';

}

/*
|--------------------------------------------------------------------------
| APPLY ROBOTO STYLING
|--------------------------------------------------------------------------
*/

function robotoStyle(
  style: StyleProp<TextStyle>
): StyleProp<TextStyle> {

  return [

    style,

    {
      fontFamily: robotoFontFor(style),

      fontWeight: 'normal',

      fontStyle: 'normal',
    },

  ];

}

/*
|--------------------------------------------------------------------------
| ROBOTO TEXT COMPONENT
|--------------------------------------------------------------------------
*/

const RobotoText = forwardRef<
  NativeText,
  TextProps
>(

  function RobotoText(
    { style, ...props },
    ref
  ) {

    return (

      <NativeText
        {...props}
        ref={ref}
        style={robotoStyle(style)}
      />

    );

  }

);

/*
|--------------------------------------------------------------------------
| ROBOTO TEXT INPUT COMPONENT
|--------------------------------------------------------------------------
*/

const RobotoTextInput = forwardRef<
  NativeTextInput,
  TextInputProps
>(

  function RobotoTextInput(
    { style, ...props },
    ref
  ) {

    return (

      <NativeTextInput
        {...props}
        ref={ref}
        style={robotoStyle(style)}
      />

    );

  }

);

/*
|--------------------------------------------------------------------------
| TYPE EXPORTS
|--------------------------------------------------------------------------
*/

export type Text = NativeText;

export type TextInput = NativeTextInput;

/*
|--------------------------------------------------------------------------
| COMPONENT EXPORTS
|--------------------------------------------------------------------------
*/

export {
    RobotoText as Text,
    RobotoTextInput as TextInput
};

