import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import fonts from '../constant/fonts/fonts';
import colors from '../constant/colors';
// import images from '../constant/Image/images';
import FacilitesPd from '../Component/FaclitiesPd';
import ReviewsPd from '../Component/ReviewsPd';
import RatingReview from '../Component/RatingReview';
import Policyonpolicy from '../Component/Policyonpolicy';
import { propertydata } from '../constant/Arr';
const { width } = Dimensions.get('window');

const images = [
  require('../assets/images/house2.png'),
  require('../assets/images/house3.png'),
];

const PropertyDetails = ({ route, navigation }) => {
  const { propertyData } = route.params || {};
  const [liked, setLiked] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onScroll = event => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slide);
  };

  const renderItem = ({ item }) => (
    <View
      style={{
        overflow: 'hidden',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
      }}
    >
      <Image source={item} style={styles.image} resizeMode="cover" />
    </View>
  );
  const PropertyCard = ({ title, subtitle, imageSource }) => (
    <View style={styles.propertyCard}>
      <Image source={imageSource} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <>
      <View style={{ backgroundColor: colors.white, height: 69 }}>
        <View
          style={{
            backgroundColor: colors.white,
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <TouchableOpacity style={styles.header} onPress={() => navigation.goBack()}>
            <Image
              source={require('../assets/images/Back.png')}
              style={{ width: 11, height: 20 }}
            />
          </TouchableOpacity>
          <View
            style={{
              right: 70,
              flexDirection: 'row',
              gap: 20,
              alignItems: 'center',
            }}
          >
            <Image
              source={require('../assets/images/upload.png')}
              style={{ width: 18, height: 20 }}
            />
            <View>
              <TouchableOpacity onPress={toggleLike}>
                <Image
                  source={
                    liked
                      ? require('../assets/images/redlove.png')
                      : require('../assets/images/heart.png')
                  }
                  style={{ width: 23, height: 20 }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100, backgroundColor: '#fff' }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.carouselContainer}>
          <FlatList
            data={images}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
          />
          <View style={styles.paginationBox}>
            <Text style={styles.paginationText}>
              {currentIndex + 1} / {images.length}
            </Text>
          </View>
        </View>

        <View style={{ left: 15 }}>
          <Text
            style={{ fontSize: 24, top: 15, fontFamily: 'Poppins-SemiBold' }}
          >
            King Abdullah Economic City
          </Text>
          <View style={{ paddingTop: 12 }}>
            <View>
              <Text style={{ top: 3 }}>Durrat Al Arous - Fun Beach Chalet</Text>
            </View>
            <View>
              <Text style={{ top: 5 }}>
                5 guests 2 bedrooms 4 beds 2 bathrooms
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            width: 132,
            height: 28,
            borderRadius: 40,
            backgroundColor: '#DBDBDB59',
            top: 15,
            left: 13,
          }}
        >
          <View style={{ flexDirection: 'row', top: 4, left: 10 }}>
            <Image
              source={require('../assets/images/Favorite.png')}
              style={{ width: 11, height: 10, top: 2 }}
            />
            <Text style={{ left: 5 }}>4.8</Text>
            <Text style={{ textDecorationLine: 'underline', left: 13 }}>
              85 reviews
            </Text>
          </View>
        </View>
        <View
          style={{
            borderWidth: 0.3,
            borderColor: '#e2e2e2ff',
            marginTop: 30,
            marginHorizontal: 10,
          }}
        ></View>
        <View>
          <Text
            style={{
              marginLeft: 10,
              marginTop: 18,
              fontSize: 20,
              color: colors.black,
              fontFamily: fonts.semiBold,
            }}
          >
            About the Host
          </Text>
        </View>
        <View
          style={{
            width: 365,
            height: 220,
            marginHorizontal: 10,
            borderWidth: 1,
            borderRadius: 20,
            borderColor: colors.bordercolor,
            marginTop: 20,
          }}
        >
          <View style={{ marginLeft: 10, marginTop: 10, flexDirection: 'row' }}>
            <Image
              source={require('../assets/images/bluemen.png')}
              style={{ width: 108, height: 108 }}
            />
            <View style={{ left: 20, top: 20 }}>
              <Text style={{ fontSize: 16, fontFamily: fonts.semiBold }}>
                Mohammed Nasser
              </Text>
              <Text style={{ fontSize: 16, fontFamily: fonts.semiBold }}>
                Superhost
              </Text>
            </View>
          </View>
          <View
            style={{
              width: 345,
              height: 78,
              backgroundColor: '#DBDBDB59',
              borderRadius: 20,
              // marginLeft: 5,
              marginTop: 15,
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'center',
              marginHorizontal: 8,
            }}
          >
            <View
              style={{
                alignItems: 'center',
                flex: 1,
                borderRightWidth: 1,
                borderColor: '#BEBEBE',
              }}
            >
              <Text style={{ fontSize: 16, fontFamily: fonts.medium }}>30</Text>
              <Text>Reviews</Text>
            </View>

            <View
              style={{
                alignItems: 'center',
                flex: 1,
                borderRightWidth: 1,
                borderColor: '#BEBEBE',
              }}
            >
              <Text style={{ fontSize: 16, fontFamily: fonts.medium }}>
                9.5
              </Text>
              <Text>Ratings</Text>
            </View>

            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 16, fontFamily: fonts.medium }}>12</Text>
              <Text>Years Hosting</Text>
            </View>
          </View>
        </View>
        <View style={{ marginVertical: 10 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: fonts.medium,
              left: 20,
              top: 10,
            }}
          >
            Host details
          </Text>
        </View>
        <View style={{ bottom: 10 }}>
          <Text
            style={{
              fontSize: 15,
              fontFamily: fonts.medium,
              left: 20,
              top: 10,
              color: '#322E28',
            }}
          >
            Response rate 100%
          </Text>
          <Text
            style={{
              fontSize: 15,
              fontFamily: fonts.medium,
              left: 20,
              top: 10,
              color: '#322E28',
            }}
          >
            Responds within an hour
          </Text>{' '}
        </View>

        <TouchableOpacity
          style={{
            width: 360,
            height: 55,
            borderWidth: 1,
            marginHorizontal: 10,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
            borderRadius: 80,
            borderColor: colors.primary,
            marginTop: 15,
          }}
        >
          <Image
            source={require('../assets/images/mess2.png')}
            style={{ width: 28, height: 26, right: 10 }}
          />
          <Text
            style={{
              color: colors.primary,
              fontSize: 16,
              fontFamily: fonts.medium,
            }}
          >
            Contact Host
          </Text>
        </TouchableOpacity>
        <View
          style={{
            borderWidth: 0.3,
            borderColor: '#e2e2e2ff',
            marginTop: 25,
            marginHorizontal: 10,
          }}
        ></View>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Text style={{ fontSize: 20, fontFamily: fonts.semiBold, left: 15 }}>
            Reservation Details
          </Text>
          <View style={{ flexDirection: 'row', left: 30 }}>
            <Image
              source={require('../assets/images/edit.png')}
              style={{ width: 11, height: 11, top: 5, right: 5 }}
            />
            <Text
              style={{
                fontSize: 16,
                color: colors.primary,
                fontFamily: fonts.medium,
              }}
            >
              Edit
            </Text>
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={[styles.cell, styles.borderRight]}>
              <Text style={styles.title}>Full Day</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.title}>3 Nights</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.cell, styles.borderTop, styles.borderRight]}>
              <Text style={styles.subTitle}>CHECK-IN</Text>
              <Text style={styles.dateText}>07/08/2024</Text>
              <Text style={styles.timeText}>13:00 AM</Text>
            </View>
            <View style={[styles.cell, styles.borderTop]}>
              <Text style={styles.subTitle}>CHECKOUT</Text>
              <Text style={styles.dateText}>07/10/2024</Text>
              <Text style={styles.timeText}>10:00 AM</Text>
            </View>
          </View>

          <View style={[styles.guestRow, styles.borderTop]}>
            <Text style={styles.subTitle}>GUESTS</Text>
            <Text style={styles.guestText}>
              5 guests - 3 Adults, 2 Children
            </Text>
          </View>
        </View>
        <FacilitesPd />
        <View
          style={{
            borderWidth: 0.3,
            borderColor: '#e2e2e2ff',
            marginTop: 5,
            marginHorizontal: 10,
          }}
        ></View>
        <View style={{ marginLeft: 10 }}>
          <Text style={{ fontSize: 20, fontFamily: fonts.semiBold, top: 10 }}>
            Description
          </Text>
          <Text
            style={{
              fontSize: 15,
              fontFamily: fonts.regular,
              marginHorizontal: 2,
              marginTop: 15,
            }}
          >
            Unique windmill house with breathtaking sea view. Located in a magic
            and convenient spot, next to Stavros Beach (1 min walk) and walking
            distance to Tinos center. It features 2 bedrooms (one double one
            triple), kitchen/ living room and a 360° terrace with pergola,
            lounge chairs and dining area. Newly renovated and brand new
            mattresses. TV43"
          </Text>
        </View>
        <View
          style={{
            borderWidth: 0.3,
            borderColor: '#e2e2e2ff',
            marginTop: 20,
            marginHorizontal: 10,
          }}
        >
          {' '}
        </View>
        <ReviewsPd />
        <RatingReview />
        <View
          style={{
            borderWidth: 0.3,
            borderColor: '#e2e2e2ff',
            marginTop: 30,
            marginHorizontal: 10,
          }}
        ></View>
        <View>
          <Text
            style={{
              fontSize: 20,
              fontFamily: fonts.semiBold,
              left: 15,
              top: 15,
            }}
          >
            Base on your search
          </Text>
        </View>
        <View style={styles.housecontainer}>
          <View style={styles.cardsContainer}>
            <FlatList
              data={propertydata}
              renderItem={({ item }) => (
                <PropertyCard
                  title={item.title}
                  subtitle={item.subtitle}
                  imageSource={item.imageSource}
                />
              )}
              keyExtractor={item => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              snapToAlignment="start"
              contentContainerStyle={styles.flatListContent}
            />
          </View>
        </View>
        <Policyonpolicy />
      </ScrollView>
    </>
  );
};

export default PropertyDetails;

const styles = StyleSheet.create({
  header: {
    width: '100%',
    height: 60,
    justifyContent: 'center',
    left: 20,
  },
  carouselContainer: {
    height: 250,
    // backgroundColor: '#000',
    // borderRadius:50
  },
  image: {
    width: width,
    height: 276,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  pagination: {
    position: 'absolute',
    bottom: 15,
    flexDirection: 'row',
    alignSelf: 'center',
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#fff',
    width: 12,
    height: 12,
  },
  tablecontainer: {
    padding: 15,
  },
  tableHeader: {
    backgroundColor: '#DCDCDC',
  },

  card: {
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 16,
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  borderRight: {
    borderRightWidth: 1,
    borderColor: '#D9D9D9',
  },
  borderTop: {
    borderTopWidth: 1,
    borderColor: '#D9D9D9',
  },
  title: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000',
  },
  subTitle: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: '#555',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#000',
  },
  timeText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#000',
  },
  guestRow: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  guestText: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#000',
    marginTop: 4,
  },
  facilitiesSection: {
    marginTop: 24,
    // flexDirection:'row'
  },
  facilitiesTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#000',
    marginBottom: 8,
    left: 10,
  },
  facilitiesSub: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000',
    left: 10,
  },
  facilityContainer: {
    marginTop: 15,
    marginHorizontal: 10,
    // backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 29,
    height: 23,
    marginRight: 10,
  },
  facilitiesSub: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000',
  },
  arrow: {
    width: 10,
    height: 18,
    marginLeft: 'auto',
  },
  subOptions: {
    marginLeft: 40,
    marginTop: 6,
    // flexDirection:'row'
  },
  optionText: {
    fontSize: 14,
    color: '#444',
    fontFamily: 'Poppins-Regular',
    marginVertical: 2,
    left: 5,
  },
  housecontainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.primary,
    marginLeft: 15,
    marginBottom: 15,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingLeft: 15,
    marginTop: 10,
  },
  propertyCard: {
    width: 185,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 0.3,
    borderColor: 'gray',
    overflow: 'hidden',
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardImage: {
    width: 185,
    height: 120,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  cardContent: {
    padding: 10,
  },
  cardTitle: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: colors.black,
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#322E28',
    fontFamily: fonts.regular,
  },
  paginationBox: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
    width: 53,
    height: 28,
  },
  paginationText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
