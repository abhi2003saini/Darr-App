import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../constant/colors';

const Saved = () => {
  const navigation = useNavigation();
const handleLogout = async () => {
  try {
    await AsyncStorage.removeItem('isLoggedIn');

    // Reset to the Auth stack (Auth's initial screen is Login)
    navigation.reset({
      index: 0,
      routes: [{ name: 'Auth' }],
    });

    console.log('Logout successful');
  } catch (error) {
    console.error('Error during logout:', error);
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

    </View>
  );
};

export default Saved;

