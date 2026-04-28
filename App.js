import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import SplashScreen  from './screens/SplashScreen';
import LoginScreen   from './screens/LoginScreen';
import SignupScreen  from './screens/SignupScreen';
import OnboardScreen from './screens/OnboardScreen';
import KYCScreen     from './screens/KYCScreen';
import PlanScreen    from './screens/PlanScreen';
import Dashboard     from './screens/Dashboard';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash"    component={SplashScreen}  />
        <Stack.Screen name="Login"     component={LoginScreen}   />
        <Stack.Screen name="Signup"    component={SignupScreen}  />
        <Stack.Screen name="Onboard"   component={OnboardScreen} />
        <Stack.Screen name="KYC"       component={KYCScreen}     />
        <Stack.Screen name="Plan"      component={PlanScreen}    />
        <Stack.Screen name="Dashboard" component={Dashboard}     />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
