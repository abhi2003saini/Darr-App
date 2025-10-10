import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity
} from 'react-native';
const { width } = Dimensions.get('window');

const images = [
  require('../assets/images/hh.png'),
  require('../assets/images/house2.png'),
  require('../assets/images/house3.png'),
];

const PropertyDetails = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onScroll = (event) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(slide);
  };

  const renderItem = ({ item }) => (
    <Image source={item} style={styles.image} resizeMode="cover" />
  );

  return (
    <>
      <View style={{ backgroundColor: '#fff', height: 69 }}>
        <View style={{ backgroundColor: '#fff', justifyContent: 'space-between', flexDirection: 'row' }}>
          <TouchableOpacity style={styles.header}>
            <Image source={require('../assets/images/Back.png')} style={{ width: 11, height: 20 }} />
          </TouchableOpacity>
          <View style={{ right: 70, flexDirection: 'row', gap: 20, alignItems: 'center' }}>
            <Image source={require('../assets/images/upload.png')} style={{ width: 18, height: 20 }} />
            <Image source={require('../assets/images/heart.png')} style={{ width: 23, height: 20 }} />
          </View>
        </View>
      </View>

      <View style={styles.carouselContainer}>
        <FlatList
          data={images}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
        />
      </View>
      <View style={{left:15}}>
        <Text style={{fontSize:24,top:15,fontFamily:'Poppins-SemiBold'}}>King Abdullah Economic City</Text>
        <View style={{paddingTop:12}}>
        <View>
            <Text style={{top:3}}>Durrat Al Arous - Fun Beach Chalet</Text>
        </View>
        <View>
            <Text style={{top:5}}>5 guests    2 bedrooms    4 beds    2 bathrooms</Text>
        </View>
        </View>
      </View>
      <View style={{width:132,height:28,borderRadius:40,backgroundColor:'#dfdadaff',top:15,left:13,}}>
      <View style={{flexDirection:'row',top:4,left:10}}>
        <Image source={require('../assets/images/Favorite.png')} style={{width:11,height:10,top:2}}/>

            <Text style={{left:5}}>4.8</Text>
            <Text style={{textDecorationLine:'underline',left:13}}>85 reviews</Text>
        
      </View>
      </View>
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
    borderRadius:20 
  },
  image: {
    width: width,   
    height: 276,
   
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
});
