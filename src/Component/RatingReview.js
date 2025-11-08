import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
const PROFILE_IMAGE = require('../assets/images/people.png');
import colors from '../constant/colors';

const REVIEW_DATA = [
  { id: '1', name: 'Aris', date: 'October 2023', yearsDar: '10 years on DAR', text: 'Unique windmill house with breathtaking sea view. Located in a magic and convenient spot, next to **Stavros Beach** (1 min walk) and walking distance to **Tinos center**.' },
  { id: '2', name: 'Maria', date: 'September 2023', yearsDar: '5 years on DAR', text: 'An absolutely fantastic stay! The host was incredibly welcoming and the apartment was spotless. Highly recommend for a peaceful vacation.' },
  { id: '3', name: 'Nikos', date: 'August 2023', yearsDar: '3 years on DAR', text: 'Great location and value. Everything was exactly as described. We especially enjoyed the proximity to the beach and local tavernas.' },
];

const COLORS = {
  textPrimary: '#000000',
  textSecondary: '#5a5a5a',
  textReview: '#333333',
  border: '#e2e2e2',
  star: '#000000',
};

const FONT_SIZES = {
  ratingDate: 14,
  reviewBody: 16,
  name: 16,
  yearsDar: 14,
};

const ReviewCard = ({ review }) => {
  const [rating, setRating] = useState(0);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.ratingDateRow}>
        <View style={{ flexDirection: 'row', position: 'absolute', left: 0, top: 0 }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRating(star)}>
              <Image
                source={
                  star <= rating
                    ? require('../assets/images/filledblackstar.png')
                    : require('../assets/images/blackstar.png')
                }
                style={styles.star}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.dateText}>{review.date}</Text>
      </View>

      <Text style={styles.reviewText}>{review.text}</Text>

      <View style={styles.profileRow}>
        <Image source={PROFILE_IMAGE} style={styles.profileImage} />
        <View style={styles.profileDetails}>
          <Text style={styles.reviewerName}>{review.name}</Text>
          <Text style={styles.yearsDarText}>{review.yearsDar}</Text>
        </View>
      </View>
    </View>
  );
};

const RatingReview = () => {
  return (
    <View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}>
        {REVIEW_DATA.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.showAllButton}>
        <Text style={styles.showAllButtonText}>Show all 85 reviews</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollViewContent: {
    paddingRight: 40,
  },
  cardContainer: {
    width: 290,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 15,
    marginLeft: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  ratingDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starsText: {
    fontSize: 16,
    letterSpacing: 2,
    color: COLORS.star,
  },
  dateText: {
    fontSize: FONT_SIZES.ratingDate,
    color: COLORS.textSecondary,
    left: 80,
  },
  reviewText: {
    fontSize: FONT_SIZES.reviewBody,
    color: COLORS.textReview,
    lineHeight: 24,
    marginBottom: 20,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  profileDetails: {
    justifyContent: 'center',
  },
  reviewerName: {
    fontSize: FONT_SIZES.name,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  yearsDarText: {
    fontSize: FONT_SIZES.yearsDar,
    color: COLORS.textSecondary,
  },
  showAllButton: {
    marginHorizontal: 20,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: colors.primary,
    alignSelf: 'center',
    width: 360,
    height: 65,
    justifyContent: 'center',
  },
  showAllButtonText: {
    fontSize: FONT_SIZES.reviewBody,
    color: colors.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  star: {
    width: 11,
    height: 11,
    marginRight: 3,
    top:2
  },
});

export default RatingReview;
