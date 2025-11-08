// // import { View, Text } from 'react-native'
// // import React from 'react'
// // const Trips = () => {
// //   return (
// //     <>
// //    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
// //          <Text>Trips</Text>
// //        </View>

// //        </>
// //   )
// // }

// // export default Trips

// import React, { useState } from 'react';
// import { StyleSheet, View, Text, TouchableOpacity, Image, TextInput} from 'react-native';
// import fonts from '../constant/fonts/fonts';

// // --- IMAGE IMPORTS ---
// // IMPORTANT: Replace these paths with the actual paths to your downloaded images.
// const backArrowIcon = require('../assets/images/Back.png');     // e.g., your back arrow image
// const listingImageSrc = require('../assets/images/houseswim.png'); // e.g., the house image
// const starIcon = require('../assets/images/filledblackstar.png');           // e.g., your star icon


// // --- Utility Components (unchanged, as they use basic Text/View) ---
// // Row for 'Price details'
// const PriceItem = ({ label, value }) => (
//   <View style={styles.priceItem}>
//     <Text style={styles.priceLabel}>{label}</Text>
//     <Text style={styles.priceValue}>{value}</Text>
//   </View>
// );


// // --- Main Component ---

// const BookNow = () => {
//     const [isEditingDates, setIsEditingDates] = useState(false);
//   const [isEditingGuests, setIsEditingGuests] = useState(false);

//     const [dates, setDates] = useState('13-18 Aug');
//   const [guests, setGuests] = useState('1 guest');
//   return (
//     <View style={styles.container}>
      
//       {/* 1. Header */}
//       <View style={styles.header}>
//         <Image source={backArrowIcon} style={styles.backArrowIcon} />
//         <Text style={styles.headerTitle}>Confirm and pay</Text>
//       </View>

//       {/* 2. Listing Summary */}
//       <View style={styles.listingSummary}>
//         <Image source={listingImageSrc} style={styles.listingImage} />
//         <View style={styles.listingDetails}>
//           <Text style={styles.detailSmallText}>Room in apartment</Text>
//           <Text style={styles.listingTitle}>King Abdullah Economic City</Text>
//           <View style={styles.ratingContainer}>
//             <Image source={starIcon} style={styles.starIcon} />
//             <Text style={styles.ratingText}>
//               <Text style={{fontWeight: 'bold'}}>4.8</Text> · 85 reviews
//             </Text>
//           </View>
//         </View>
//       </View>

//       {/* 3. Your Trip */}
//       <View style={styles.section}>
//       <Text style={styles.sectionTitle}>Your trip</Text>
      
//       {/* Dates */}
//       <View style={styles.tripSectionRow}>
//         <Text style={styles.tripDetailLabel}>Dates</Text>
//         <TouchableOpacity onPress={() => setIsEditingDates(!isEditingDates)}>
//           <Text style={styles.editLink}>{isEditingDates ? 'Save' : 'Edit'}</Text>
//         </TouchableOpacity>
//       </View>
//       {isEditingDates ? (
//         <TextInput
//           style={styles.tripDetailValue} // using same style as before
//           value={dates}
//           onChangeText={setDates}
//         />
//       ) : (
//         <Text style={styles.tripDetailValue}>{dates}</Text>
//       )}

//       <View style={styles.tripSectionRow}>
//         <Text style={styles.tripDetailLabel}>Guests</Text>
//         <TouchableOpacity onPress={() => setIsEditingGuests(!isEditingGuests)}>
//           <Text style={styles.editLink}>{isEditingGuests ? 'Save' : 'Edit'}</Text>
//         </TouchableOpacity>
//       </View>
//       {isEditingGuests ? (
//         <TextInput
//           style={[styles.tripDetailValue, {marginBottom: 0}]} // keeping your marginBottom change
//           value={guests}
//           onChangeText={setGuests}
//         />
//       ) : (
//         <Text style={[styles.tripDetailValue, {marginBottom: 0}]}>{guests}</Text>
//       )}
//     </View>

//       {/* 4. Price Details */}
//       <View style={[styles.section, styles.priceSection]}>
//         <Text style={styles.sectionTitle}>Price details</Text>
        
//        <View style={styles.priceItem}>
//   <Text style={styles.priceLabel}>2500 SAR x 5 nights</Text>
//   <Text style={styles.priceValue}>12,500 SAR</Text>
// </View>

// <View style={styles.priceItem}>
//   <Text style={styles.priceLabel}>Cleaning fee</Text>
//   <Text style={styles.priceValue}>40 SAR</Text>
// </View>

// <View style={styles.priceItem}>
//   <Text style={styles.priceLabel}>DAR service fee</Text>
//   <Text style={styles.priceValue}>2300 SAR</Text>
// </View>

// <View style={styles.priceItem}>
//   <Text style={styles.priceLabel}>2300 SAR service fee</Text>
//   <Text style={styles.priceValue}>2300 SAR</Text>
// </View>

// <View style={styles.priceItem}>
//   <Text style={styles.priceLabel}>Taxes</Text>
//   <Text style={styles.priceValue}>2400 SAR</Text>
// </View>


//         {/* Total */}
//         <View style={styles.totalRow}>
//           <Text style={styles.totalLabel}>Total</Text>
//           <View style={styles.totalValueContainer}>
//             <Text style={styles.totalValue}>17,200 SAR</Text>
//             <TouchableOpacity>
//               <Text style={styles.moreInfoLink}>More info</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
      
//       {/* 5. Footer Button (Fixed at Bottom) */}
//       <View style={styles.footer}>
//         <TouchableOpacity style={styles.confirmButton}>
//           <Text style={styles.confirmButtonText}>Confirm & pay</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// // --- Stylesheet ---

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     // paddingTop: 40, // Space for status bar on iOS/Android
//   },
  
//   // 1. Header
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   backArrowIcon: {
//     width: 11, 
//     height: 18, 
//     resizeMode: 'contain',
//     marginRight: 15,
//   },
//   headerTitle: {
//     fontSize: 18,
//     // fontWeight: 'bold',
//     fontFamily:fonts.medium
//   },

//   // 2. Listing Summary
//   listingSummary: {
//     flexDirection: 'row',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   listingImage: {
//     width:135 ,
//     height: 96,
//     borderRadius: 8,
//     marginRight: 15,
//     resizeMode: 'cover', // Or 'contain' depending on your image aspect ratio
//   },
//   listingDetails: {
//     justifyContent: 'center',
//     flex: 1,
//   },
//   detailSmallText: {
//     fontSize: 14,
//     color: '#777',
//     fontFamily:fonts.regular
//   },
//   listingTitle: {
//     fontSize: 16,
//     // fontWeight: '600',
//     fontFamily:fonts.medium,
//     // marginVertical: 2,
//   },
//   ratingContainer: {
//     flexDirection: 'row',
//     // marginTop: 4,
//     backgroundColor:'#F3F3F3',
//     width:125,
//     height:28,
//     borderRadius:40,
//     paddingHorizontal:15,
//     paddingVertical:5,
//     top:10
//   },
//   starIcon: {
//     width: 12, // Adjust size as per your image
//     height: 12, // Adjust size as per your image
//     resizeMode: 'contain',
//     marginRight: 5,
  
//   },
//   ratingText: {
//     fontSize: 12,
//     color: '#333',
//   },

//   // 3. Your Trip & Sections
//   section: {
//     padding: 15,
//     paddingBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     // fontWeight: 'bold',
//     fontFamily:fonts.semiBold,
//     marginBottom: 10,
//   },
//   tripSectionRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 5,
//   },
//   tripDetailLabel: {
//     fontSize: 15,
//     color: '#333',
//   },
//   editLink: {
//     color: '#000',
//     fontSize: 14,
//     fontWeight: 'bold',
//     textDecorationLine:'underline'
//   },
//   tripDetailValue: {
//     fontSize: 15,
//     fontWeight: '500',
//     color: '#333',
//     // marginBottom: 15,
//   },

//   // 4. Price Details
//   priceSection: {
//     borderTopWidth: 1,
//     borderTopColor: '#eee',
//     paddingBottom: 20,
//   },
//   priceItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 8,
//   },
//   priceLabel: {
//     fontSize: 15,
//     color: '#333',
//   },
//   priceValue: {
//     fontSize: 15,
//     fontWeight: '500',
//     color: '#333',
//   },
  
//   // Total
//   totalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     borderTopWidth: 1,
//     borderTopColor: '#eee',
//     paddingTop: 15,
//     marginTop: 10,
//   },
//   totalLabel: {
//     fontSize: 17,
//     fontWeight: 'bold',
//   },
//   totalValueContainer: {
//     alignItems: 'flex-end',
//   },
//   totalValue: {
//     fontSize: 17,
//     fontWeight: 'bold',
//   },
//   moreInfoLink: {
//     fontSize: 12,
//     color: '#777',
//     textDecorationLine: 'underline',
//     marginTop: 5,
//   },

//   // 5. Footer Button
//   footer: {
//     padding: 15,
  
//   },
//   confirmButton: {
//     width: '100%',
//     padding: 15,
//     backgroundColor: '#e5553e',
//     borderRadius: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//     marginTop:30
//   },
//   confirmButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   priceItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 5, // same spacing as before
//   },
//   priceLabel: {
//     fontSize: 16,
//     color: '#000', // same as PriceItem label
//   },
//   priceValue: {
//     fontSize: 16,
//     fontWeight: 'bold', // same as PriceItem value
//   },
// });

// export default BookNow;


// src/Screens/Trips.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import { Tripdata } from '../constant/Arr';
import colors from '../constant/colors';
import fonts from '../constant/fonts/fonts';
const { width } = Dimensions.get('window');


const Tabs = ['All', 'Ongoing', 'Upcoming', 'Past'];
const Trips = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('All');

  const navigateToReview = () => {
    navigation.navigate('Stacknav', {
      screen: 'ReviewScreen'
    });
  };
  const renderCard = ({ item }) => {
    let textColor = 'black';
    if (item.status === 'Ongoing') {
      textColor = '#FFA523'; 
    } else if (item.status === 'Confirm') {
      textColor = '#00A1FF'; 
    } else if (item.status === 'Completed') {
      textColor = '#269445'; 
    }

    return (
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <Image source={item.image} style={styles.cardImage} />
          <View style={styles.cardText}>
            <Text style={styles.subTitle}>{item.subtitle}</Text>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View style={[styles.infoCol, styles.rightBorder]}>
            <Text style={styles.infoLabel}>Dates</Text>
            <Text style={styles.infoValue}>{item.dates}</Text>
          </View>

          <View style={[styles.infoCol, styles.rightBorder]}>
            <Text style={styles.infoLabel}>Guests</Text>
            <Text style={styles.infoValue}>{item.guests}</Text>
          </View>

          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Booked for</Text>
            <Text style={styles.infoValue}>{item.nights}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View style={[styles.infoCol, styles.rightBorder]}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={[styles.statusValue, { color: textColor }]}>
              {item.status}
            </Text>
          </View>

          <View style={[styles.infoCol, styles.rightBorder]}>
            <Text style={styles.infoLabel}>Price</Text>
            <Text style={styles.priceValue}>{item.price}</Text>
          </View>

          <View style={styles.infoCol} />
        </View>

        {item.id === '3' && (
          <TouchableOpacity
            style={styles.specialButton}
            onPress={navigateToReview}
          >
            <Image
              source={require('../assets/images/edit.png')}
              style={{ width: 14, height: 14, marginRight: 10 }}
            />
            <Text style={styles.buttonText}>Leave a review</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (navigation && navigation.goBack) navigation.goBack();
          }}
          style={styles.backBtn}
        >
          <Image
            source={require('../assets/images/Back.png')}
            style={styles.backImg}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Trips</Text>

        <View style={{ width: 40 }} />
      </View>

      <View style={styles.tabContainer}>
        {Tabs.map((t) => {
          const isActive = t === activeTab;
          return (
            <TouchableOpacity
              key={t}
              onPress={() => setActiveTab(t)}
              style={styles.tabButton}
            >
              <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                {t}
              </Text>
              {isActive && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={Tripdata.filter((d) => {
          if (activeTab === 'All') return true;
          return d.status === activeTab;
        })}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
    paddingBottom:80
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backImg: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },

  // Tabs
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  tabButton: {
    alignItems: 'center',
    paddingBottom: 6,
    minWidth: (width - 32) / 4,
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#ff5a2d',
  },
  tabIndicator: {
    height: 2.5,
    width: 28,
    backgroundColor: '#ff5a2d',
    borderRadius: 2,
    marginTop: 8,
  },

  // Card
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e8e8e8',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: 120,
    height: 90,
    borderRadius: 10,
    resizeMode: 'cover',
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  subTitle: {
    color: '#9b9b9b',
    fontSize: 14,
    marginBottom: 6,
    // fontWeight: '600',
  },
  title: {
    color: '#333',
    fontSize: 14,
    // fontWeight: '700',
    fontFamily:fonts.medium
  },

  divider: {
    marginVertical: 12,

  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoCol: {
    flex: 1,
    paddingHorizontal: 6,
  },
  rightBorder: {
    borderRightWidth: 1,
    borderRightColor: '#f2f2f2',
  },
  infoLabel: {
    color: '#9b9b9b',
    fontSize: 15,
    marginBottom: 6,
    fontFamily:fonts.medium
  },
  infoValue: {
    color: '#555',
    fontSize: 13,
    fontWeight: '600',
  },
  statusValue: {
    // marginTop: 6,
    color: '#ff7a3c',
    fontWeight: '700',
    fontSize: 14,
  },
  priceValue: {
    // marginTop: 6,
    color: '#000',
    fontWeight: '800',
    fontSize: 16,
  },
  specialButton: {
  marginTop: 16,
  // backgroundColor: 'white',
  paddingVertical: 10,
  borderRadius: 8,
  alignItems: 'center',
  borderWidth:1,
  borderRadius:20,
  borderColor:colors.primary,
  flexDirection:'row',
  justifyContent:'center',
  height:45

},
buttonText: {
  color: colors.primary,
  fontSize: 16,
  fontFamily:fonts.semiBold
},
})

export default Trips
