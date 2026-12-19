import { Redirect } from 'expo-router';

import {
  useAuth,
} from '@/src/context/AuthContext';

/*
|--------------------------------------------------------------------------
| STYLEHUB APPLICATION ENTRY
|--------------------------------------------------------------------------
|
| The native splash screen is managed by app/_layout.tsx.
|
| This file handles navigation after the application
| finishes initializing.
|
| No additional logo or loading animation is displayed.
|
*/

export default function IndexScreen() {

  /*
  |--------------------------------------------------------------------------
  | AUTHENTICATION STATE
  |--------------------------------------------------------------------------
  */

  const {
    user,
    isBootstrapping,
  } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | WAIT FOR AUTHENTICATION
  |--------------------------------------------------------------------------
  */

  if (isBootstrapping) {

    return null;

  }

  /*
  |--------------------------------------------------------------------------
  | CUSTOMER NAVIGATION
  |--------------------------------------------------------------------------
  */

  if (
    user?.role === 'customer'
  ) {

    return (

      <Redirect
        href="/(customer)/customer"
      />

    );

  }

  /*
  |--------------------------------------------------------------------------
  | SHOP OWNER NAVIGATION
  |--------------------------------------------------------------------------
  */

  if (
    user?.role === 'shop_owner'
  ) {

    return (

      <Redirect
        href="/(shop-owner)/shop-owner"
      />

    );

  }

  /*
  |--------------------------------------------------------------------------
  | GUEST NAVIGATION
  |--------------------------------------------------------------------------
  */

  return (

    <Redirect
      href="/(auth)/welcome"
    />

  );

}