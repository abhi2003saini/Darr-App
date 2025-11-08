import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, AppState, I18nManager } from 'react-native';
import colors from '../../constant/colors';
import fonts from '../../constant/fonts/fonts';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';

const OtpScreen = ({ route }) => {
  const { phoneNumber, countryCode } = route.params || {};
  const [timer, setTimer] = useState(15);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const navigation = useNavigation();
  const inputRefs = useRef([]);
  const appState = useRef(AppState.currentState);
  const isRTL = I18nManager.isRTL;
  const { t } = useTranslation();

  useEffect(() => {
    const loadTimer = async () => {
      const savedTime = await AsyncStorage.getItem('otpTimerEnd');
      if (savedTime) {
        const diff = Math.floor((parseInt(savedTime) - Date.now()) / 1000);
        if (diff > 0) {
          setTimer(diff);
        } else {
          await AsyncStorage.removeItem('otpTimerEnd');
          setTimer(15);
        }
      }
    };
    loadTimer();
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', async nextAppState => {
      if (appState.current.match(/active/) && nextAppState === 'background') {
        await AsyncStorage.setItem('otpTimerEnd', (Date.now() + timer * 1000).toString());
      }
      appState.current = nextAppState;
    });
    return () => subscription.remove();
  }, [timer]);

  const handleChange = (text, index) => {
    if (/^[0-9]?$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text) {
        const nextIndex = isRTL ? index - 1 : index + 1;
        if (nextIndex >= 0 && nextIndex < otp.length) {
          inputRefs.current[nextIndex].focus();
        }
      }

      if (!text) {
        const prevIndex = isRTL ? index + 1 : index - 1;
        if (prevIndex >= 0 && prevIndex < otp.length) {
          inputRefs.current[prevIndex].focus();
        }
      }
    }
  };

  const handleResend = () => {
    if (timer <= 0) {
      setTimer(15);
      setOtp(['', '', '', '']);
      setError('');
      inputRefs.current[isRTL ? otp.length - 1 : 0].focus();
    }
  };

  const handleContinue = async () => {
    if (otp.some(digit => digit === '')) {
      setError(t("All") || "All fields are required");
      return;
    }
    setError('');

    try {
      // Mark user as logged in only after OTP is entered
      await AsyncStorage.setItem('isLoggedIn', 'true');

      // Reset to Bottomtab through root navigator
      navigation.getParent()?.reset({
        index: 0,
        routes: [{
          name: 'Bottomtab',
          params: { screen: 'Explore', params: { screen: 'TopCities' } }
        }],
      });
    } catch (error) {
      console.error('Error during OTP verification:', error);
      setError(t("Error verifying OTP"));
    }
  };

  return (
    <View style={{ backgroundColor: '#ffff', flex: 1, alignItems: 'center', paddingTop: 40 }}>
      <View>
        <Text style={{ fontFamily: fonts.semiBold, fontSize: 20, color: colors.black }}>
          {t("otp.title")}
        </Text>
      </View>

      <View style={{ paddingTop: 10 }}>
        <Text style={{ textAlign: 'center', fontSize: 20 }}>
          {t("otp.message")}
        </Text>
        <Text style={{ textAlign: 'center', fontSize: 20, color: colors.primary }}>
          {countryCode}-{phoneNumber}
        </Text>
      </View>

      <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', paddingTop: 40, gap: 10, justifyContent: 'center' }}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => inputRefs.current[index] = ref}
            style={{
              width: 75,
              height: 68,
              borderWidth: 1,
              borderColor: '#DBDBDB',
              borderRadius: 10,
              textAlign: 'center',
              fontSize: 22,
              fontFamily: fonts.semiBold,
              color: colors.black,
            }}
            maxLength={1}
            keyboardType="number-pad"
            value={otp[index]}
            onChangeText={text => handleChange(text, index)}
          />
        ))}
      </View>

      {error ? (
        <Text style={{ color: 'red', fontSize: 14, paddingTop: 10 }}>
          {error}
        </Text>
      ) : null}

      <View style={{ paddingTop: 20 }}>
        <Text style={{ fontSize: 15 }}>
          {t("otp.resend_info_1")}
        </Text>
        <Text style={{ fontSize: 15 }}>
          {t("otp.resend_info_2")}
        </Text>
      </View>

      <View style={{ paddingTop: 10 }}>
        {timer > 0 ? (
          <Text style={{ fontSize: 16, color: colors.primary }}>00:{timer}</Text>
        ) : (
          <Text style={{ fontSize: 16, color: colors.primary }}>
            {t("otp.resend_available")}
          </Text>
        )}
      </View>

      <TouchableOpacity
        style={{
          width: 350,
          height: 59,
          borderWidth: 1,
          borderColor: colors.primary,
          borderRadius: 40,
          justifyContent: 'center',
          top: 35
        }}
        onPress={handleResend}
      >
        <Text style={{
          textAlign: 'center',
          fontSize: 18,
          fontFamily: fonts.semiBold,
          color: colors.primary
        }}>
          {t("otp.resend_btn")}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          width: 350,
          height: 59,
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 40,
          borderColor: colors.primary,
          backgroundColor: colors.primary,
          top: 320
        }}
        onPress={handleContinue}
      >
        <Text style={{ fontSize: 18, fontFamily: fonts.semiBold, color: colors.white }}>
          {t("otp.continue_btn")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpScreen;
