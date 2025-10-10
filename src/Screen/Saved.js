import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import Footer from './Footer';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../constant/colors';

const Saved = () => {
  const navigation = useNavigation();



const handleLogout = async () => {
  try {
    await AsyncStorage.removeItem('isLoggedIn');
    await AsyncStorage.removeItem('otpPending');
    await AsyncStorage.removeItem('pendingPhone');
    await AsyncStorage.removeItem('otpDigits');
    await AsyncStorage.removeItem('otpTimerEnd');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });

    console.log('Logout successful');
  } catch (error) {
    console.error('Logout error:', error);
  }
};


    
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 ,backgroundColor:"#fff"}}>
      <TouchableOpacity
        onPress={handleLogout}
        style={{ width: 80, padding: 10, backgroundColor: colors.primary }}
      >
        <Text style={{ color: 'white', fontSize: 16, textAlign: 'center' }}>Logout</Text>
      </TouchableOpacity>

      <Footer />
    </View>
  );
};

export default Saved;
