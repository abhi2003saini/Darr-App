import {
  View,
  FlatList,
  Image,
  Dimensions,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import React, { useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import colors from '../constant/colors';
import { intro } from '../constant/Arr';
import fonts from '../constant/fonts/fonts';
import { useNavigation } from '@react-navigation/native';
const { width, height } = Dimensions.get('window');
const IntroScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);
  const navigation = useNavigation();
  const renderItem = ({ item }) => {
    return (
      <View style={{ width }}>
        <Image
          source={item.imagePath}
          style={{ width: '100%', height: 932 }}
          resizeMode="cover"
        />
        {item.id === 1 && (
          <Text
            style={{
              position: 'absolute',
              bottom: 120,
              width: '90%',
              textAlign: 'left',
              fontSize: 30,
              color: colors.white,
              alignSelf: 'center',
              fontFamily: fonts.regular,
              lineHeight: 38,
            }}
          >
            We help you find unique{'\n'}
            <Text style={{ color: colors.primary, fontFamily: fonts.medium }}>
              accommodation &{'\n'}experience
            </Text>
          </Text>
        )}
        {item.id === 2 && (
          <Text
            style={{
              position: 'absolute',
              bottom: 120,
              width: '90%',
              textAlign: 'left',
              fontSize: 28,
              color: colors.white,
              alignSelf: 'center',
              fontFamily: fonts.regular,
              lineHeight: 38,
            }}
          >
            Building cherished{'\n'}
            <Text style={{ color: colors.primary, fontFamily: fonts.medium }}>
              connection & stories{'\n'}
            </Text>
            between our host & guests.
          </Text>
        )}
        {item.id === 3 && (
          <Text
            style={{
              position: 'absolute',
              bottom: 120,
              width: '90%',
              textAlign: 'left',
              fontSize: 28,
              color: colors.primary,
              alignSelf: 'center',
              fontFamily: fonts.regular,
              lineHeight: 38,
            }}
          >
            Live there.{'\n'}
            <Text style={{ color: colors.white, fontFamily: fonts.medium }}>
              Even if it's justfor a {'\n'} night.
            </Text>
          </Text>
        )}
      </View>
    );
  };

  const handleScroll = event => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < intro.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    }
  };

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem('hasSeenIntro', 'true'); 
      navigation.replace('ChooseLanguage'); 
      console.log('Intro completed, navigating to ChooseLanguage');
    } catch (error) {
      console.error('Error setting intro flag:', error);
      navigation.replace('ChooseLanguage'); 
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <StatusBar
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />{' '}
      <FlatList
        data={intro}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        ref={flatListRef}
      />
      <View
        style={{
          position: 'absolute',
          bottom: 30,
          width: '100%',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 20,
        }}
      >
        <View style={{ flexDirection: 'row' }}>
          {intro.map((_, index) => (
            <View
              key={index}
              style={{
                height: 3.9,
                width: 25,
                borderRadius: 4,
                marginHorizontal: 4,
                backgroundColor:
                  currentIndex === index ? colors.primary : '#ccc',
              }}
            />
          ))}
        </View>

        {currentIndex === intro.length - 1 ? (
          <TouchableOpacity
            onPress={handleGetStarted}
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 20,
            }}
          >
            <Text
              style={{ color: 'white', fontFamily: fonts.medium, fontSize: 16 }}
            >
              Get Started
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={handleNext}
            style={{
              backgroundColor: colors.primary,
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 20,
            }}
          >
            <Text
              style={{ color: 'white', fontFamily: fonts.medium, fontSize: 16 }}
            >
              Next
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default IntroScreen;


