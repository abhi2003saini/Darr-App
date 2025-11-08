import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IntroScreen from '../Screen/IntroScreen';
import ChooseLanguage from '../Screen/ChooseLanguage';
import Auth from './Auth/Auth';
import Bottomtab from './Bootamtab'; 

const Stack = createNativeStackNavigator();

const MainNavigation = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [initialScreen, setInitialScreen] = useState('IntroScreen');

  useEffect(() => {
    const checkAppState = async () => {
      try {
        const hasSeenIntro = await AsyncStorage.getItem('hasSeenIntro');
        const hasChosenLanguage = await AsyncStorage.getItem('hasChosenLanguage');
        const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');

        console.log('AsyncStorage values:', { hasSeenIntro, hasChosenLanguage, isLoggedIn });

        if (!hasSeenIntro) {
          setInitialScreen('IntroScreen');
        } else if (!hasChosenLanguage) {
          setInitialScreen('ChooseLanguage');
        } else if (!isLoggedIn) {
          setInitialScreen('Auth');
        } else {
          setInitialScreen('Bottomtab');
        }
      } catch (error) {
        console.error('Error checking app state:', error);
        setInitialScreen('IntroScreen');  
      } finally {
        setIsLoading(false);
      }
    };

    checkAppState();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  } 

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialScreen}>
      <Stack.Screen name="IntroScreen" component={IntroScreen} />
      <Stack.Screen name="ChooseLanguage" component={ChooseLanguage} />
      <Stack.Screen name="Auth" component={Auth} />
      <Stack.Screen name="Bottomtab" component={Bottomtab} />
    </Stack.Navigator>
  );
};

export default MainNavigation;