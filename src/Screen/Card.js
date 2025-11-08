import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import images from '../constant/Image/images';
import { useTranslation } from 'react-i18next';
import CustomText from "../Component/Hoc/CustomText.js";
import fonts from '../constant/fonts/fonts.js';
import colors from '../constant/colors';

const { width } = Dimensions.get('window');

const Card = ({
  card,
  cardIndex,
  activeIndexes,
  handleScrollEnd,  // Now destructured from props (passed by HOC)
  CARD_WIDTH,
  liked,
}) => {
  const navigation = useNavigation();
  const [heartStates, setHeartStates] = useState(
    Array(card.images.length).fill(false)
  );

  const toggleHeartForImage = (imgIndex) => {
    const newStates = [...heartStates];
    newStates[imgIndex] = !newStates[imgIndex];
    setHeartStates(newStates);
  };

  const { t } = useTranslation();

  const renderCarouselItem = ({ item, index }) => (
    <View>
      <Image source={item} style={styles.image} resizeMode="cover" />
      <View style={styles.heartWrapper}>
        <TouchableOpacity onPress={() => toggleHeartForImage(index)}>
          <Image
            source={heartStates[index] ? images.redlove : images.heart}
            style={styles.heartIcon}
            resizeMode="cover"
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Removed the local handleScrollEnd function (it was mutating props incorrectly)

  return (
    <View style={styles.card}>
      <View style={styles.carouselContainer}>
        <FlatList
          data={card.images}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderCarouselItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => handleScrollEnd(e, cardIndex)}  // Now uses the prop from HOC
          decelerationRate="normal"
        />
        <View
          style={{
            width: 99,
            height: 25,
            borderRadius: 40,
            backgroundColor: 'rgba(213, 55, 55, 1)',
            position: 'absolute',
            marginTop: 10,
            marginLeft: 10,
          }}
        >
          <CustomText fontWeight={500} textAlign={"center"} fontSize={13} top={4} color={colors.white}>
            {t("cards.1.discount")}
          </CustomText>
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
              style={{ width: 12, height: 12, right: 2, top: 1 }}
            />
            <CustomText
              style={{
                fontSize: 13,
                fontFamily: 'Poppins-Medium',
              }}
            >
              {t("cards.1.rating")}
            </CustomText>
          </View>
        </View>
      </View>

      <View style={{ left: 20, top: 15 }}>
        <CustomText fontSize={18} fontFamily={fonts.semiBold}>
          {t("cards.1.title")}
        </CustomText>
        <CustomText fontSize={16} bottom={2} fontFamily={fonts.regular}>
          {t("cards.1.subtitle")}
        </CustomText>
      </View>

      <FlatList
        data={card.badges}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        pagingEnabled
        contentContainerStyle={{ marginTop: 25, paddingLeft: 20 }}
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
        <CustomText
          fontSize={18}
          fontFamily={fonts.regular}
          color={colors.optionTextColor}
          fontWeight={700}
          style={{ textDecorationLine: 'line-through' }}
        >
          {t("cards.1.footer.oldPrice")}
        </CustomText>
        <CustomText
          fontSize={18}
          fontFamily={fonts.medium}
          color={colors.optionTextColor}
          style={{ top: 2, left: 5 }}
        >
          {t("cards.1.footer.newPrice")}
          <CustomText
            fontSize={18}
            fontFamily={fonts.medium}
            color={colors.cl}
          >
            /Night
          </CustomText>
        </CustomText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderRadius: 16,
    paddingBottom: 16,
    top: 13,
    elevation: 4,
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    marginHorizontal: 15,
    marginVertical: 10,
  },
  carouselContainer: {
    width: width - 30,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: width - 30,
    height: 200,
    borderRadius: 16,
  },
  heartWrapper: {
    position: 'absolute',
    right: 10,
    top: 5,
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartIcon: {
    width: 24,
    height: 20,
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 13,
    flexDirection: 'row',
    left: 22,
  },
  dot: {
    width: 10,
    height: 5,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 2,
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
    width: 23,
    height: 5,
  },
  ratingWrapper: {
    position: 'absolute',
    bottom: 10,
    right: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    elevation: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
});
export default Card;
