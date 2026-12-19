import {
  Roboto_300Light,
  Roboto_400Regular,
  Roboto_400Regular_Italic,
  Roboto_500Medium,
  Roboto_600SemiBold,
  Roboto_700Bold,
  Roboto_700Bold_Italic,
  Roboto_800ExtraBold,
  Roboto_900Black,
} from '@expo-google-fonts/roboto';

import { useFonts } from 'expo-font';

import { Stack } from 'expo-router';

import * as SplashScreen from 'expo-splash-screen';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { View } from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import 'react-native-reanimated';

import {
  AuthProvider,
  useAuth,
} from '@/src/context/AuthContext';

import {
  InAppNotificationProvider,
} from '@/src/context/InAppNotificationContext';

/*
|--------------------------------------------------------------------------
| STYLEHUB NATIVE SPLASH SCREEN
|--------------------------------------------------------------------------
|
| Keep the original native splash screen visible while:
|
| 1. Roboto fonts initialize.
| 2. The saved authentication session is restored.
| 3. The minimum 3-second splash duration finishes.
|
| The separate second splash screen is no longer needed.
|
*/

void SplashScreen.preventAutoHideAsync();

/*
|--------------------------------------------------------------------------
| MINIMUM SPLASH DURATION
|--------------------------------------------------------------------------
|
| 3000 milliseconds = 3 seconds.
|
*/

const MIN_NATIVE_SPLASH_MS = 3000;

type StartupGateProps = {
  fontsReady: boolean;
};

/*
|--------------------------------------------------------------------------
| STARTUP GATE
|--------------------------------------------------------------------------
*/

function StartupGate({
  fontsReady,
}: StartupGateProps) {

  const {
    isBootstrapping,
  } = useAuth();

  const [
    minimumTimeFinished,
    setMinimumTimeFinished,
  ] = useState(false);

  const splashHidden = useRef(false);

  /*
  |--------------------------------------------------------------------------
  | MINIMUM DISPLAY DURATION
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    const timeout = setTimeout(() => {

      setMinimumTimeFinished(true);

    }, MIN_NATIVE_SPLASH_MS);

    return () => {

      clearTimeout(timeout);

    };

  }, []);

  /*
  |--------------------------------------------------------------------------
  | APPLICATION READINESS
  |--------------------------------------------------------------------------
  */

  const ready =
    fontsReady &&
    !isBootstrapping &&
    minimumTimeFinished;

  /*
  |--------------------------------------------------------------------------
  | HIDE NATIVE SPLASH AFTER INITIAL LAYOUT
  |--------------------------------------------------------------------------
  */

  const handleFirstLayout = useCallback(() => {

    if (
      ready &&
      !splashHidden.current
    ) {

      splashHidden.current = true;

      void SplashScreen.hideAsync();

    }

  }, [ready]);

  /*
  |--------------------------------------------------------------------------
  | CONTINUE SHOWING ORIGINAL SPLASH
  |--------------------------------------------------------------------------
  */

  if (!ready) {

    return null;

  }

  /*
  |--------------------------------------------------------------------------
  | APPLICATION NAVIGATION
  |--------------------------------------------------------------------------
  */

  return (

    <View
      style={{
        flex: 1,
      }}
      onLayout={handleFirstLayout}
    >

      <Stack
        screenOptions={{

          headerShown: false,

          animation: 'fade',

          contentStyle: {

            backgroundColor: '#F3F5F7',

          },

        }}
      >

        <Stack.Screen
          name="index"
        />

        <Stack.Screen
          name="(auth)"
        />

        <Stack.Screen
          name="(customer)"
        />

        <Stack.Screen
          name="(shop-owner)"
        />

      </Stack>

    </View>

  );

}

/*
|--------------------------------------------------------------------------
| ROOT LAYOUT
|--------------------------------------------------------------------------
*/

export default function RootLayout() {

  /*
  |--------------------------------------------------------------------------
  | LOAD ROBOTO FONTS
  |--------------------------------------------------------------------------
  */

  const [
    fontsLoaded,
    fontError,
  ] = useFonts({

    Roboto_300Light,

    Roboto_400Regular,

    Roboto_400Regular_Italic,

    Roboto_500Medium,

    Roboto_600SemiBold,

    Roboto_700Bold,

    Roboto_700Bold_Italic,

    Roboto_800ExtraBold,

    Roboto_900Black,

  });

  /*
  |--------------------------------------------------------------------------
  | GLOBAL PROVIDERS
  |--------------------------------------------------------------------------
  */

  return (

    <SafeAreaProvider>

      <AuthProvider>

        <InAppNotificationProvider>

          <StartupGate
            fontsReady={
              fontsLoaded ||
              !!fontError
            }
          />

        </InAppNotificationProvider>

      </AuthProvider>

    </SafeAreaProvider>

  );

}