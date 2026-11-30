import appColors from './src/theme/colors.json';
import "./global.css";
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, ActivityIndicator, Image, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TabNavigator } from './src/Users/navigation/TabNavigator';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import { LoginScreen } from './src/Auth/LoginScreen';
import { RegisterScreen } from './src/Auth/RegisterScreen';
import { OnboardingScreen } from './src/Auth/OnboardingScreen';

import { ProfileScreen } from './src/Users/screens/ProfileScreen';
import { EditProfileScreen } from './src/Users/screens/EditProfileScreen';
import { OrdersScreen } from './src/Users/screens/OrdersScreen';
import { SettingsScreen } from './src/Users/screens/SettingsScreen';
import { HelpSupportScreen } from './src/Users/screens/HelpSupportScreen';
import { AboutScreen } from './src/Users/screens/AboutScreen';
import ProductDetails from './src/Users/screens/ProductDetails';
import CheckoutScreen from './src/Users/screens/CheckoutScreen';
import { AddressScreen } from './src/Users/screens/AddressScreen';
import { Wishlist } from './src/Users/pages/Wishlist';
import { StoreProvider } from './src/context/StoreContext';
import { ErrorBoundary } from './src/Users/components/ErrorBoundary';
import Toast from 'react-native-toast-message';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  const { user, isLoading, hasSeenOnboarding } = useContext(AuthContext);

  if (isLoading) {
    return (
      <LinearGradient
        colors={[appColors.primary, appColors.primaryDark, appColors.primaryDark]}
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      >
        <View style={{ alignItems: 'center', elevation: 12, shadowColor: appColors.black, shadowOpacity: 0.3, shadowRadius: 15, shadowOffset: { width: 0, height: 8 } }}>
          <View style={{ width: 110, height: 110, backgroundColor: appColors.white, borderRadius: 32, justifyContent: 'center', alignItems: 'center' }}>
            <Image 
              source={require('./src/assets/images/logo.png')}
              style={{ width: 75, height: 75 }} 
              resizeMode="contain" 
            />
          </View>
        </View>
        <Text style={{ marginTop: 24, fontSize: 32, fontWeight: '900', color: appColors.white, letterSpacing: 1 }}>MarketApp</Text>
        <Text style={{ marginTop: 6, fontSize: 16, color: 'rgba(255,255,255,0.85)', fontWeight: '500' }}>Freshness Delivered</Text>
        <View style={{ position: 'absolute', bottom: 70 }}>
          <ActivityIndicator size="large" color={appColors.white} />
        </View>
      </LinearGradient>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!hasSeenOnboarding ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : user ? (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="Wishlist" component={Wishlist} />
            <Stack.Screen name="ProductDetails" component={ProductDetails} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="UserProfile" component={ProfileScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Orders" component={OrdersScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
            <Stack.Screen name="About" component={AboutScreen} />
            <Stack.Screen name="Addresses" component={AddressScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <AuthProvider>
          <StoreProvider>
            <RootNavigator />
            <Toast />
          </StoreProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

export default App;
