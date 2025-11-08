import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';

// --- IMAGE IMPORTS ---
// IMPORTANT: Replace these paths with the actual paths to your downloaded images.
const backArrowIcon = require('../assets/images/Back.png');     // e.g., your back arrow image
const listingImageSrc = require('../assets/images/houseswim.png'); // e.g., the house image
const starIcon = require('../assets/images/blackstar.png');           // e.g., your star icon


// --- Utility Components (unchanged, as they use basic Text/View) ---
// Row for 'Price details'
const PriceItem = ({ label, value }) => (
  <View style={styles.priceItem}>
    <Text style={styles.priceLabel}>{label}</Text>
    <Text style={styles.priceValue}>{value}</Text>
  </View>
);


// --- Main Component ---

const BookNow = () => {
  return (
    <View style={styles.container}>
      
      {/* 1. Header */}
      <View style={styles.header}>
        <Image source={backArrowIcon} style={styles.backArrowIcon} />
        <Text style={styles.headerTitle}>Confirm and pay</Text>
      </View>

      {/* 2. Listing Summary */}
      <View style={styles.listingSummary}>
        <Image source={listingImageSrc} style={styles.listingImage} />
        <View style={styles.listingDetails}>
          <Text style={styles.detailSmallText}>Room in apartment</Text>
          <Text style={styles.listingTitle}>King Abdullah Economic City</Text>
          <View style={styles.ratingContainer}>
            <Image source={starIcon} style={styles.starIcon} />
            <Text style={styles.ratingText}>
              <Text style={{fontWeight: 'bold'}}>4.8</Text> · 85 reviews
            </Text>
          </View>
        </View>
      </View>

      {/* 3. Your Trip */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your trip</Text>
        
        {/* Dates */}
        <View style={styles.tripSectionRow}>
            <Text style={styles.tripDetailLabel}>Dates</Text>
            <TouchableOpacity><Text style={styles.editLink}>Edit</Text></TouchableOpacity>
        </View>
        <Text style={styles.tripDetailValue}>13-18 Aug</Text>

        {/* Guests */}
        <View style={styles.tripSectionRow}>
            <Text style={styles.tripDetailLabel}>Guests</Text>
            <TouchableOpacity><Text style={styles.editLink}>Edit</Text></TouchableOpacity>
        </View>
        <Text style={[styles.tripDetailValue, {marginBottom: 0}]}>1 guest</Text>
      </View>

      {/* 4. Price Details */}
      <View style={[styles.section, styles.priceSection]}>
        <Text style={styles.sectionTitle}>Price details</Text>
        
        <PriceItem label="2500 SAR x 5 nights" value="12,500 SAR" />
        <PriceItem label="Cleaning fee" value="40 SAR" />
        <PriceItem label="DAR service fee" value="2300 SAR" />
        <PriceItem label="2300 SAR service fee" value="2300 SAR" /> {/* Corrected based on screenshot */}
        <PriceItem label="Taxes" value="2400 SAR" />

        {/* Total */}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <View style={styles.totalValueContainer}>
            <Text style={styles.totalValue}>17,200 SAR</Text>
            <TouchableOpacity>
              <Text style={styles.moreInfoLink}>More info</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      {/* 5. Footer Button (Fixed at Bottom) */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmButtonText}>Confirm & pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --- Stylesheet ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40, // Space for status bar on iOS/Android
  },
  
  // 1. Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backArrowIcon: {
    width: 24, // Adjust size as per your image
    height: 24, // Adjust size as per your image
    resizeMode: 'contain',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  // 2. Listing Summary
  listingSummary: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  listingImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
    resizeMode: 'cover', // Or 'contain' depending on your image aspect ratio
  },
  listingDetails: {
    justifyContent: 'center',
    flex: 1,
  },
  detailSmallText: {
    fontSize: 12,
    color: '#777',
  },
  listingTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginVertical: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  starIcon: {
    width: 12, // Adjust size as per your image
    height: 12, // Adjust size as per your image
    resizeMode: 'contain',
    marginRight: 5,
  },
  ratingText: {
    fontSize: 12,
    color: '#333',
  },

  // 3. Your Trip & Sections
  section: {
    padding: 15,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  tripSectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  tripDetailLabel: {
    fontSize: 15,
    color: '#333',
  },
  editLink: {
    color: '#000',
    fontSize: 14,
    fontWeight: 'bold',
  },
  tripDetailValue: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginBottom: 15,
  },

  // 4. Price Details
  priceSection: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: 20,
  },
  priceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 15,
    color: '#333',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  
  // Total
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  totalValueContainer: {
    alignItems: 'flex-end',
  },
  totalValue: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  moreInfoLink: {
    fontSize: 12,
    color: '#777',
    textDecorationLine: 'underline',
    marginTop: 5,
  },

  // 5. Footer Button
  footer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 'auto',
  },
  confirmButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#e5553e',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookNow;