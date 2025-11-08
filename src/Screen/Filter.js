import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomSwitch from '../Component/CustomSwitch';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import fonts from '../constant/fonts/fonts';
import colors from '../constant/colors';
import { useTranslation } from 'react-i18next';



const Filter = ({ onClose }) => {
  const [placeType, setPlaceType] = useState('Any type');
  const [bedrooms, setBedrooms] = useState('Any');
  const [range, setRange] = useState([100, 50000]);
  const [beds, setBeds] = useState('Any');
  const [bathrooms, setBathrooms] = useState('Any');
  const [showAll, setShowAll] = useState(false);

  const placeTypes = ['Any type', 'Room', 'Entire home'];
  const bedroomOptions = ['Any', '1', '2', '3', '4', '5'];
  const navigation = useNavigation();
  const [checkedAmenities, setCheckedAmenities] = useState({
    Wifi: false,
    Kitchen: false,
    WashingMachine: false,
  });
  const amenities = [
  "wifi",
  "kitchen",
  "washing_machine",
  "parking",
  "tv",
  "air_conditioning",
  "iron",
  "hair_dryer"
];
const {t} = useTranslation();

  const toggleAmenity = amenity => {
    setCheckedAmenities(prev => ({
      ...prev,
      [amenity]: !prev[amenity],
    }));
  };

  return (
    <View style={styles.container}>
      {/* <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      /> */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.innerContainer}>
          <View style={styles.header}>
            <Text style={styles.headerText}>{t("Filters.title")}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Image
                source={require('../assets/images/newcross.png')}
                style={styles.closeIcon}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t("Filters.typeOfPlace")}</Text>
            <Text style={styles.sectionSubtitle}>
              {t("Filters.typeOfPlaceSubtitle")}
            </Text>
            <View style={styles.row}>
              {placeTypes.map(type => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.optionBtn,
                    placeType === type && styles.activeBtn,
                  ]}
                  onPress={() => setPlaceType(type)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      placeType === type && styles.activeText,
                    ]}
                  >
                    {t("Filters.anyType")}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t("Filters.priceRange")}</Text>
            <Text style={styles.Subtitle}>
              {t("Filters.priceSubtitle")}
            </Text>
            <View style={styles.sliderContainer}>
              <MultiSlider
                values={range}
                onValuesChange={values => setRange(values)}
                min={100}
                max={50000}
                step={100}
                sliderLength={350}
                gap={10}
                selectedStyle={{
                  backgroundColor: colors.primary,
                  height: 9,
                }}
                markerStyle={{
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: colors.bgr,
                  height: 24,
                  width: 24,
                  top: 4,
                }}
                unselectedStyle={{
                  backgroundColor: colors.bgr,
                  height: 9,
                  borderRadius: 10,
                }}
                pressedMarkerStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 1)',
                }}
              />
            </View>

            <View style={styles.sliderRow}>
              <View style={styles.priceBox}>
                <Text style={styles.priceText}>{t("Filters.minimum")}</Text>
                <Text style={styles.priceValue}>{range[0]} SAR</Text>
              </View>
              <Text style={styles.rangeSeparator}>-</Text>
              <View style={styles.priceBox}>
                <Text style={styles.priceText}>{t("Filters.maximum")}</Text>
                <Text style={styles.priceValue}>{range[1]} SAR</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.roomsSection}>
            <View>
              <Text style={styles.Titles}>{t("Filters.roomsAndBeds")}</Text>

              <Text style={styles.sectionSubtitle}>{t("Filters.bedrooms")}</Text>
              <View style={styles.bedRow}>
                {bedroomOptions.map(b => (
                  <TouchableOpacity
                    key={b}
                    style={[
                      styles.circleBtn,
                      bedrooms === b && styles.activeCircle,
                    ]}
                    onPress={() => setBedrooms(b)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        bedrooms === b && styles.activeText,
                      ]}
                    >
                      {b}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.sectionSubtitle}>{t("Filters.beds")}</Text>
              <View style={styles.bedRow}>
                {bedroomOptions.map(b => (
                  <TouchableOpacity
                    key={b}
                    style={[
                      styles.circleBtn,
                      beds === b && styles.activeCircle,
                    ]}
                    onPress={() => setBeds(b)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        beds === b && styles.activeText,
                      ]}
                    >
                      {b}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.sectionSubtitle}>{t("Filters.bathrooms")}</Text>
              <View style={styles.bedRow}>
                {bedroomOptions.map(b => (
                  <TouchableOpacity
                    key={b}
                    style={[
                      styles.circleBtn,
                      bathrooms === b && styles.activeCircle,
                    ]}
                    onPress={() => setBathrooms(b)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        bathrooms === b && styles.activeText,
                      ]}
                    >
                      {b}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.divider} />
<View>
  <Text style={{fontSize:18,fontFamily:fonts.semiBold}}>{t("Filters.amenities")}</Text>
</View>
       <View>
  {amenities
    .slice(0, showAll ? amenities.length : 3) 
    .map((amenity, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => toggleAmenity(amenity)}
        style={styles.amenityRow}
      >
        <View>
        <Text style={styles.amenityText}>
  {t(`amenities.${amenity}`)}
</Text>
        </View>
        <View
          style={[
            styles.checkbox,
            checkedAmenities[amenity] ? styles.checked : styles.checkbox,
          ]}
        >
          {checkedAmenities[amenity] && (
            <Image
              source={require("../assets/images/whitetick.png")}
              style={{ width: 20, height: 18, left: 1 }}
            />
          )}
        </View>
      </TouchableOpacity>
    ))}
</View>
          <TouchableOpacity
  style={styles.showMoreRow}
  onPress={() => setShowAll(!showAll)} 
>
  <Text style={styles.showMoreText}>
{showAll ? t("Filters.showLess") : t("Filters.showMore")}
  </Text>
  <Image
    source={
      showAll
        ? require("../assets/images/arrows.png") 
        : require("../assets/images/downarrow.png")
    }
    style={styles.arrowIcon}
  />
</TouchableOpacity>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>{t("Filters.bookingOptions")}</Text>
            <View style={styles.bookingOption}>
              <Text style={styles.bookingTitle}>{t("Filters.instantBook")}</Text>
              <View style={styles.bookingRow}>
                <Text style={styles.bookingDesc}>
                  {t("Filters.instantBookDesc")}
                </Text>
                <View style={{ bottom: 8 }}>
                  <CustomSwitch />
                </View>
              </View>
            </View>
            <View style={styles.bookingOption}>
              <Text style={styles.bookingTitle}>{t("Filters.selfCheckIn")}</Text>
              <View style={styles.bookingRow}>
                <Text style={styles.bookingDesc}>
                  {t("Filters.selfCheckInDesc")}
                </Text>
                <View style={{ bottom: 8 }}>
                  <CustomSwitch />
                </View>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.sectionTitle}>{t("Filters.propertyType")}</Text>
            <View style={styles.propertyRow}>
              <TouchableOpacity style={styles.propertyBtn}>
                <Image
                  source={require('../assets/images/smallhouse.png')}
                  style={styles.propertyIcon}
                />
                <Text style={styles.propertyText}>{t("Filters.house")}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.propertyBtn}>
                <Image
                  source={require('../assets/images/flat.png')}
                  style={styles.propertyIcon}
                />
                <Text style={styles.propertyText}>{t("Filters.flat")}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.propertyRow}>
              <TouchableOpacity style={styles.propertyBtn}>
                <Image
                  source={require('../assets/images/guesthouse.png')}
                  style={styles.propertyIcon}
                />
                <Text style={styles.propertyText}>{t("Filters.guestHouse")}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.propertyBtn}>
                <Image
                  source={require('../assets/images/hotel.png')}
                  style={styles.propertyIcon}
                />
                <Text style={styles.propertyText}>{t("Filters.hotel")}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.actionRow}>
              <Text style={styles.clearText}>{t("Filters.clearAll")}</Text>
              <TouchableOpacity style={styles.showBtn}>
                <Text style={styles.showText}>{t("Filters.showPlaces")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    paddingBottom: 50,
  },
  innerContainer: {
    marginHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingTop: 10,
  },
  headerText: {
    fontSize: 18,
    // fontWeight: "700",
    color: '#111',
    fontFamily: fonts.semiBold,
  },
  closeBtn: {
    padding: 5,
  },
  closeIcon: {
    width: 16,
    height: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    // fontWeight: '700',
    // marginBottom: 6,
    fontFamily:fonts.semiBold,
    color: '#111',
    // bottom: 2,
  },
  Titles: {
    fontSize: 16,
    fontWeight: '700',
    // marginBottom: 6,
    color: '#111',
    bottom: 15,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: '500',
    fontFamily: fonts.regular,
  },
  Subtitle: {
    fontSize: 14,
    // marginBottom: 8,
    fontWeight: '500',
    fontFamily: fonts.regular,
    bottom: 2,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#C4C4C4',
    width: '100%',
    borderRadius: 20,
    height: 45,
    paddingHorizontal: 2,
    top: 10,
    backgroundColor: '#F4F4F4',
  },
  optionBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    marginRight: 8,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBtn: {
    backgroundColor: 'rgba(218, 71, 38, 1)',
  },
  optionText: {
    fontSize: 15,
    color: '#333',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 16,
  },
  sliderContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  sliderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceBox: {
    flexDirection: 'column',
    width: 155,
    height: 60,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'rgba(154, 154, 154, 1)',
    justifyContent: 'center',
    paddingLeft: 20,
  },
  priceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  priceValue: {
    fontWeight: '500',
    fontSize: 16,
  },
  rangeSeparator: {
    fontSize: 20,
    marginHorizontal: 10,
  },
  roomsSection: {
    marginTop: 20,
  },
  bedRow: {
    flexDirection: 'row',
    // borderWidth: 1,
    // borderColor: "#C4C4C4",
    borderRadius: 20,
    height: 74,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
    right: 10,
    bottom: 12,
  },
  circleBtn: {
    width: 54,
    height: 40,
    borderRadius: 80 / 2,
    borderWidth: 1,
    borderColor: '#C4C4C4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  activeCircle: {
    width: 54,
    height: 40,
    backgroundColor: '#FF4D4D',
    borderColor: '#FF4D4D',
  },
  amenityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingVertical: 10,
  },
  amenityText: {
    color: '#322E28',
    fontSize: 18,
    flex: 1,
    fontFamily:fonts.regular
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: '#9A9A9A',
    borderRadius: 4,
  },
  showMoreRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  showMoreText: {
    fontWeight: '700',
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  arrowIcon: {
    width:20,
    height: 11,
    tintColor: '#000000',
    
  },
  bookingOption: {
    marginTop: 20,
  },
  bookingTitle: {
    fontSize: 18,
    // fontWeight: "600",
    top: 5,
    fontFamily: fonts.medium,
    color: '#322E28',
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingDesc: {
    flex: 1,
    marginRight: 10,
    fontSize: 15,
  },

  propertyRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  propertyBtn: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: 'rgba(154, 154, 154, 1)',
    borderRadius: 10,
    // justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 10,
  },
  propertyIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  propertyText: {
    fontSize: 18,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 50,
    paddingVertical: 20,
  },
  clearText: {
    fontWeight: '700',
    fontSize: 16,
    color: 'rgba(218, 71, 38, 1)',
    fontFamily: 'Poppins SemiBold',
    textDecorationLine: 'underline',
  },
  showBtn: {
    width: 170,
    height: 50,
    backgroundColor: 'rgba(0, 0, 0, 1)',
    borderRadius: 80 / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  showText: {
    color: 'rgba(255, 255, 255, 1)',
    fontWeight: '600',
  },
  checked: {
    backgroundColor: '#DA4726',
    borderWidth: 0,
  },
  unchecked: {
    backgroundColor: 'white',
  },
});

export default Filter;
