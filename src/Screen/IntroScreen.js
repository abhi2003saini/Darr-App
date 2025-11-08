import {
  View,
  FlatList,
  Image,
  Dimensions,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import colors from '../constant/colors';
import { intro } from '../constant/Arr';
import fonts from '../constant/fonts/fonts';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { width } = Dimensions.get('window');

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
      console.log('Intro completed');
      navigation.replace('ChooseLanguage');
    } catch (error) {
      console.log('Error saving intro flag:', error);
    }
  };

  const handleSkip = async () => {
    try {
      await AsyncStorage.setItem('hasSeenIntro', 'true');
      console.log('Intro skipped');
      navigation.replace('ChooseLanguage');
    } catch (error) {
      console.log('Error skipping intro:', error);
    }
  };

  return (
    <>
      <StatusBar hidden={true} />
      <View style={{ flex: 1, backgroundColor: colors.white }}>
        {/* Skip Button (Top Right Corner) */}
        <TouchableOpacity
          onPress={handleSkip}
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            zIndex: 10,
            paddingHorizontal: 15,
            paddingVertical: 8,
            borderRadius: 20,
          }}
        >
          <Text
            style={{
              color: colors.black,
              fontFamily: fonts.medium,
              fontSize: 18,
            }}
          >
            Skip
          </Text>
        </TouchableOpacity>

        <FlatList
          data={intro}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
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
                bottom: 5,
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontFamily: fonts.medium,
                  fontSize: 16,
                  textAlign: 'center',
                }}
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
                width: 110,
                height: 42,
                bottom: 8,
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontFamily: fonts.medium,
                  fontSize: 18,
                  textAlign: 'center',
                }}
              >
                Next
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  LinearGradient: {
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
    borderRadius: 5,
  },
});
