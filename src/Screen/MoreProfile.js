import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 
import { useNavigation } from '@react-navigation/native';

const SettingsItem = ({ imageSource, label }) => (
  <TouchableOpacity style={styles.listItem}>
    <View style={styles.iconTextContainer}>
      <Image source={imageSource} style={styles.itemIcon} />
      <Text style={styles.label}>{label}</Text>
    </View>
    <MaterialCommunityIcons name="chevron-right" size={24} color="#a9a9a9" />
  </TouchableOpacity>
);

const MoreProfile = () => {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.wavyBackground} />
        <TouchableOpacity
          style={styles.profilePictureContainer}
          onPress={() => navigation.navigate('ProfilePage')}
        >
          <Image
            source={require('../assets/images/people.png')}
            style={styles.profilePicture}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>

        <SettingsItem
          imageSource={require('../assets/images/Profile.png')}
          label="Profile"
        />
        <SettingsItem
          imageSource={require('../assets/images/Wallet.png')}
          label="Wallet log"
        />
        <SettingsItem
          imageSource={require('../assets/images/likehand.png')}
          label="Rate us"
        />
        <SettingsItem
          imageSource={require('../assets/images/Notifications.png')}
          label="Notifications"
        />
        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')}
          label="Payment methods"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>

        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')} 
          label="Contact us"
        />
        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')} 
          label="Invite friends"
        />
        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')} 
          label="FAQ"
        />
        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')} 
          label="Change language"
        />
        <SettingsItem
          imageSource={require('../assets/images/PaymentMethod.png')} 
          label="About us"
        />
      </View>
      <View style={styles.footerSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // --- Header Styling ---
  headerContainer: {
    paddingBottom: 20,
  },
  wavyBackground: {
    height: 180,
    backgroundColor: '#ff4500', // Deep orange color
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 40,
  },
  profilePictureContainer: {
    position: 'absolute',
    top: 30,
    left: 20,
  },
  profilePicture: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#fff',
  },
  // --- Section Styling (Settings & Support) ---
  section: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  // --- List Item Styling ---
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0,
  },
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    width: 24, // Adjust size as needed for your icons
    height: 24, // Adjust size as needed for your icons
    resizeMode: 'contain', // Ensures the image fits within the bounds without stretching
  },
  label: {
    marginLeft: 15,
    fontSize: 16,
    color: '#000',
  },
  footerSpacing: {
    height: 40,
  },
});

export default MoreProfile;
