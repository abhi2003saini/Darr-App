import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';

// Get screen width for responsive image sizing
const { width } = Dimensions.get('window');

// --- Asset Imports (MUST BE LOCAL FILES) ---
// **Replace these with your actual local image paths**
const BACK_ARROW_IMAGE = require('../assets/images/Back.png'); // Back button image (chevron-left)
const UNSELECTED_STAR_IMAGE = require('../assets/images/Empty.png'); // Unselected star (outline)
const PROPERTY_IMAGE = require('../assets/images/house2.png'); // Room image

// --- Helper Component for Star Rating Row ---

const StarRatingRow = ({ label }) => {
  // Array to map and render 5 unselected stars
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={styles.ratingRow}>
      <Text style={styles.ratingLabel}>{label}</Text>
      <View style={styles.starContainer}>
        {stars.map((index) => (
          <Image
            key={index}
            source={UNSELECTED_STAR_IMAGE}
            style={styles.starImage}
            resizeMode="contain"
          />
        ))}
      </View>
    </View>
  );
};


const ReviewScreen = () => {
  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => console.log('Go back pressed')} style={styles.backButton}>
            <Image
              source={BACK_ARROW_IMAGE}
              style={styles.backArrowImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Leave a review</Text>
        </View>

        {/* Property Info Section */}
        <View style={styles.propertyInfo}>
          {/* Room Image */}
          <Image
            source={PROPERTY_IMAGE}
            style={styles.propertyImage}
            resizeMode="cover"
          />
          <View style={styles.propertyDetails}>
            <Text style={styles.propertyType}>Room in apartment</Text>
            <Text style={styles.propertyLocation}>King Abdullah Economic City</Text>
          </View>
        </View>

        {/* Rating Section */}
        <View style={styles.ratingsContainer}>
          <StarRatingRow label="Cleanliness" />
          <StarRatingRow label="Accuracy" />
          <StarRatingRow label="Check-in" />
          <StarRatingRow label="Communication" />
          <StarRatingRow label="Location" />
        </View>

        {/* Write a Review Section */}
        <Text style={styles.writeReviewTitle}>Write a review</Text>
        <TextInput
          style={styles.reviewInput}
          multiline={true}
          placeholder="Write here..."
          placeholderTextColor="#888"
          textAlignVertical="top"
        />

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => console.log('Submit Review pressed')}>
          <Text style={styles.submitButtonText}>Submit Review</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --- Stylesheet ---

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  
  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 10,
  },
  backButton: {
    padding: 5, // Add padding for a larger touch area
  },
  backArrowImage: {
    width: 24, // Matches the size of a standard icon
    height: 24,
    tintColor: '#000', // Use tintColor if the source image is black/white and you want to ensure it's black
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500', // Medium weight
    marginLeft: 10,
    color: '#000',
  },

  // Property Info Styles
  propertyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: StyleSheet.hairlineWidth, // Subtle separator line
    borderBottomColor: '#E0E0E0',
    marginBottom: 20,
  },
  propertyImage: {
    width: width * 0.25, // Responsive sizing (e.g., 25% of screen width)
    height: width * 0.25 * (70 / 100), // Maintain aspect ratio (100x70)
    borderRadius: 8,
    marginRight: 15,
  },
  propertyDetails: {
    justifyContent: 'center',
  },
  propertyType: {
    fontSize: 14,
    color: '#000',
    marginBottom: 2,
  },
  propertyLocation: {
    fontSize: 16,
    fontWeight: '600', // Semi-bold
    color: '#000',
  },

  // Rating Section Styles
  ratingsContainer: {
    marginBottom: 30,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  ratingLabel: {
    fontSize: 16,
    color: '#000',
  },
  starContainer: {
    flexDirection: 'row',
  },
  starImage: {
    width: 24,
    height: 24,
    marginLeft: 6, // Space between stars
    // If your unselected-star.png is a specific color, you might not need tintColor.
    // If it's a solid black/white star, you can use:
    // tintColor: '#C4C4C4', 
  },

  // Write a Review Styles
  writeReviewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  reviewInput: {
    height: 150, // Sufficient height for a text area
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#000',
    marginBottom: 40, // Space before the button
  },

  // Submit Button Styles
  submitButton: {
    backgroundColor: '#E54630', // Exact color from the image button
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    // Positioning for a sticky footer button
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ReviewScreen;