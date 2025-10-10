import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, I18nManager } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import i18n from "../locales/i18n";

import TopCities from '../Screen/TopCities';
import Card from '../Screen/Card';
import WithCarousel from '../Screen/WithCarousel';
import CarouselScreen from '../Screen/Carousel';
import PropertyListing from '../Screen/PropertyListing';
import CarouselP from '../Screen/CarouselP';
import MapScreen from '../Screen/MapScreen';
import Saved from '../Screen/Saved';
import More from '../Screen/More';
import Footer from '../Screen/Footer';
import Trips from '../Screen/Trips';
import Inbox from '../Screen/Inbox';
import ModalData from '../Screen/ModalData';
import ChooseProperty from '../Screen/ChooseProperty';
import ReservationDate from '../Screen/ReservationDate';
import Numberguest from '../Screen/Numberguest';
import PropertyDetails from '../Screen/PropertyDetails';
import ChooseLanguage from '../Screen/ChooseLanguage';
import Login from '../navigation/Auth/Login';
import Signup from "../navigation/Auth/Signup";
import OtpScreen from "../Screen/OtpScreen";
import IntroScreen from '../Screen/IntroScreen'; 

const Stack = createNativeStackNavigator();

const Stacknav = () => {
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const otpPending = await AsyncStorage.getItem('otpPending');
        const loginStatus = await AsyncStorage.getItem('isLoggedIn');
        const langChosen = await AsyncStorage.getItem('hasChosenLanguage');
        const hasSeenIntro = await AsyncStorage.getItem('hasSeenIntro');
        let savedLang = await AsyncStorage.getItem('selectedLanguage');

        if (langChosen === 'true') {
          if (!savedLang || (savedLang !== 'en' && savedLang !== 'ar')) {
            savedLang = 'en';
            await AsyncStorage.setItem('selectedLanguage', savedLang);
          }
          await i18n.changeLanguage(savedLang);
          I18nManager.forceRTL(savedLang === 'ar');
          console.log(`Language set to: ${savedLang}`);
        }
        if (otpPending === 'true') {
          setInitialRoute('OtpScreen'); 
        } else if (loginStatus === 'true') {
          setInitialRoute('TopCities'); 
        } else if (hasSeenIntro !== 'true') {
          setInitialRoute('IntroScreen');
        } else if (langChosen !== 'true') {
          setInitialRoute('ChooseLanguage');
        } else {
          setInitialRoute('Login'); 
        }

      } catch (error) {
        console.error('Failed to load app data:', error);
        await i18n.changeLanguage('en');
        I18nManager.forceRTL(false);
        await AsyncStorage.setItem('selectedLanguage', 'en');
        await AsyncStorage.setItem('hasChosenLanguage', 'true');
        setInitialRoute('IntroScreen'); 
      }
    };

    loadData();
  }, []);

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TopCities" component={TopCities} />
      <Stack.Screen name="Card" component={Card} />
      <Stack.Screen name="WithCarousel" component={WithCarousel} />
      <Stack.Screen name="MapScreen" component={MapScreen} />
      <Stack.Screen name="ReservationDate" component={ReservationDate} />
      <Stack.Screen name="Carousel" component={CarouselScreen} />
      <Stack.Screen name="PropertyListing" component={PropertyListing} />
      <Stack.Screen name="CarouselP" component={CarouselP} />
      <Stack.Screen name="ChooseProperty" component={ChooseProperty} />
      <Stack.Screen name="Numberguest" component={Numberguest} />
      <Stack.Screen name="PropertyDetails" component={PropertyDetails} />
      <Stack.Screen name="ChooseLanguage" component={ChooseLanguage} />
      <Stack.Screen name="OtpScreen" component={OtpScreen} />
      <Stack.Screen name="Saved" component={Saved} />
      <Stack.Screen name="ModalData" component={ModalData} />
      <Stack.Screen name="More" component={More} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen name="Trips" component={Trips} />
      <Stack.Screen name="Inbox" component={Inbox} />
      <Stack.Screen name="Footer" component={Footer} />
      <Stack.Screen name="IntroScreen" component={IntroScreen} />
    </Stack.Navigator>
  );
};

export default Stacknav;
