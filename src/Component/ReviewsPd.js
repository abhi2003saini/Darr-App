import React from 'react';
import { View, Text, Dimensions, StyleSheet, Image } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import fonts from '../constant/fonts/fonts';
import { Piedata } from '../constant/Arr';

const { width } = Dimensions.get('window');

const chartConfig = {
  backgroundGradientFrom: 'transparent',
  backgroundGradientTo: 'transparent',
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  strokeWidth: 2,
  useShadowColorFromDataset: false,
};
export const PiedataLocal = [
  {
    name: 'Cleanliness',
    population: 5.0,
    color: '#FF2D6D',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Accuracy',
    population: 4.9,
    color: '#FFA726',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Check-in',
    population: 4.8,
    color: '#06C1A0',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Communication',
    population: 3.5,
    color: '#8E58C7',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
  {
    name: 'Location',
    population: 2.5,
    color: '#12A0D7',
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  },
];

const ReviewsPd = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Reviews</Text>

      <View style={styles.row}>
        <View style={styles.chartWrapper}>
          <PieChart
            data={PiedataLocal}
            width={width * 0.87}
            height={width * 0.55}
            chartConfig={chartConfig}
            accessor={'population'}
            backgroundColor={'transparent'}
            // paddingLeft={'5'}
            center={[0, 0]}
            hasLegend={false}
            absolute
          />

          <View style={styles.centerText}>
          <View style={{flexDirection:'row',}}>
           <Image source={require('../assets/images/blackstar.png')} style={{width:15,height:15,top:5,right:5}}/>
          <Text style={styles.rating}>4.8</Text>
            
          </View>
            
            
            <Text style={styles.reviewCount}>85 reviews</Text>
          </View>
        </View>

        <View style={{marginLeft:30}}>
          <LegendItem color="#FF2D6D" text="Cleanliness" />
          <LegendItem color="#FFA726" text="Accuracy" />
          <LegendItem color="#06C1A0" text="Check-in" />
          <LegendItem color="#8E58C7" text="Communication" />
          <LegendItem color="#12A0D7" text="Location" />
        </View>
      </View>
    </View>
  );
};

const LegendItem = ({ color, text }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendColor, { backgroundColor: color }]} />
    <Text style={styles.legendText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontFamily: fonts.semiBold,
    marginBottom: 10,
    marginLeft: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartWrapper: {
    position: 'relative',
    alignItems: 'center',
    // backgroundColor:'red',
    width:176,
    height:175,
    left:80,
    bottom:20
  },
  centerText: {
    position: 'absolute',
    top:80,
    right:130
 
   
  },
  star: {
    fontSize: 20,
    fontWeight: '700',
  },
  rating: {
    fontSize: 20,
    fontWeight: '800',
  },
  reviewCount: {
    fontSize: 13,
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
  
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  legendColor: {
    width: 18,
    height: 18,
    borderRadius: 4,
    marginRight: 10,
  },
  legendText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ReviewsPd;
