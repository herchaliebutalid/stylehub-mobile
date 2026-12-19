
import { Ionicons } from '@expo/vector-icons';

import { Tabs } from 'expo-router';

import {
  Platform,
  StyleSheet,
} from 'react-native';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { COLORS } from '@/src/constants/colors';

/*
|--------------------------------------------------------------------------
| STYLEHUB CUSTOMER TAB LAYOUT
|--------------------------------------------------------------------------
|
| Customer bottom navigation.
|
| Features:
| - Roboto navigation labels
| - Safe-area support
| - Android navigation compatibility
| - Preserved navigation icons
| - Preserved tab routes
| - Existing colors and spacing
|
*/

const THEME = {

  white: '#FFFFFF',

  border: '#E7EBF0',

  navy: '#08131F',

};

/*
|--------------------------------------------------------------------------
| CUSTOMER TAB LAYOUT
|--------------------------------------------------------------------------
*/

export default function CustomerTabLayout() {

  /*
  |--------------------------------------------------------------------------
  | SAFE AREA
  |--------------------------------------------------------------------------
  */

  const insets = useSafeAreaInsets();

  const bottomInset = Math.max(0, insets.bottom);

  /*
  |--------------------------------------------------------------------------
  | TAB DIMENSIONS
  |--------------------------------------------------------------------------
  */

  const tabContentHeight = 54;

  const tabBarHeight = tabContentHeight + bottomInset;

  /*
  |--------------------------------------------------------------------------
  | RENDER NAVIGATION
  |--------------------------------------------------------------------------
  */

  return (

    <Tabs

      screenOptions={{

        /*
        |--------------------------------------------------------------------------
        | GENERAL CONFIGURATION
        |--------------------------------------------------------------------------
        */

        headerShown: false,

        tabBarHideOnKeyboard: true,

        sceneStyle: {

          backgroundColor: COLORS.background,

        },

        /*
        |--------------------------------------------------------------------------
        | NAVIGATION COLORS
        |--------------------------------------------------------------------------
        */

        tabBarActiveTintColor: THEME.navy,

        tabBarInactiveTintColor: COLORS.textLight,

        /*
        |--------------------------------------------------------------------------
        | TAB BAR STYLE
        |--------------------------------------------------------------------------
        */

        tabBarStyle: {

          height: tabBarHeight,

          paddingTop: 5,

          paddingBottom: bottomInset + 2,

          borderTopWidth: StyleSheet.hairlineWidth,

          borderTopColor: THEME.border,

          backgroundColor: THEME.white,

          elevation: Platform.OS === 'android' ? 3 : 0,

          shadowColor: '#000000',

          shadowOffset: {

            width: 0,

            height: -2,

          },

          shadowOpacity: 0.04,

          shadowRadius: 6,

        },

        /*
        |--------------------------------------------------------------------------
        | TOUCH AREA
        |--------------------------------------------------------------------------
        */

        tabBarItemStyle: {

          minHeight: 44,

          paddingVertical: 0,

        },

        /*
        |--------------------------------------------------------------------------
        | ROBOTO NAVIGATION LABELS
        |--------------------------------------------------------------------------
        */

        tabBarLabelStyle: {

          marginTop: 1,

          fontSize: 10,

          fontFamily: 'Roboto_700Bold',

          fontWeight: 'normal',

        },

        /*
        |--------------------------------------------------------------------------
        | NAVIGATION ICONS
        |--------------------------------------------------------------------------
        */

        tabBarIconStyle: {

          marginTop: 0,

          marginBottom: 0,

        },

      }}

    >

      {/*
      |--------------------------------------------------------------------------
      | HOME
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="index"

        options={{

          title: 'Home',

          tabBarIcon: ({
            color,
            size,
            focused,
          }) => (

            <Ionicons

              name={
                focused
                  ? 'home'
                  : 'home-outline'
              }

              size={size}

              color={color}

            />

          ),

        }}

      />

      {/*
      |--------------------------------------------------------------------------
      | DISCOVER
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="shops"

        options={{

          title: 'Discover',

          tabBarIcon: ({
            color,
            size,
            focused,
          }) => (

            <Ionicons

              name={
                focused
                  ? 'storefront'
                  : 'storefront-outline'
              }

              size={size}

              color={color}

            />

          ),

        }}

      />

      {/*
      |--------------------------------------------------------------------------
      | NEARBY
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="nearby"

        options={{

          title: 'Nearby',

          tabBarIcon: ({
            color,
            size,
            focused,
          }) => (

            <Ionicons

              name={
                focused
                  ? 'navigate'
                  : 'navigate-outline'
              }

              size={size}

              color={color}

            />

          ),

        }}

      />

      {/*
      |--------------------------------------------------------------------------
      | BOOKINGS
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="appointments"

        options={{

          title: 'Bookings',

          tabBarIcon: ({
            color,
            size,
            focused,
          }) => (

            <Ionicons

              name={
                focused
                  ? 'calendar'
                  : 'calendar-outline'
              }

              size={size}

              color={color}

            />

          ),

        }}

      />

      {/*
      |--------------------------------------------------------------------------
      | PROFILE
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="profile"

        options={{

          title: 'Profile',

          tabBarIcon: ({
            color,
            size,
            focused,
          }) => (

            <Ionicons

              name={
                focused
                  ? 'person'
                  : 'person-outline'
              }

              size={size}

              color={color}

            />

          ),

        }}

      />

      {/*
      |--------------------------------------------------------------------------
      | HIDDEN NOTIFICATIONS PAGE
      |--------------------------------------------------------------------------
      */}

      <Tabs.Screen

        name="notifications"

        options={{

          href: null,

        }}

      />

    </Tabs>

  );

}
