import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Touchable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import images from '../constant/Image/images';
import colors from '../constant/colors';
import { useTranslation } from 'react-i18next';

const { width } = Dimensions.get('window');
const CARD_HORIZONTAL_MARGIN = 19;
const CARD_WIDTH = width - CARD_HORIZONTAL_MARGIN * 2;
const CarouselP = ({ cards = [] }) => {
  const [activeIndexes, setActiveIndexes] = useState(cards.map(() => 0));
  const [likedStates, setLikedStates] = useState(cards.map(() => false));

  const navigation = useNavigation();
  const {t} = useTranslation()

  const toggleHeart = (cardIndex) => {
    const newStates = [...likedStates];
    newStates[cardIndex] = !newStates[cardIndex];
    setLikedStates(newStates);
  };

  const renderCarouselItem = ({ item }) => (
    <Image source={item} style={styles.image} resizeMode="cover" />
  );

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
      {/* <View
        style={{
          width: 193,
          height: 40,
          backgroundColor: 'black',
          borderRadius: 20,
          flexDirection: 'row',
          overflow: 'hidden',
          marginTop: 13,
          alignSelf: 'center',
        }}
      >
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            borderRightWidth: 1,
            borderRightColor: 'rgba(255, 255, 255, 0.3)',
            gap: 5,
          }}
        >
          <Image
            source={require('../src/assets/images/map.png')}
            style={{ width: 16, height: 16,bottom:2 }}
          />
          <TouchableOpacity onPress={()=>navigation.navigate('MapScreen')}>
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600',fontFamily:'Poppins-SemiBold',left:2, }}>Map</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 5,
          }}
        >
          <Image
            source={require('../src/assets/images/Filter.png')}
            style={{ width: 16, height: 16, tintColor: 'white' }}
          />
          <TouchableOpacity >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600',fontFamily:'Poppins-SemiBold' }}>Filters</Text>
          </TouchableOpacity>
          
        </View>
      </View> */}

      {cards.map((card, cardIndex) => (
        <View style={styles.card} key={card.id}>
          <View style={styles.carouselContainer}>
            <FlatList
              data={card.images}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderCarouselItem}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => {
                const index = Math.round(e.nativeEvent.contentOffset.x / CARD_WIDTH);
                const newIndexes = [...activeIndexes];
                newIndexes[cardIndex] = index;
                setActiveIndexes(newIndexes);
              }}
              getItemLayout={(_, index) => ({
                length: CARD_WIDTH,
                offset: CARD_WIDTH * index,
                index,
              })}
            />

            <View
              style={{
                width: 99,
                height: 25,
                borderRadius: 40,
                backgroundColor: colors.primary,
                position: 'absolute',
                marginTop: 10,
                marginLeft: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: '500',
                  textAlign: 'center',
                  color: colors.white,
                  fontSize: 13,
                  top: 3,
                }}
              >
                {t("cards.1.discount")}
              </Text>
            </View>

            <View style={styles.heartWrapper}>
              <TouchableOpacity onPress={() => toggleHeart(cardIndex)}>
                <Image
                  source={
                    likedStates[cardIndex]
                      ? images.love
                      : images.heart
                  }
                  style={styles.heartIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.indicatorContainer}>
              {card.images.map((_, dotIndex) => (
                <View
                  key={dotIndex}
                  style={[
                    styles.dot,
                    activeIndexes[cardIndex] === dotIndex ? styles.activeDot : null,
                  ]}
                />
              ))}
            </View>
            <View style={styles.ratingWrapper}>
              <View style={{ flexDirection: 'row' }}>
                <Image
                  source={images.icons}
                  style={{ width: 12, height: 12, right: 5, top: 3 }}
                />
                <View>
                  <Text
                    style={{
                      fontSize: 13,
                      fontFamily: 'Poppins-Medium',
                      left: 2,
                      top: 2,
                    }}
                  >
                    {t("cards.1.rating")}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={{ left: 20, bottom: 8 }}>
            <Text style={{ fontWeight: '600', fontSize: 18, fontFamily: 'Poppins-SemiBold' }}>
                       {t('carousel.heading')}
            </Text>
            <Text style={{ fontSize: 16, bottom: 2, fontFamily: 'Poppins-Regular' }}>
                       {t('carousel.subheading')}
            </Text>
          </View>
          <FlatList
            data={card.badges}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            contentContainerStyle={{ paddingLeft: 20 }}
            renderItem={({ item }) => (
              <View style={styles.badge}>
                <Image source={item.icon} style={{ width: 21, height: 17 }} />
                <Text style={{ fontWeight: '600', marginLeft: 5 }}>{item.text}</Text>
              </View>
            )}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 12,
              paddingHorizontal: 15,
              marginLeft: 10,
            }}
          >
            <Image source={card.footer.icon} style={{ width: 40, height: 13, marginRight: 10 }} />

            <Text
              style={{
                fontSize: 18,
                fontFamily: 'Poppins-Regular',
                color: colors.optionTextColor,
                fontWeight: '700',
                top: 2,
              }}
            >
              {t("cards.1.footer.newPrice")}
              <Text
                style={{
                  color: colors.color,
                  fontWeight: '500',
                  fontFamily: 'Poppins-Medium',
                }}
              >
              {t("cards.1.footer.oldPrice")}
              </Text>
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default CarouselP;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    margin: CARD_HORIZONTAL_MARGIN,
    paddingBottom: 16,
    top: 30,
    elevation: 4,
    shadowColor: colors.shadowColor,
  },
  carouselContainer: {
    width: CARD_WIDTH,
    height: 230,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 16,
    bottom: 25,
  },
  image: {
    width: CARD_WIDTH,
    height: 230,
  },
  indicatorContainer: {
    position: 'absolute',
    left: 16,
    bottom: 17,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 5,
    borderRadius: 4,
    backgroundColor: colors.bg,
    marginHorizontal: 2,
  },
  activeDot: {
    width: 24,
    height: 6,
    borderRadius: 6,
    backgroundColor: colors.white,
    elevation: 2,
  },
  heartWrapper: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  heartIcon: {
    width: 20,
    height: 20,
  },
  ratingWrapper: {
    width: 80,
    height: 28,
    position: 'absolute',
    right: 10,
    backgroundColor: colors.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    top: 190,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cl,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
  },
});
