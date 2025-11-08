// import { View, Image, TouchableOpacity, FlatList, Dimensions, Text, ScrollView, StyleSheet } from 'react-native';
// import React, { useRef, useState } from 'react';

// const { width } = Dimensions.get('window');

// const images = [
//   require('../assets/images/new.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/house3.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/housen.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/house2.png'),
//   require('../assets/images/house2.png'),
// ];

// const More = () => {
//   const [selectedImage, setSelectedImage] = useState(images[0]);
//   const flatListRef = useRef(null);

//   const handleImagePress = (image) => {
//     setSelectedImage(image);
//     const index = images.indexOf(image);
//     if (index !== -1 && flatListRef.current) {
//       flatListRef.current.scrollToIndex({ index, animated: true });
//     }
//   };

//   return (
//     <>
//       {/* Header */}
//       <View
//         style={{
//           width: '100%',
//           height: 50,
//           backgroundColor: 'white',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           elevation: 5,
//           flexDirection: 'row',
//           paddingHorizontal: 16,
//         }}
//       >
//         <TouchableOpacity>
//           <Image
//             source={require('../assets/images/Back.png')}
//             style={{ width: 20, height: 20, resizeMode: 'contain' }}
//           />
//         </TouchableOpacity>

//         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//           <TouchableOpacity>
//             <Image
//               source={require('../assets/images/upload.png')}
//               style={{ width: 20, height: 20, resizeMode: 'contain' }}
//             />
//           </TouchableOpacity>

//           <TouchableOpacity style={{ marginLeft: 20 }}>
//             <Image
//               source={require('../assets/images/heart.png')}
//               style={{ width: 20, height: 20, resizeMode: 'contain' }}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
// <ScrollView>
//       <View style={{ flex: 1 }}>
//         <FlatList
//           ref={flatListRef}
//           data={images}
//           keyExtractor={(item, index) => index.toString()}
//           horizontal
//           pagingEnabled
//           snapToAlignment="center"
//           decelerationRate="fast"
//           showsHorizontalScrollIndicator={false}
//           renderItem={({ item }) => (
//             <TouchableOpacity onPress={() => handleImagePress(item)}>
//               <Image
//                 source={item}
//                 style={{
//                   width: width,             // one image per page
//                   height: 276,
//                   borderBottomLeftRadius: 10,
//                   borderBottomRightRadius: 10,
//                 }}
//               />
//             </TouchableOpacity>
//           )}
//         />
//       </View>

//       {/* Property Info */}
//       <View style={{ padding: 16,bottom:10,borderBottomWidth:1 }}>
//         <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
//           King Abdullah Economic City
//         </Text>
//         <Text style={{ fontSize: 16, marginTop: 4 }}>
//           Durrat Al Arous - Fun Beach Chalet
//         </Text>
//         <Text style={{ fontSize: 16, color: '#555', marginTop: 4 }}>
//           5 guests    2 bedrooms    4 beds    2 bathrooms
//         </Text>
//         <View  >
//           <Image
//             source={require('../assets/images/revrate.png')}
//           style={{width:80,height:15,top:10}} />
//         </View>
//       </View>
//       <View>
//         <Text style={styles.sectionTitle}>About the Host</Text>

//       <View style={styles.hostCard}>
//         {/* Host Image */}
//         <View style={{flexDirection:'row'}}>
//           <Image
//           source={require('../assets/images/bluemen.png')} // Replace with your host image
//           style={styles.hostImage}
//         />
        
        
// <View style={{flexDirection:'column',top:15}}>
//   <Text style={styles.hostName}>Mohammed Nasser</Text>
//         <Text style={styles.hostRole}>Superhost</Text>
// </View>
        
// </View>
//         {/* Stats */}
//         <View style={styles.statsRow}>
//           <View style={styles.statBox}>
//             <Text style={styles.statNumber}>30</Text>
//             <Text style={styles.statLabel}>Reviews</Text>
//           </View>
//           <View style={styles.statBox}>
//             <Text style={styles.statNumber}>9.5</Text>
//             <Text style={styles.statLabel}>Ratings</Text>
//           </View>
//           <View style={styles.statBox}>
//             <Text style={styles.statNumber}>12</Text>
//             <Text style={styles.statLabel}>Years Hosting</Text>
//           </View>
//         </View>
//       </View>

//       <View style={styles.hostDetails}>
//       <View style={{left:20}}>
//       <Text style={{fontSize:20,fontWeight:'600'}}>Host details</Text>
//         <Text style={styles.detailText}>Response rate: 100%</Text>
//         <Text style={styles.detailText}>Responds within an hour</Text>
//       </View>
        

//         <TouchableOpacity style={styles.contactBtn}>
//           <Image
//             source={require('../assets/images/mess2.png')}
//             style={styles.chatIcon}
//           />
//           <Text style={styles.contactText}>Contact Host</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Reservation Details */}
//       <View style={styles.reservationSection}>
//         <View style={styles.reservationHeader}>
//           <Text style={styles.sectionTitle}>Reservation Details</Text>
//           <View style={{flexDirection:'row',marginLeft:10,bottom:3}}>
//             <Image source={require('../assets/images/edit.png')} style={{width:11,height:11}}/>
//  <Text style={styles.editText}>Edit</Text>

//           </View>
//         </View>

//         {/* Reservation Box */}
//         <View style={styles.reservationBox}>
//           {/* Top Row */}
//           <View style={styles.topRow}>
//             <View style={styles.columnBox}>
//               <Text style={styles.columnTitle}>Full Day</Text>
//             </View>
//             <View style={styles.columnBox}>
//               <Text style={styles.columnTitle}>3 Nights</Text>
//             </View>
//           </View>

//           <View style={styles.infoRow}>
//             <View style={styles.infoBox}>
//               <Text style={styles.infoLabel}>CHECK-IN</Text>
//               <Text style={styles.infoValue}>07/08/2024</Text>
//               <Text style={styles.infoValue}>13:00 AM</Text>
//             </View>

//             <View style={styles.infoBox}>
//               <Text style={styles.infoLabel}>CHECK-OUT</Text>
//               <Text style={styles.infoValue}>07/10/2024</Text>
//               <Text style={styles.infoValue}>10:00 AM</Text>
//             </View>
//           </View>

//           <View style={styles.guestBox}>
//           <Text style={{fontWeight:'600',color:'#888'}}>Guests</Text>
//             <Text style={styles.guestText}>5 guests - 3 Adults, 2 Children</Text>
//           </View>
//         </View>
//       </View>
//       </View>

//       <View style={{marginVertical:10}}>
//         <Text style={{left:20,color:'#000000',fontWeight:'600',fontSize:20}}>Facilities</Text>
//       </View>
//       </ScrollView>
//     </>

//   );
// };

// export default More;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     paddingHorizontal: 16,
//   },

//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 12,
//     color: '#000',
//     marginLeft:20
//   },

//   // Host Card
//   hostCard: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#e5e5e5',
//     alignItems: 'center',
//     paddingVertical: 16,
//     marginBottom: 20,
//     marginHorizontal:20
//   },
//   hostImage: {
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     marginBottom: 8,
//   right:30
//   },
//   hostName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000',
//   },
//   hostRole: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 12,
//   },

//   statsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-evenly',
//     width: '90%',
//   height:78,
//     // paddingTop: 12,
//     backgroundColor:'#DBDBDB59',
//     borderRadius:20,
// alignItems:'center',
// borderWidth:1,
// borderColor:'#FFFFFF'  },
//   statBox: {
//     alignItems: 'center',
//     flex: 1,
//   },
//   statNumber: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#000',
//   },
//   statLabel: {
//     fontSize: 13,
//     color: '#666',
//   },

//   // Host Details
//   hostDetails: {
//     marginBottom: 25,
//   },
//   detailText: {
//     fontSize: 14,
//     color: '#555',
//     marginBottom: 4,
//   },
//   contactBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#E74C3C',
//     borderRadius: 25,
//     paddingVertical: 10,
//     justifyContent: 'center',
//     marginTop: 16,
//     marginHorizontal:20,
//     height:55
//   },
//   chatIcon: {
//     width: 20,
//     height: 18,
//     marginRight: 6,
//   },
//   contactText: {
//     fontSize: 15,
//     fontWeight: '500',
//     color: '#E74C3C',
//   },

//   // Reservation Details
//   reservationHeader: {
//     flexDirection: 'row',
//     // justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   editText: {
//     fontSize: 14,
//     color: '#E74C3C',
//     left:5,
//     bottom:2
  
//   },
//   reservationBox: {
//     borderWidth: 1,
//     borderColor: '#322E2852',
//     borderRadius: 12,
//     overflow: 'hidden',
//         marginHorizontal:20,
//         backgroundColor:'#D9D9D93D'

//   },
//   topRow: {
//     flexDirection: 'row',
//     // backgroundColor: '#fafafa',
//   },
//   columnBox: {
//     flex: 1,
//     padding: 12,
//     // alignItems: 'center',
//     borderLeftWidth:0.3,
//     borderColor:'#322E2852'
//   },
//   columnTitle: {
//     fontSize: 15,
//     fontWeight: '600',
//     color: '#000',
//   },
//   infoRow: {
//     flexDirection: 'row',
//     borderTopWidth: 0.3,
//     borderColor: '#322E2852',
//   },
//   infoBox: {
//     flex: 1,
//     padding: 12,
//     // alignItems: 'center',
//     borderLeftWidth:0.3,
//     borderColor:'#322E2852'
//   },
//   infoLabel: {
//     fontSize: 13,
//     color: '#888',
//     marginBottom: 4,
//     fontWeight:'600'
//   },
//   infoValue: {
//     fontSize: 14,
//     color: '#000',
//   },
//   guestBox: {
//     borderTopWidth: 0.3,
//     borderColor: '#322E2852',
//     padding: 12,
//   },
//   guestText: {
//     fontSize: 14,
//     color: '#000',
//   },
// })
// import { View, Text } from 'react-native'
// import React from 'react'

// const Inbox = () => {
//   return (
//     <>
//     <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
//       <Text>More</Text>
//     </View>
//     </>
//   )
// }

// export default Inbox

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
const { width } = Dimensions.get('window');

const SettingsItem = ({ imageSource, label }) => (
  <TouchableOpacity style={styles.listItem}>
    <View style={styles.iconTextContainer}>
      <Image source={imageSource} style={styles.itemIcon} />
      <Text style={styles.label}>{label}</Text>
    </View>
  </TouchableOpacity>
);

const More = () => {
  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 80 }} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerWrapper}>
          <View style={styles.wavyBackground} />
          <View style={styles.profilePictureContainer}>
            <Image
              source={require('../assets/images/people.png')}
              style={styles.profilePicture}
            />
          </View>
        </View>

        {/* --- Settings Section --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <SettingsItem
            imageSource={require('../assets/images/Profile.png')}
            label="Profile"
          />
          <SettingsItem
            imageSource={require('../assets/images/Wallet.png')}
            label="Wallet log"
          />
          <SettingsItem
            imageSource={require('../assets/images/likehand.png')}
            label="Rate us"
          />
          <SettingsItem
            imageSource={require('../assets/images/Notifications.png')}
            label="Notifications"
          />
          <SettingsItem
            imageSource={require('../assets/images/PaymentMethod.png')}
            label="Payment methods"
          />
        </View>

        {/* --- Support Section --- */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>

          <SettingsItem
            imageSource={require('../assets/images/message.png')}
            label="Contact us"
          />
          <SettingsItem
            imageSource={require('../assets/images/PaymentMethod.png')}
            label="Invite friends"
          />
          <SettingsItem
            imageSource={require('../assets/images/30.png')}
            label="FAQ"
          />
          <SettingsItem
            imageSource={require('../assets/images/31.png')}
            label="Change language"
          />
          <SettingsItem
            imageSource={require('../assets/images/32.png')}
            label="About us"
          />
        </View>
          <View style={styles.section}>
          <Text style={styles.sectionTitle}>Legal</Text>

          <SettingsItem
            imageSource={require('../assets/images/message.png')}
            label="Terms of use"
          />
          <SettingsItem
            imageSource={require('../assets/images/PaymentMethod.png')}
            label="Privacy policy"
          />
          <SettingsItem
            imageSource={require('../assets/images/30.png')}
            label="Log out"
          />
       
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerWrapper: {
    width: width,
    alignItems: 'center',
    marginBottom: 20, // gives spacing after header
  },
  wavyBackground: {
    width: width,
    height: 251,
    backgroundColor: '#ff4500',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  profilePictureContainer: {
    position: 'absolute',
    top: 80,
    alignItems: 'center',
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  label: {
    marginLeft: 15,
    fontSize: 16,
    color: '#000',
  },
});

export default More;
