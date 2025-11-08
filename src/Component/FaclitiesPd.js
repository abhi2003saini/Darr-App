import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  LayoutAnimation, 
  FlatList 
} from 'react-native';
import React, { useState } from 'react';
import fonts from '../constant/fonts/fonts';

const facilitiesData = [
  {
    id: '1',
    title: "Living Rooms & Seating's",
    icon: require('../assets/images/sofawith.png'),
    options: [
      { id: 'a', name: 'Sofa Set', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'TV Area', image: require('../assets/images/beds.png') },
    ],
  },
  {
    id: '2',
    title: 'Ameneites',
    icon: require('../assets/images/Wifi.png'),
    options: [
      { id: 'a', name: 'Microwave', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'Fridge', image: require('../assets/images/beds.png') },
    ],
  },
  {
    id: '3',
    title: 'Pools',
    icon: require('../assets/images/pools.png'),
    options: [
      { id: 'a', name: 'Queen Bed', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'Wardrobe', image: require('../assets/images/beds.png') },
    ],
  },
   {
    id: '4',
    title: 'Toilets',
    icon: require('../assets/images/Toliet.png'),
    options: [
      { id: 'a', name: 'Queen Bed', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'Wardrobe', image: require('../assets/images/beds.png') },
    ],
  },
   {
    id: '5',
    title: 'Kitchen',
    icon: require('../assets/images/Coffee.png'),
    options: [
      { id: 'a', name: 'Queen Bed', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'Wardrobe', image: require('../assets/images/beds.png') },
    ],
  },
    {
    id: '6',
    title: 'Bedrooms & Beds',
    icon: require('../assets/images/beds.png'),
    options: [
      { id: 'a', name: 'Queen Bed', image: require('../assets/images/Sofa.png') },
      { id: 'b', name: 'Wardrobe', image: require('../assets/images/beds.png') },
    ],
  },
];

const FacilitiesPd = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  const renderItem = ({ item }) => (
    <View style={styles.facilityContainer}>
      <TouchableOpacity onPress={() => toggleExpand(item.id)} activeOpacity={0.8}>
        <View style={styles.row}>
          <Image source={item.icon} style={styles.icon} />
          <Text style={styles.facilitiesSub}>{item.title}</Text>
          <Image
            source={require('../assets/images/downarrow.png')}
            style={[
              styles.arrow,
              expandedId === item.id && { transform: [{ rotate: '180deg' }] },
            ]}
          />
        </View>
      </TouchableOpacity>

      {expandedId === item.id && (
        <View style={styles.subOptions}>
          {item.options.map((option) => (
            <View key={option.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={option.image} style={{ width: 25, height: 22 }} />
              <Text style={styles.optionText}>{option.name}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <>
     <View style={{borderWidth:0.3,borderColor:'#e2e2e2ff',marginTop:30,marginHorizontal:10}}>
    
          </View>
    <View>
      <Text style={{ fontSize: 20, fontFamily: fonts.semiBold, left: 10, top: 20 }}>
        Facilities
      </Text>

      <FlatList
        data={facilitiesData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
    </>
  );
};

export default FacilitiesPd;

const styles = StyleSheet.create({
  facilityContainer: {
    marginTop: 15,
    marginHorizontal: 10,
    marginVertical:5
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',

        marginTop: 15,
        paddingRight:10

  },
  icon: {
    width: 29,
    height: 25,
    marginRight: 10,
    resizeMode:'cover'
  },
  facilitiesSub: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000',
  },
  arrow: {
    width: 20,
    height: 11,
    marginLeft: 'auto',
  },
  subOptions: {
    marginLeft: 40,
    marginTop: 6,
  },
  optionText: {
    fontSize: 14,
    color: '#444',
    fontFamily: 'Poppins-Regular',
    marginVertical: 2,
    left: 5,
  },
});
