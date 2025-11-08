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
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import images from '../../constant/Image/images';
import colors from '../../constant/colors';
import CountryPicker from 'react-native-country-picker-modal'
import { LoginButton, AccessToken, LoginManager } from 'react-native-fbsdk-next';



const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countryCode, setCountryCode] = useState('SA');
  const [callingCode, setCallingCode] = useState('+966');
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();
  const { t, i18n } = useTranslation();

 useEffect(() => {
  GoogleSignin.configure({
    webClientId: '428042808943-0puvfa548ebjufkdfriksd2hg85nlujo.apps.googleusercontent.com', // Web client ID
    offlineAccess: true,
  });
}, [])
  

  useEffect(() => {
    const initialize = async () => {
      try {
        const savedLang = await AsyncStorage.getItem('appLanguage');
        if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
          await i18n.changeLanguage(savedLang);
        }

        const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
        if (isLoggedIn === 'true') {
          navigation.getParent()?.reset({
            index: 0,
            routes: [{ name: 'Bottomtab' }],
          });
        } else {
          setLoading(false);
        }
      } catch (e) {
        console.error('Error initializing Login:', e);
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
      setBtnLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      navigation.navigate('OtpScreen', {
        phoneNumber: phoneNumber,
        countryCode: callingCode
      });
    } catch (e) {
      console.error('Error during login:', e);
      setError(t('login_failed'));
    } finally {
      setBtnLoading(false);
    }
  };

 const onGoogleButtonPress = async () => {
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    await GoogleSignin.signOut(); // clear old cache

    const userInfo = await GoogleSignin.signIn();

    console.log('USER INFO:', userInfo);

    if (!userInfo.idToken) {
      throw new Error('No ID token found');
    }

    const googleCredential = auth.GoogleAuthProvider.credential(userInfo.idToken);
    return auth().signInWithCredential(googleCredential);

  } catch (error) {
    console.log('Google Sign-In Error:');
  }
};

  // const handleFacebookLogin = async () => {
  //   try {
  //     // Attempt login with permissions
  //     const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);

  //     if (result.isCancelled) {
  //       throw 'User cancelled the login process';
  //     }

  //     // Get the Access Token
  //     const data = await AccessToken.getCurrentAccessToken();

  //     if (!data) {
  //       throw 'Something went wrong obtaining access token';
  //     }

  //     // Create a Firebase credential with the token
  //     const facebookCredential = auth.FacebookAuthProvider.credential(data.accessToken);

  //     // Sign in with the credential
  //     const user = await auth().signInWithCredential(facebookCredential);

  //     console.log('Facebook User:', user.user);
  //   } catch (error) {
  //     console.log('Facebook Login Error:', error);
  //     Alert.alert('Login Failed', error?.message || String(error));
  //   }
  // };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  const onSelect = (selectedCountry) => {
    setCountryCode(selectedCountry.cca2);
    setCallingCode(`+${selectedCountry.callingCode[0]}`);
    setShowCountryPicker(false);
  };
// const handleFacebookLogin = async () => {
//   try {
//     // 1️⃣ Request login with Facebook
//     const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);

//     if (result.isCancelled) {
//       Alert.alert('Login cancelled');
//       return;
//     }

//     // 2️⃣ Get the access token
//     const data = await AccessToken.getCurrentAccessToken();
//     if (!data) {
//       Alert.alert('Error', 'Failed to get access token');
//       return;
//     }

//     // 3️⃣ Create Firebase credential
//     const facebookCredential = FacebookAuthProvider.credential(data.accessToken);

//     // 4️⃣ Sign in to Firebase
//     const userCredential = await signInWithCredential(fbAuth, facebookCredential);

//     console.log('User signed in with Facebook:', userCredential.user);
//     Alert.alert('Login Successful', `Welcome ${userCredential.user.displayName}`);
//   } catch (error) {
//     console.error('Facebook login error:', error);
//     Alert.alert('Facebook Login Error', error.message || String(error));
//   }
// };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.header}>
          <Image
            source={images.redtext}
            style={{ width: 118, height: 68 }}
            resizeMode="contain"
          />
          <TouchableOpacity onPress={() => navigation.replace('Bottomtab')}>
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
            <Text style={styles.codeText}>{callingCode}</Text>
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

        {/* <CountryPicker
          show={showCountryPicker}
          pickerButtonOnPress={(item) => {
            setCountryCode(item.dial_code);
            setShowCountryPicker(false);
          }}
          onBackdropPress={() => setShowCountryPicker(false)}
        /> */}
        {showCountryPicker && (
          <CountryPicker
            visible
            withFilter
            withFlagButton
            withCallingCodeButton
            withCountryNameButton
            withAlphaFilter
            onClose={() => setShowCountryPicker(false)}
            onSelect={onSelect}
            countryCode={countryCode}
            theme={{
              backgroundColor: '#fff',
              primaryColor: colors.primary,
              primaryColorVariant: '#eee',
              typography: {
                primary: '#000'
              }
            }}
            containerButtonStyle={styles.countryPickerButton}
          />
        )}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={btnLoading}
          >
            <Text style={styles.loginText}>
              {btnLoading ? t('login') : t('login')}
            </Text>
          </TouchableOpacity>

          <Text style={styles.orText}>{t('or')}</Text>

         <TouchableOpacity
  style={styles.socialButton}
onPress={onGoogleButtonPress}
>
  <Image source={images.goglelogo} style={styles.socialIcon} />
  <Text style={styles.socialText}>{t('continue_with_google')}</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.socialButton} onPress={() => {LoginManager.logInWithPermissions(["public_profile", "email"]).then(function (result) {if (result.isCancelled) {alert("Login Cancelled " + JSON.stringify(result))} else {alert("Login success with permisssions: " + result.grantedPermissions.toString());alert("Login Success " + result.toString());}},function (error) {alert("Login failed with error: " + error);})}}>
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
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    marginTop: 20,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    bottom: 28,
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
  textAlign: 'left',
  writingDirection: 'ltr',// Added to force LTR alignment for the input text
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginLeft: 190,
    marginTop: 5,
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
  flexDirection: 'row',
  borderColor: '#ccc',
  marginBottom: 15,
  position: 'relative',
  backgroundColor: '#fff',
},

socialIcon: {
  width: 28,
  height: 28,
  position: 'absolute',
  left: 25, // perfect alignment like shown in the image
},

socialText: {
  fontWeight: '500',
  color: '#000',
  fontSize: 16,
  textAlign: 'center',
},

  signupContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 20,
    top: 150,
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
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  countryPickerButton: {
    width: 85,
    height: 55,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
                                               
export default Login;
