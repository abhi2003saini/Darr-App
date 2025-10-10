import React, { useState, useRef, useMemo } from 'react';
import {
  Image,
  TextInput,
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,  
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import CarouselP from './CarouselP';
import Filter from './Filter';
import ModalData from '../Screen/ModalData';
import ChooseProperty from './ChooseProperty';
import ReservationDate from './ReservationDate';
import Numberguest from './Numberguest';
import images from '../constant/Image/images';
import colors from '../constant/colors';  
const myApiKey = "AIzaSyCt8jw_uRbRfr9_8CBRdauiHY8rWCjV6WU";
import { useTranslation } from 'react-i18next';

const MapScreen = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [region, setRegion] = useState({
    latitude: 28.6139,
    longitude: 77.2090,
    latitudeDelta: 0.1,
    longitudeDelta: 0.2,
  });
 const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [numberguest, setNumberguest] = useState(false);  

  const bottomSheetRef = useRef();
  const snapPoints = useMemo(() => ['5%', '50%', '90%'], []);
  const filterBottomSheetRef = useRef(null);
  const filterSnapPoints = useMemo(() => ['5%', '50%', '89%'], []);
  const {t} = useTranslation()

    const cards = [
    {
      id: '1',
      title: 'King Abdullah Economic City',
      subtitle: 'Durrat Al Arous - Fun Beach Chalet',
      images: [
        images.new,
        images.house2,
        images.house3,
      ],
      badges: [
        { icon: images.ship, text: '2' },
        { icon: images.hr, text: '1280' },
        { icon: images.bed, text: '6' },
      ],
      discount: '50% Discount',
      rating: '4.8 (5.0)',
      footer: { icon: images.Hello, text: '2500 SAR/Night' },
    },
    {
      id: '2',
      title: 'Luxury Villa',
      subtitle: 'Beachfront Paradise',
      images: [
        images.m3,
        images.house3,
        images.new,
      ],
      badges: [
        { icon: images.ship, text: '1' },
        { icon: images.hr, text: '980' },
        { icon: images.bed, text: '4' },
      ],
      discount: '30% Discount',
      rating: '4.5 (5.0)',
      footer: { icon: images.Hello, text: '2300 SAR/Night' },
    },
    {
      id: '3',
      title: 'Duplex Villa',
      subtitle: 'RamBagh Paradise',
      images: [
        images.housen,
        images.house3,
        images.new,
      ],
      badges: [
        { icon: images.ship, text: '5' },
        { icon: images.hr, text: '1200' },
        { icon: images.bed, text: '6' },
      ],
      discount: '10% Discount',
      rating: '4.3 (5.0)',
      footer: { icon: images.Hello, text: '2300 SAR/Night' },
    },
    {
      id: '4',
      title: 'Full Furnished Villa',
      subtitle: 'Beach Paradise',
      images: [
        images.houseswim,
        images.house3,
        images.new,
      ],
      badges: [
        { icon: images.ship, text: '8' },
        { icon: images.hr, text: '1580' },
        { icon: images.bed, text: '2' },
      ],
      discount: '30% Discount',
      rating: '4.0 (5.0)',
      footer: { icon: images.Hello, text: '2300 SAR/Night' },
    },
  ];

  const getSuggestions = async (input) => {
    if (!input) {
      setSuggestions([]);
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${input}&key=${myApiKey}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.status === 'OK') {
        setSuggestions(data.predictions);
      } else {
        setSuggestions([]);
      }
    } catch (err) {
      console.error(err);
      setSuggestions([]);
    }
  };
  const selectPlace = async (placeId) => {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${myApiKey}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.status === 'OK') {
        const loc = data.result.geometry.location;
        setRegion({
          latitude: loc.lat,
          longitude: loc.lng,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        });
        setSearch(data.result.formatted_address);
        setSuggestions([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const dismissKeyboardAndSuggestions = () => {
    Keyboard.dismiss();
    setSuggestions([]);
  };
  return (
    <TouchableWithoutFeedback onPress={dismissKeyboardAndSuggestions}>
      <View style={styles.container}>
       

        <MapView style={styles.map} region={region}>
          <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }} />
        </MapView>

        <View style={styles.searchContainer}>
          <View style={styles.inputRow}>
            <Image
              source={images.newsearch}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.input}
              placeholder={t("whereto")}
              placeholderTextColor={colors.black}
              value={search}
              onChangeText={(text) => {
                setSearch(text);
                getSuggestions(text);
              }}
              onFocus={() => {
                if (search.length > 0) getSuggestions(search);
              }}
            />
            <View style={styles.rightCircle}>
              <TouchableOpacity  onPress={() => setIsModalVisible(true)}>
                <Image
                  source={images.two}
                  style={styles.rightIcon}

                />
              </TouchableOpacity>
             <ModalData
                  visible={isModalVisible}
                  onClose={() => setIsModalVisible(false)}
                  onDestinationSelect={() => {
                    setIsModalVisible(false);
                    setModalVisible(true);
                  }}
                />
                <ChooseProperty
                  visible={modalVisible}
                  onClose={() => {
                    setModalVisible(false), setIsModalVisible(true);
                  }}
                  onContinue={() => {
                    setModalVisible(false);
                    setShowReservationModal(true);
                  }}
                />
                <ReservationDate
                  visible={showReservationModal}
                  onGoBack={() => {
                    setShowReservationModal(false), setModalVisible(true);
                  }}
                  onContinue={() => {
                    setShowReservationModal(false);
                    setNumberguest(true);
                  }}
                />

                <Numberguest
                  visible={numberguest}
                  onBack={() => {
                    setNumberguest(false);
                    setShowReservationModal(true);
                  }}
                  onContinue={() => {
                    setNumberguest(false);
                    Alert.alert('adfk');
                  }}
                />
            </View>
          </View>

          {suggestions.length > 0 && (
            <FlatList
              data={suggestions}
              keyExtractor={(item) => item.place_id}
              style={styles.suggestionsList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.suggestionItem}
                  onPress={() => selectPlace(item.place_id)}
                >
                  <Text>{item.description}</Text>
                </TouchableOpacity>
              )}
            />
          )}
        </View>

        <View style={styles.fcontainer}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
            <Image
              source={images.map}
              style={styles.bottomIcon}
            />
            <Text style={styles.text}>{t("map")}</Text>
          </TouchableOpacity>

          <View style={styles.divider} />
          <TouchableOpacity style={styles.button} onPress={() => filterBottomSheetRef.current?.expand()}>
            <Image
              source={images.Filter}
              style={styles.bottomIcon}
            />
            <Text style={styles.text}>{t("filters")}</Text>
          </TouchableOpacity>
        </View>
        <BottomSheet
          ref={bottomSheetRef}
          index={3}
          snapPoints={snapPoints}
        >
          <BottomSheetScrollView>
            <CarouselP cards={cards}/>
          </BottomSheetScrollView>
        </BottomSheet>

        <BottomSheet
          ref={filterBottomSheetRef}
          index={-1}
          snapPoints={filterSnapPoints}
          enablePanDownToClose={true}
          handleIndicatorStyle={styles.handleIndicator}
          backgroundStyle={styles.bottomSheetBackground}
        >
          <BottomSheetScrollView contentContainerStyle={{ paddingBottom: 50 }}>
            <Filter onClose={() => filterBottomSheetRef.current?.close()} />
          </BottomSheetScrollView>
        </BottomSheet>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  container: { flex: 1 ,},
  map: { flex: 1, zIndex: 0 },
  searchContainer: {
    position: 'absolute',
    zIndex: 1100,
    backgroundColor: colors.white,
    width: '100%',
    paddingHorizontal: 15,
    height: 90,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.dividerGray,
    borderRadius: 35,
    height: 70,
    paddingHorizontal: 15,
    elevation: 5,
  },
  searchIcon: { width: 24, height: 24, tintColor: colors.optionTextColor, marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 20,
    color: colors.darkText,
    backgroundColor: colors.white,
    borderRadius: 25,
    paddingHorizontal: 10,
    fontWeight: '600',
  },
  rightCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.borderGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: { width: 18, height: 19, tintColor: colors.textMediumGray, resizeMode: 'contain' },
  suggestionsList: {
    position: 'absolute',
    top: 90,
    left: 15,
    right: 15,
    backgroundColor: colors.white,
    borderRadius: 10,
    elevation: 10,
    zIndex: 1100,
    maxHeight: 200,
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lighterGray,
  },
  fcontainer: {
    width: 193,
    height: 40,
    backgroundColor: colors.black,
    borderRadius: 80,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    position: "absolute",
    bottom: 650,
    alignSelf: "center",
  },
  button: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  divider: { width: 1, height: "60%", backgroundColor: colors.white },
  bottomIcon: { width: 16, height: 16, tintColor: colors.white, marginRight: 6 },
  text: { color: colors.white, fontSize: 14, fontWeight: "600" },
  handleIndicator: {
    backgroundColor: colors.handleGray,
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  bottomSheetBackground: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});