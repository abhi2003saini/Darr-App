import React, { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from 'react-native-splash-screen';
import { StatusBar, I18nManager, View, ActivityIndicator, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from './src/locales/i18n';
import MainNavigation from './src/navigation/MainNavigation';


const App = () => {
  const [isLangReady, setIsLangReady] = useState(false);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initApp = async () => {
      try {
        SplashScreen.hide();
        I18nManager.allowRTL(true);

        const savedLang = await AsyncStorage.getItem('appLanguage');
        if (savedLang) {
          await i18n.changeLanguage(savedLang);
          I18nManager.forceRTL(savedLang === 'ar');
        }
      } catch (e) {
        
        console.log('Error loading saved language:', e);
      } finally {
        setIsLangReady(true);
      }
    };
    initApp();
  }, []);

  useEffect(() => {
    if (isLangReady) { 
      fetch('https://fakestoreapi.com/products')
        .then((response) => response.json())  
        .then((data) => {
          setData(data);  
          setLoading(false);
          console.log('API Response:', data);  
        })
        .catch((error) => {
          setError('Something went wrong!');
          setLoading(false);
          console.error('API Error:', error);
        });
    }
  }, [isLangReady]);  

  if (!isLangReady || loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" />
          <I18nextProvider i18n={i18n}>
            <NavigationContainer>
              <MainNavigation />
            </NavigationContainer>
          </I18nextProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
