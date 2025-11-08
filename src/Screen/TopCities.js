import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Animated,
  Easing,
  Alert,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import React, { useRef, useEffect, useState } from 'react';
import Carousel from '../Screen/Carousel';
const { width } = Dimensions.get('window');
import images from '../constant/Image/images';
import colors from '../constant/colors.js';
import fonts from '../constant/fonts/fonts.js';
import SearchModal from '../Component/SearchModal.js';
import { data, seconddata, card } from '../constant/Arr.js';
import { useTranslation } from 'react-i18next';
import CustomText from '../Component/Hoc/CustomText.js';
import CategoryIcons from '../Component/CategoryIcons.js';

const TopCities = ({ onClose, dataList = data, cityList = seconddata }) => {
  const flatListRef = useRef(null);
  const navigation = useNavigation();
  const { t } = useTranslation();

  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);


  const handleApplyFilters = () => {
    Alert.alert('Filters applied in TopCities!');
  };


  const cards = [
    {
      id: '1',
      title: 'King Abdullah Economic City',
      subtitle: 'Durrat Al Arous - Fun Beach Chalet',
      images: [images.new, images.house3, images.house2],
      badges: [
        { icon: images.ship, text: '2' },
        { icon: images.hr, text: '1280' },
        { icon: images.bed, text: '6' },
      ],
      discount: '50% Discount',
      rating: '4.8 (5.0)',
      footer: { oldPrice: '3000', newPrice: '2500 SAR/Night' },
    },
    {
      id: '2',
      title: 'Luxury Villa',
      subtitle: 'Beachfront Paradise',
      images: [images.new, images.house3, images.new],
      badges: [
        { icon: images.ship, text: '1' },
        { icon: images.hr, text: '980' },
        { icon: images.bed, text: '4' },
      ],
      discount: '30% Discount',
      rating: '4.5 (5.0)',
      footer: { oldPrice: '2000 ', newPrice: '2300 SAR/Night' },
    },
    {
      id: '3',
      title: 'Radha Villa',
      subtitle: 'Ashok Paradise',
      images: [images.new, images.house3, images.new],
      badges: [
        { icon: images.ship, text: '2' },
        { icon: images.hr, text: '180' },
        { icon: images.bed, text: '5' },
      ],
      discount: '30% Discount',
      rating: '4.9 (5.0)',
      footer: { oldPrice: '2800 ', newPrice: '3000 SAR/Night' },
    },
  ];
  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });
  const renderItem = ({ item }) => (
    <View
      style={{
        width: width - 48,
        height: 200,
        marginRight: 10,
        borderRadius: 20,
        overflow: 'hidden',
      }}
    >
      <Image
        source={item.imagePath}
        style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
      />
      <View
        style={{
          position: 'absolute',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            paddingHorizontal: 20,
            marginTop: 25,
          }}
        >
          <View style={{ width: 149, height: 54 }}>
            <CustomText
              color={colors.white}
              lineHeight={27}
              fontSize={21}
              bottom={1}
              fontFamily={fonts.medium}
            >
              {t('title')}
            </CustomText>
          </View>
          <View style={{ bottom: 8, width: 191 }}>
            <CustomText
              color={colors.white}
              fontSize={41}
              fontFamily={fonts.bold}
            >
              {t('bigText')}
            </CustomText>
          </View>
          <View style={{ width: 210 }}>
            <CustomText
              color={colors.white}
              fontSize={11}
              bottom={5}
              fontFamily={fonts.light}
            >
              {t('para')}
            </CustomText>
          </View>
        </View>
        <View style={{ flex: 1 }} />
      </View>
    </View>
  );
  const renderTopCities = ({ item }) => (
    <View
      style={{
        width: 200,
        height: 227,
        marginRight: 15,
        borderRadius: 14,
        overflow: 'hidden',
        top: 8,
      }}
    >
      <Image
        source={item.imagePath}
        style={{
          width: '100%',
          height: 215,
          borderRadius: 14,
        }}
        resizeMode="cover"
      />
      <View style={{ position: 'absolute', bottom: 28, left: 14 }}>
        <CustomText
          color={colors.white}
          fontSize={20}
          fontFamily={fonts.semiBold}
        >
          {t('riyadh.title')}
        </CustomText>
        <CustomText
          color={colors.white}
          fontSize={16}
          fontWeight={400}
          fontFamily={fonts.medium}
        >
          {t('riyadh.subtitle')}
        </CustomText>
      </View>
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{ flex: 1, backgroundColor: colors.white }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 100 }}
          stickyHeaderIndices={[1]}
        >
          <FlatList
            ref={flatListRef}
            data={dataList}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: 20, marginTop: 20 }}
            pagingEnabled={false}
            snapToInterval={width - 48 + 10}
          />
          <SearchModal placeholder="Where to?" onApply={handleApplyFilters} />
          <View
            style={{
              flexDirection: 'row',
              marginTop:20,
            }}
          >
         <CategoryIcons/>
          </View>
          <View style={{ marginTop:25, left: 20 }}>
            <CustomText
              color={colors.black}
              fontSize={19}
              fontFamily={fonts.semiBold}
              top={3}
            >
              {t('topCities')}
            </CustomText>
            <View style={{ flexDirection: 'row' }}>
              <Text
                style={{
                  fontWeight: '400',
                  fontSize: 15,
                  fontFamily: 'Poppins-Regular',
                }}
              >
                {t('homesCount')}
              </Text>
              <TouchableOpacity>
                <CustomText
                  color={colors.primary}
                  left={21}
                  fontWeight="600"
                  fontSize={14}
                  fontFamily={fonts.semiBold}
                >
                  {t('viewAll')}
                </CustomText>
              </TouchableOpacity>
            </View>
          </View>
          <FlatList
            data={cityList}
            keyExtractor={item => item.id.toString()}
            renderItem={renderTopCities}
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={{ paddingHorizontal: 10 }}
            style={{ marginTop: 13 }}
          />
          <Carousel data={cards} />
          <TouchableOpacity
            style={{
              width: 350,
              height: 60,
              borderWidth: 1,
              borderRadius: 80,
              marginHorizontal: 15,
              borderColor: colors.primary,
              marginTop: 40,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => navigation.navigate('MapScreen')}
          >
            <CustomText
              fontSize={18}
              color={colors.primary}
              fontFamily={fonts.medium}
            >
              {t('viewAll')}
            </CustomText>
          </TouchableOpacity>
          <View
            style={{
              width: 365,
              height: 190,
              backgroundColor: colors.primary,
              borderRadius: 30,
              marginHorizontal: 10,
              marginTop: 30,
              marginVertical: 14,
            }}
          >
            <CustomText
              color={colors.white}
              fontSize={24}
              fontFamily={fonts.bold}
              left={20}
              top={30}
            >
              {t('becomeHost')}
            </CustomText>
            <View style={{ width: 165, height: 55 }}>
            
              <CustomText
                  top= {30}
                  left= {20}
                  fontSize= {15}
                  fontFamily= {fonts.regular}
                  color= {colors.white}
             
              >
                {t("earn")}
              </CustomText>
            </View>
            <View
              style={{
                width: 133,
                height: 45,
                top: 40,
                borderRadius: 80,
                backgroundColor: colors.white,
                left: 20,
                marginHorizontal: -1,
              }}
            >
              <CustomText
                color={colors.primary}
                textAlign={'center'}
                top={12}
                fontFamily={fonts.semiBold}
                fontSize={16}
              >
                {t('learnMore')}
              </CustomText>
              <View style={{ position: 'absolute', left: 185, bottom: 10 }}>
                <Animated.Image
                  source={images.linerotate}
                  style={{
                    width: 140,
                    height: 142,
                    transform: [{ rotate: spin }],
                  }}
                />
              </View>
              <View style={{ position: 'absolute' }}>
                <Image
                  source={images['11']}
                  style={{ width: 36, height: 35, bottom: 110, left: 270 }}
                />
              </View>
              <View>
                <Image
                  source={images['12']}
                  style={{ width: 36, height: 35, bottom: 75, left: 300 }}
                />
              </View>
              <View>
                <Image
                  source={images['13']}
                  style={{ width: 35, height: 35, bottom: 53, left: 260 }}
                />
              </View>
              <View>
                <Image
                  source={images['14']}
                  style={{ width: 35, height: 35, bottom: 110, left: 180 }}
                />
              </View>
              <View>
                <Image
                  source={images['15']}
                  style={{ width: 29, height: 29, bottom: 220, left: 180 }}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default TopCities;

const styles = StyleSheet.create({
  textinput: {
    width: 350,
    height: 65,
    marginHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 80,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
    marginTop: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: '90%',
  },

  header: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', color: colors.black, left: 10 },
  subTitle: {
    fontSize: 14,
    color: '#555',
    marginVertical: 5,
    left: 20,
    flexDirection: 'column',
  },
  divider: {
    height: 1,
    backgroundColor: colors.dividerGray,
    marginVertical: 10,
  },
  tabRow: {
    flexDirection: 'row',
    marginVertical: 10,
    backgroundColor: colors.backgroundLight,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 20,
  },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 15, marginRight: 10 },
  activeTabBtn: { backgroundColor: colors.primary, borderRadius: 20 },
  tabText: { fontSize: 14, color: colors.textDarkGray, fontWeight: '600' },
  activeTabText: { color: colors.white, fontWeight: '600' },

  timeRow: { flexDirection: 'row', marginBottom: 15 },
  timeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.lightGray,
    marginRight: 1,
  },
  activeTimeBtn: { backgroundColor: colors.primary },
  timeText: { fontSize: 12, color: colors.colr },
  activeTimeText: { color: colors.white, fontWeight: '600' },

  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    backgroundColor: colors.backgroundLight,
    height: 54,
    borderRadius: 5,
  },
  dayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: colors.textMediumGray,
    top: 20,
    fontWeight: '500',
  },

  calendarTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
    textAlign: 'center',
  },

  calendar: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
    padding: 10,
  },
  selectedDayCell: { backgroundColor: colors.primary, borderRadius: 8 },
  dayNumber: { fontSize: 14, color: colors.black },
  selectedDayText: { color: colors.white, fontWeight: '600' },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  resetBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { color: colors.primary, fontSize: 16, fontWeight: '600' },
  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: { color: colors.white, fontSize: 16, fontWeight: '600' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 20,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.black,
    left: 15,
  },
  subTitle: {
    fontSize: 14,
    color: colors.textGray,
    marginVertical: 5,
    left: 30,
  },
  divider: {
    height: 1,
    backgroundColor: colors.dividerGray,
    marginVertical: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  icon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
    borderWidth: 0,
  },
  optionText: {
    fontSize: 16,
    color: colors.optionTextColor,
    flex: 1,
    left: 20,
  },
  checkMark: {
    marginRight: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  resetBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  allImageStyle: {
    width: 57,
    height: 57,
    tintColor: colors.primary,
  },
});
