import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CountryPicker } from 'react-native-country-codes-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

import images from '../../constant/Image/images';
import colors from '../../constant/colors';

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countryCode, setCountryCode] = useState('+966');
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();
  const route = useRoute();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const initialize = async () => {
      try {
        const savedLang = await AsyncStorage.getItem('selectedLanguage');
        if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
          await i18n.changeLanguage(savedLang);
        }

        const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
        if (isLoggedIn === 'true') {
          navigation.replace('TopCities');

        } else {
          setLoading(false);
        }
      } catch (e) {
        console.log('Error initializing Login:', e);
        setLoading(false);
      }
    };
    initialize();
  }, [i18n, navigation]);

  const handlePhoneChange = (text) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    setPhoneNumber(cleaned);
    if (cleaned.length > 0 && cleaned.length < 9) {
      setError(t('error_min_digits'));
    } else {
      setError('');
    }
  };

  const handleLogin = async () => {
    if (phoneNumber.length < 9 || phoneNumber.length > 15) {
      setError(t('error_min_digits'));
      return;
    }
    setError('');
    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000)); 
      navigation.replace('OtpScreen');  
    } catch (e) {
      console.log('Error during login:', e);
      setError(t('login_failed'));
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const handleGoogleSignIn = async () => {
  try {
    const { idToken } = await GoogleSignin.signIn();

    const googleCredential = auth.GoogleAuthProvider.credential(idToken);

    const userSignIn = await auth().signInWithCredential(googleCredential);

    console.log("Google User:", userSignIn.user);

    navigation.replace("TopCities");  

  } catch (error) {
    console.error("Google Sign-In Error:", error);
  }
};


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView>
        <View style={styles.header}>
          <Image
            source={images.redtext}
            style={{ width: 118, height: 68 }}
            resizeMode="contain"
          />
          <TouchableOpacity onPress={() => navigation.replace('TopCities')}>
            <Text style={styles.skipText}>{t('skip')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>{t('welcome_back')}</Text>
          <Text style={styles.welcomeSubtitle}>{t('login_to_continue')}</Text>
        </View>
        <View style={styles.phoneContainer}>
          <TouchableOpacity
            style={styles.countryPicker}
            onPress={() => setShowCountryPicker(true)}
          >
            <Text style={styles.codeText}>{countryCode}</Text>
          </TouchableOpacity>

          <View style={styles.inputContainer}>
            <TextInput
              value={phoneNumber}
              placeholder={t('enter_number')}
              onChangeText={handlePhoneChange}
              style={styles.input}
              keyboardType="number-pad"
            />
          </View>
        </View>

        <CountryPicker
          show={showCountryPicker}
          pickerButtonOnPress={(item) => {
            setCountryCode(item.dial_code);
            setShowCountryPicker(false);
          }}
          onBackdropPress={() => setShowCountryPicker(false)}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.loginText}>
              {loading ? t('logging_in') : t('login')}
            </Text>
          </TouchableOpacity>

          <Text style={styles.orText}>{t('or')}</Text>

         <TouchableOpacity
  style={styles.socialButton}
  onPress={handleGoogleSignIn}   
>
  <Image source={images.goglelogo} style={styles.socialIcon} />
  <Text style={styles.socialText}>{t('continue_with_google')}</Text>
</TouchableOpacity>


          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => console.log('Facebook pressed')}
          >
            <Image source={images.facebook} style={styles.socialIcon} />
            <Text style={styles.socialText}>{t('continue_with_facebook')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>{t('dont_have_account')} </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.signupLink}>{t('signup')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};



const styles = StyleSheet.create({
  header: {
    marginTop: 20, 
    marginHorizontal: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerRTL: {
    flexDirection: 'row-reverse', 
  },
  skipText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 20, 
  },
  welcome: {
    marginTop: 25,
    marginLeft: 20,
    marginBottom: 10, 
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000',
  },
  welcomeSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#525758',
    marginTop: 4,
  },
  phoneContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 25,
  },
  phoneContainerRTL: {
    flexDirection: 'row-reverse',
  },
  countryPicker: {
    width: 85,
    height: 55,
    borderWidth: 1,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ccc',
  },
  codeText: {
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    flex: 1,
    height: 55,
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderColor: '#ccc',
  },
  input: {
    fontSize: 16,
    color: '#000',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginLeft: 20, 
    marginTop: 5,
    // textAlign: I18nManager.isRTL ? 'right' : 'left', 
  },
  buttonsContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 20, 
  },
  loginButton: {
    backgroundColor: '#DA4726',
    height: 55,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  loginText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  orText: {
    textAlign: 'center',
    color: '#525758',
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 15,
  },
 socialButton: {
    height: 55,
    borderWidth: 1,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    flexDirection: 'row',
    borderColor: '#ccc',
    top:20
  },
  socialIcon: {
    width: 28,
    height: 28,
    marginRight: 10,
  },
  socialText: {
    fontWeight: '500',
    color: '#000',
    fontSize: 15,
  },
  signupContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 20,
    top: 150
  },
  signupText: {
    fontSize: 18,
    color: '#000',
  },
  signupLink: {
    fontSize: 18,
    color: '#DA4726',
    fontWeight: '600',
  },
  container:{
backgroundColor:'#fff',
flex:1
  }
});

export default Login;
