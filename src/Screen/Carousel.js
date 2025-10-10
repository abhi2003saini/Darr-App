import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import WithCarousel from '../Screen/WithCarousel';
import Card from '../Screen/Card';
import colors from '../constant/colors';
import images from '../constant/Image/images';
import fonts from '../constant/fonts/fonts';
import { useTranslation } from 'react-i18next';
import CustomText from '../Component/Hoc/CustomText';

const { width } = Dimensions.get('window');
const CARD_HORIZONTAL_MARGIN = 15;
const CARD_WIDTH = width - CARD_HORIZONTAL_MARGIN * 2;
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

const CarouselBase = ({
  data,
  activeIndexes,
  likedStates,
  toggleHeart,
  handleScrollEnd,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <View style={{ marginTop: 29 }}>
        <View style={{ top: 6, }}>
          <Text style={{ fontSize: 20, fontWeight: '600', left: 20 }}>
            {t('carousel.heading')}
          </Text>
          <View style={{ flexDirection: 'row', left: 20, top: 1 }}>
            <CustomText fontSize={16} fontFamily={fonts.regular}>
              {t('carousel.subheading')}
            </CustomText>
            <TouchableOpacity>
              <CustomText
                left={20}
                color={colors.primary}
                fontFamily={fonts.medium}
              >
                {t('carousel.viewAll')}
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {data.map((card, cardIndex) => (
        <Card
          key={card.id}
          card={card}
          cardIndex={cardIndex}
          activeIndexes={activeIndexes}
          likedStates={likedStates}
          toggleHeart={toggleHeart}
          handleScrollEnd={handleScrollEnd}
          CARD_WIDTH={CARD_WIDTH}
        />
      ))}
    </>
  );
};

const CarouselWithData = WithCarousel(CarouselBase, CARD_WIDTH);

export default function CarouselScreen() {
  return <CarouselWithData data={cards} />;
}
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
});
