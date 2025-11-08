import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import colors from '../constant/colors';
import fonts from '../constant/fonts/fonts';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const IMAGE_PLACEHOLDERS = {
  profilePhoto: require('../assets/images/people.png'),
  editPencil: require('../assets/images/edit.png'),
  backArrow: require('../assets/images/Back.png'),
};

const ProfileScreen = () => {
  const [profileData, setProfileData] = useState({
    name: 'Mohammed Nasser',
    email: 'mohammednasser@gmail.com',
    mobile: '1234567890',
    identification: '3265987412',
    dateOfBirth: '1986-12-05',
  });

  const [profileImage, setProfileImage] = useState(IMAGE_PLACEHOLDERS.profilePhoto);

  const openImagePicker = async () => {
    const options = {
      mediaType: 'photo',
      maxWidth: 300,
      maxHeight: 300,
      quality: 1,
      includeBase64: false, 
    };

    try {
      const result = await launchImageLibrary(options);
      if (result.didCancel) {
        console.log('User cancelled image picker');
      } else if (result.errorCode) {
        console.log('ImagePicker Error: ', result.errorMessage);
        Alert.alert('Error', result.errorMessage || 'Failed to pick image');
      } else if (result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        setProfileImage({ uri });
      }
    } catch (error) {
      console.log('ImagePicker Error: ', error);
      Alert.alert('Error', 'An unexpected error occurred while picking the image');
    }
  };
  const navigation = useNavigation();

  const handleSaveChanges = () => {
    console.log('Updated Profile:', profileData);
  };

  const handleChange = (key, value) => {
    setProfileData({ ...profileData, [key]: value });
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1, backgroundColor: '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={()=>navigation.goBack()}>
            <Image
              source={IMAGE_PLACEHOLDERS.backArrow}
              style={styles.backArrowImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.headerButton} />
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 80, marginHorizontal: 20 }} showsVerticalScrollIndicator={false}>
          <View style={styles.profileImageContainer}>
            <Image source={profileImage} style={styles.profileImage} />
            <TouchableOpacity style={styles.profileImageEdit} onPress={openImagePicker}>
              <Image
                source={IMAGE_PLACEHOLDERS.editPencil}
                style={styles.editPencilImageSmall}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.label}>Name</Text>
            <View style={styles.valueRow}>
              <TextInput
                style={styles.valueText}
                value={profileData.name}
                onChangeText={(text) => handleChange('name', text)}
                placeholder="Enter your name"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.valueRow}>
              <TextInput
                style={styles.valueText}
                value={profileData.email}
                onChangeText={(text) => handleChange('email', text)}
                placeholder="Enter your email"
                keyboardType="email-address"
                placeholderTextColor="#999"
              />
              <TouchableOpacity style={styles.editTextButton}>
                <Text style={styles.editText}>Edit</Text>
                <Image
                  source={IMAGE_PLACEHOLDERS.editPencil}
                  style={styles.editPencilImageSmall}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.label}>Mobile number</Text>
            <View style={styles.valueRow}>
              <TextInput
                style={styles.valueText}
                value={profileData.mobile}
                onChangeText={(text) => handleChange('mobile', text)}
                keyboardType="phone-pad"
                placeholder="Enter mobile number"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.label}>Identification no.</Text>
            <View style={styles.valueRow}>
              <TextInput
                style={styles.valueText}
                value={profileData.identification}
                onChangeText={(text) => handleChange('identification', text)}
                keyboardType="number-pad"
                placeholder="Enter ID number"
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.dateOfBirthContainer}>
            <Text style={styles.valueText}>{profileData.dateOfBirth}</Text>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSaveChanges}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  headerButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backArrowImage: {
    width: 24,
    height: 24,
  },
  profileImageContainer: {
    alignSelf: 'center',
    marginVertical: 30,
    width: 100,
    height: 100,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    backgroundColor: '#ccc',
  },
  profileImageEdit: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
  },
  editPencilImageSmall: {
    width: 16,
    height: 16,
    tintColor: '#E53935',
  },
  detailItem: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  valueText: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  editTextButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    fontSize: 14,
    color: '#E53935',
    marginRight: 5,
  },
  dateOfBirthContainer: {
    marginTop: 15,
    marginBottom: 40,
  },
  saveButton: {
    // backgroundColor: '#E53935',
    borderRadius: 40,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
    marginHorizontal: 0,
    borderWidth: 1,
    borderColor: colors.primary,
    height: 65,
    justifyContent: 'center',
  },
  saveButtonText: {
    color: colors.primary,
    fontSize: 18,
    fontFamily: fonts.semiBold,
  },
});

export default ProfileScreen;