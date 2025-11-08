// import {
//   View,
//   Text,
//   Image,
//   TextInput,
//   FlatList,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   ScrollView,
//   Platform,
//   Alert,
// } from 'react-native';
// import React, { useState } from 'react';
// import { useNavigation } from '@react-navigation/native';
// import { CountryPicker } from 'react-native-country-codes-picker';
// import images from '../../constant/Image/images';
// import colors from '../../constant/colors';
// import { useTranslation } from 'react-i18next';

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     Phonenumber: '',
//     CountryCode: '+91',
//     CountryName: 'India',
//     Password: '',
//     ConfirmPassword: '',
//   });

//   const [showPassword, setShowPassword] = useState({
//     Password: false,
//     ConfirmPassword: false,
//   });
//   const [agree, setAgree] = useState(false);
//   const [showCountryPicker, setShowCountryPicker] = useState(false);
//   const [errors, setErrors] = useState({});
//   const navigation = useNavigation();
//   const { t } = useTranslation();

//   const form = [
//     { key: 'fullName', label: 'form.fullName', placeholder: 'form.enter_name' },
//     { key: 'email', label: 'form.email', placeholder: 'form.enter_email' },
//     { key: 'Phonenumber', label: 'form.phone_number', placeholder: 'form.enter_phone', isPhone: true },
//     { key: 'Country', label: 'form.country', placeholder: 'form.select_country' },
//     { key: 'Password', label: 'form.password', placeholder: 'form.enter_password', isPassword: true },
//     { key: 'ConfirmPassword', label: 'form.confirm_password', placeholder: 'form.enter_confirm_password', isPassword: true }
//   ];

//   const validate = () => {
//     let newErrors = {};
//     if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Enter a valid email';
//     }
//     if (!formData.Phonenumber.trim()) {
//       newErrors.Phonenumber = 'Phone number is required';
//     } else if (formData.Phonenumber.length < 8) {
//       newErrors.Phonenumber = 'Phone number must be at least 8 digits';
//     }
//     if (!formData.Password) {
//       newErrors.Password = 'Password is required';
//     } else if (formData.Password.length < 6) {
//       newErrors.Password = 'Password must be at least 6 characters';
//     }
//     if (!formData.ConfirmPassword) {
//       newErrors.ConfirmPassword = 'Confirm Password is required';
//     } else if (formData.Password !== formData.ConfirmPassword) {
//       newErrors.ConfirmPassword = 'Passwords do not match';
//     }
//     if (!agree) {
//       newErrors.agree = 'You must agree to terms & conditions';
//     }
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSignup = () => {
//     if (validate()) {
//       navigation.navigate('TopCities');
//     } else {
//       Alert.alert('please check it ');
//     }
//   };

//   const renderItem = ({ item }) => (
//     <View style={{ marginBottom: 15 }}>
//       <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textDarkGray, marginBottom: 5 }}>
//         {t(item.label)}
//       </Text>
//       {item.isPhone ? (
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             borderWidth: 1,
//             borderColor: errors[item.key] ? 'red' : colors.handleGray,
//             borderRadius: 8,
//             backgroundColor: colors.white,
//           }}
//         >
//           <TouchableOpacity
//             onPress={() => setShowCountryPicker(true)}
//             style={{
//               paddingHorizontal: 12,
//               paddingVertical: 16,
//               borderRightWidth: 1,
//               borderRightColor: '#ccc',
//               justifyContent: 'center',
//               alignItems: 'center',
//             }}
//           >
//             <Text style={{ fontSize: 16, color: colors.black }}>
//               {formData.CountryCode}
//             </Text>
//           </TouchableOpacity>
//           <TextInput
//             style={{
//               fontSize: 16,
//               color: colors.black,
//               paddingHorizontal: 10,
//               paddingVertical: 16,
//               flex: 1,
//             }}
//             keyboardType="phone-pad"
//             placeholder={t(item.placeholder)}
//             placeholderTextColor="#999"
//             value={formData.Phonenumber}
//             onChangeText={(text) => setFormData({ ...formData, Phonenumber: text })}
//           />
//         </View>
//       ) : item.key === 'Country' ? (
//         <TouchableOpacity
//           onPress={() => setShowCountryPicker(true)}
//           style={{
//             borderWidth: 1,
//             borderColor: colors.handleGray,
//             borderRadius: 8,
//             backgroundColor: colors.white,
//             flexDirection: 'row',
//             alignItems: 'center',
//             paddingHorizontal: 10,
//             paddingVertical: 16,
//             justifyContent: 'space-between',
//           }}
//         >
//           <Text style={{ fontSize: 16, color: colors.black }}>
//             {formData.CountryName}
//           </Text>
//           <Image
//             source={require('../../assets/images/arrows.png')}
//             style={{ width: 16, height: 16, tintColor: images.tintColo }}
//           />
//         </TouchableOpacity>
//       ) : (
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             borderWidth: 1,
//             borderColor: errors[item.key] ? 'red' : '#ccc',
//             borderRadius: 8,
//             backgroundColor: colors.white,
//           }}
//         >
//           <TextInput
//             style={{
//               fontSize: 16,
//               color: '#000',
//               paddingHorizontal: 10,
//               paddingVertical: 16,
//               flex: 1,
//             }}
//             placeholder={t(item.placeholder)}
//             placeholderTextColor="#999"
//             secureTextEntry={item.isPassword && !showPassword[item.key]}
//             value={formData[item.key]}
//             onChangeText={(text) => setFormData({ ...formData, [item.key]: text })}
//           />
//           {item.isPassword && (
//             <TouchableOpacity
//               onPress={() =>
//                 setShowPassword({ ...showPassword, [item.key]: !showPassword[item.key] })
//               }
//             >
//               <Image
//                 source={showPassword[item.key] ? images.show : images.hide}
//                 style={{ width: 23, height: 15, marginRight: 10 }}
//               />
//             </TouchableOpacity>
//           )}
//         </View>
//       )}
//       {errors[item.key] && (
//         <Text style={{ color: 'red', marginTop: 5 }}>{errors[item.key]}</Text>
//       )}
//     </View>
//   );
//   return (
//     <KeyboardAvoidingView
//       style={{ flex: 1, backgroundColor: 'white' }}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
//     >
//       <View style={{ flex: 1 }}>
//         <View
//           style={{
//             width: '100%',
//             height: 75,
//             backgroundColor: 'white',
//             alignItems: 'center',
//             flexDirection: 'row',
//             gap: 20,
//             paddingLeft: 20,
//             borderBottomWidth: 1,
//             borderColor: '#322E28',
//           }}
//         >
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={images.Back} style={{ width: 11, height: 20 }} />
//           </TouchableOpacity>
//           <Text style={{ fontSize: 18 }}>{t("Signup")}</Text>
//         </View>

//         <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
//           <View style={{ padding: 15 }}>
//             <Text style={{ fontSize: 30, fontWeight: '600', marginBottom: 3 }}>
//               {t("create_account")}
//             </Text>
//             <Text style={{ fontSize: 16, color: colors.colo, fontWeight: '600' }}>
//               {t("get_started")}
//             </Text>
//           </View>

//           <View style={{ marginTop: 20, width: '90%', alignSelf: 'center' }}>
//             <FlatList
//               data={form}
//               renderItem={renderItem}
//               keyExtractor={(item) => item.key}
//               scrollEnabled={false}
//             />
//           </View>
//           <TouchableOpacity
//             style={{
//               flexDirection: 'row',
//               alignItems: 'center',
//               marginTop: 20,
//               marginLeft: '5%',
//             }}
//             onPress={() => setAgree(!agree)}
//           >
//             <View
//               style={{
//                 width: 20,
//                 height: 20,
//                 borderRadius: 4,
//                 borderWidth: 1,
//                 borderColor: '#ccc',
//                 backgroundColor: agree ? colors.primary : colors.white,
//                 marginRight: 10,
//                 justifyContent: 'center',
//                 alignItems: 'center',
//               }}
//             >
//               {agree && (
//                 <Image
//                   source={images.right}
//                   style={{ width: 15, height: 11, tintColor: 'white' }}
//                 />
//               )}
//             </View>
//             <Text style={{ fontSize: 16, color: colors.textDarkGray }}>
//               I agree with terms & conditions
//             </Text>
//           </TouchableOpacity>
//           {errors.agree && (
//             <Text style={{ color: 'red', marginLeft: '5%', marginTop: 5 }}>{errors.agree}</Text>
//           )}
//           <TouchableOpacity
//             style={{
//               backgroundColor: colors.primary,
//               paddingVertical: 15,
//               borderRadius: 30,
//               marginTop: 30,
//               marginHorizontal: 20,
//               alignItems: 'center',
//             }}
//             onPress={handleSignup}
//           >
//             <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Sign Up</Text>
//           </TouchableOpacity>
//           <CountryPicker
//             show={showCountryPicker}
//             pickerButtonOnPress={(item) => {
//               setFormData({
//                 ...formData,
//                 CountryCode: item.dial_code,
//                 CountryName: item.name.en,
//               });
//               setShowCountryPicker(false);
//             }}
//             onBackdropPress={() => setShowCountryPicker(false)}
//           />
//         </ScrollView>
//       </View>
//     </KeyboardAvoidingView>
//   );
// };

// export default Signup;


import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CountryPicker from 'react-native-country-picker-modal'
import images from '../../constant/Image/images';
import colors from '../../constant/colors';
import { useTranslation } from 'react-i18next';

const Signup = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    Phonenumber: '',
    CountryCode: '+91',
    CountryName: 'India',
    Password: '',
    ConfirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState({
    Password: false,
    ConfirmPassword: false,
  });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [countryCode, setCountryCode] = useState('FR');
  const [country, setCountry] = useState(null);
  const [withCountryNameButton, setWithCountryNameButton] = useState(false);
  const [withFlag, setWithFlag] = useState(true);
  const [withEmoji, setWithEmoji] = useState(true);
  const [withFilter, setWithFilter] = useState(true);
  const [withAlphaFilter, setWithAlphaFilter] = useState(false);
  const [withCallingCode, setWithCallingCode] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const form = [
    { key: 'fullName', label: 'form.fullName', placeholder: 'form.enter_name' },
    { key: 'email', label: 'form.email', placeholder: 'form.enter_email' },
    { key: 'Phonenumber', label: 'form.phone_number', placeholder: 'form.enter_phone', isPhone: true },
    { key: 'Country', label: 'form.country', placeholder: 'form.select_country' },
    { key: 'Password', label: 'form.password', placeholder: 'form.enter_password', isPassword: true },
    { key: 'ConfirmPassword', label: 'form.confirm_password', placeholder: 'form.enter_confirm_password', isPassword: true }
  ];

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!formData.Phonenumber.trim()) {
      newErrors.Phonenumber = 'Phone number is required';
    } else if (formData.Phonenumber.length < 8) {
      newErrors.Phonenumber = 'Phone number must be at least 8 digits';
    }
    if (!formData.Password) {
      newErrors.Password = 'Password is required';
    } else if (formData.Password.length < 6) {
      newErrors.Password = 'Password must be at least 6 characters';
    }
    if (!formData.ConfirmPassword) {
      newErrors.ConfirmPassword = 'Confirm Password is required';
    } else if (formData.Password !== formData.ConfirmPassword) {
      newErrors.ConfirmPassword = 'Passwords do not match';
    }
    if (!agree) {
      newErrors.agree = 'You must agree to terms & conditions';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = () => {
    if (validate()) {
      navigation.navigate('TopCities');
    } else {
      Alert.alert('Please check the form');
    }
  };

  const onSelect = (country) => {
    setCountryCode(country.cca2);
    setCountry(country);
    setFormData({
      ...formData,
      CountryCode: `+${country.callingCode[0]}`,
      CountryName: country.name,
    });
    setShowCountryPicker(false);
  };

  const renderItem = ({ item }) => (
    <View style={{ marginBottom: 15 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textDarkGray, marginBottom: 5 }}>
          {t(item.label)}
        </Text>
        
      </View>

      {item.isPhone ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor:
              focusedField === item.key
                ? colors.black
                : errors[item.key]
                ? 'red'
                : colors.handleGray,
            borderRadius: 8,
            backgroundColor: colors.white,
          }}
        >
          <TouchableOpacity
            onPress={() => setShowCountryPicker(true)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 16,
              borderRightWidth: 1,
              borderRightColor: '#ccc',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, color: colors.black }}>{formData.CountryCode}</Text>
          </TouchableOpacity>
          <TextInput
            style={{
              fontSize: 16,
              color: colors.black,
              paddingHorizontal: 10,
              paddingVertical: 16,
              flex: 1,
            }}
            keyboardType="phone-pad"
            placeholder={t(item.placeholder)}
            placeholderTextColor="#999"
            value={formData.Phonenumber}
            onChangeText={(text) => setFormData({ ...formData, Phonenumber: text })}
            onFocus={() => setFocusedField(item.key)}
            onBlur={() => setFocusedField(null)}
          />
        </View>
      ) : item.key === 'Country' ? (
        <TouchableOpacity
          onPress={() => setShowCountryPicker(true)}
          style={{
            borderWidth: 1,
            borderColor:
              focusedField === item.key
                ? colors.black
                : errors[item.key]
                ? 'red'
                : colors.handleGray,
            borderRadius: 8,
            backgroundColor: colors.white,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
            paddingVertical: 16,
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ fontSize: 16, color: colors.black }}>{formData.CountryName}</Text>
          <Image
            source={require('../../assets/images/arrows.png')}
            style={{ width: 16, height: 16, tintColor: images.tintColo }}
          />
        </TouchableOpacity>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor:
              focusedField === item.key
                ? colors.black
                : errors[item.key]
                ? 'red'
                : '#ccc',
            borderRadius: 8,
            backgroundColor: colors.white,
          }}
        >
          <TextInput
            style={{
              fontSize: 16,
              color: '#000',
              paddingHorizontal: 10,
              paddingVertical: 16,
              flex: 1,
            }}
            placeholder={t(item.placeholder)}
            placeholderTextColor="#999"
            secureTextEntry={item.isPassword && !showPassword[item.key]}
            value={formData[item.key]}
            onChangeText={(text) => setFormData({ ...formData, [item.key]: text })}
            onFocus={() => setFocusedField(item.key)}
            onBlur={() => setFocusedField(null)}
          />
          {item.isPassword && (
            <TouchableOpacity
              onPress={() =>
                setShowPassword({ ...showPassword, [item.key]: !showPassword[item.key] })
              }
            >
              <Image
                source={showPassword[item.key] ? images.show : images.hide}
                style={{ width: 23, height: 15, marginRight: 10 }}
              />
            </TouchableOpacity>
          )}
        </View>
        
      )}
      {errors[item.key] && (
          <Text style={{ color: 'red', fontSize: 13,  textAlign: 'right' }}>
            {errors[item.key]}
          </Text>
        )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
          <View style={{ padding: 15 }}>
            <Text style={{ fontSize: 30, fontWeight: '600', marginBottom: 3 }}>{t('create_account')}</Text>
            <Text style={{ fontSize: 16, color: colors.colo, fontWeight: '600' }}>{t('get_started')}</Text>
          </View>

          <View style={{ marginTop: 20, width: '90%', alignSelf: 'center' }}>
            <FlatList
              data={form}
              renderItem={renderItem}
              keyExtractor={(item) => item.key}
              scrollEnabled={false}
            />
          </View>

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 20,
              marginLeft: '5%',
            }}
            onPress={() => setAgree(!agree)}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: '#ccc',
                backgroundColor: agree ? colors.primary : colors.white,
                marginRight: 10,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {agree && <Image source={images.right} style={{ width: 15, height: 11, tintColor: 'white' }} />}
            </View>
            <Text style={{ fontSize: 16, color: colors.textDarkGray }}>I agree with terms & conditions</Text>
          </TouchableOpacity>
          {/* {errors.agree && <Text style={{ color: 'red', marginLeft: '5%', marginTop: 5 }}>{errors.agree}</Text>} */}

          <TouchableOpacity
            style={{
              backgroundColor: colors.primary,
              paddingVertical: 15,
              borderRadius: 30,
              marginTop: 30,
              marginHorizontal: 20,
              alignItems: 'center',
            }}
            onPress={handleSignup}
          >
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>Sign Up</Text>
          </TouchableOpacity>
           <CountryPicker
            visible={showCountryPicker}
            withFilter
            withFlag
            withCallingCode
            withEmoji
            withAlphaFilter={false}
            withCloseButton
            onClose={() => setShowCountryPicker(false)}
            onSelect={onSelect}
            countryCode={countryCode}
        
          />
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    // marginTop: 60,
    paddingHorizontal: 20,
    // position:'absolute'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  countrycontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    width: '80%',
    height: 60,
    backgroundColor: '#000',
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
  },
});
