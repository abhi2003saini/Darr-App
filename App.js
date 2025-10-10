import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from 'react-native-splash-screen';
import Stacknav from './src/navigation/Stacknav'; 
import { StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { I18nManager } from 'react-native'; 
import { I18nextProvider } from 'react-i18next';
import i18n from './src/locales/i18n'; 
import { GoogleSignin } from "@react-native-google-signin/google-signin";

const App = () => {
  useEffect(() => {
    SplashScreen.hide();
    I18nManager.allowRTL(true);
    GoogleSignin.configure({
      webClientId: "352684605279-i5dupp7i8tb14u9fq35ftdglrmq68tdh.apps.googleusercontent.com", 
      offlineAccess: true, 
    });
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor="#ffff"
          />
          <I18nextProvider i18n={i18n}> 
            <NavigationContainer>
              <Stacknav />
            </NavigationContainer>
          </I18nextProvider>
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;