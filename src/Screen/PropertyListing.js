import { View, Text, ScrollView, } from 'react-native'
import React from 'react'
import CarouselP from '../Screen/CarouselP'

const PropertyListing = () => {

  
  return (
      <View style={{ flex: 1 }}>

        <ScrollView 
          contentContainerStyle={{ paddingBottom: 80 }} 
          showsVerticalScrollIndicator={false}
        >
          <CarouselP/>
        </ScrollView>

      </View>
  )
}

export default PropertyListing
