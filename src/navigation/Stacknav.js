import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TopCities from '../Screen/TopCities';
import Card from '../Screen/Card';
import WithCarousel from '../Screen/WithCarousel';
import CarouselScreen from '../Screen/Carousel';
import PropertyListing from '../Screen/PropertyListing';
import CarouselP from '../Screen/CarouselP';
import MapScreen from '../Screen/MapScreen';
import Saved from '../Screen/Saved';
import More from '../Screen/More';
// import Footer from '../Screen/Footer';
import Inbox from '../Screen/Inbox';
import ModalData from '../Screen/ModalData';
import ChooseProperty from '../Screen/ChooseProperty';
import ReservationDate from '../Screen/ReservationDate';
import Numberguest from '../Screen/Numberguest';
// import PropertyDetails from '../Screen/PropertyDetails';
import BookNow from '../Screen/BookNow';
import ProfilePage from '../Screen/ProfilePage';
import ReviewScreen from '../Screen/ReviewScreen'
const Stack = createNativeStackNavigator();

const Stacknav = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="TopCities"
    >
      <Stack.Screen name="TopCities" component={TopCities} />
      <Stack.Screen name="Card" component={Card} />
      <Stack.Screen name="WithCarousel" component={WithCarousel} />
      <Stack.Screen name="Carousel" component={CarouselScreen} />
      <Stack.Screen name="PropertyListing" component={PropertyListing} />
      <Stack.Screen name="CarouselP" component={CarouselP} />
      <Stack.Screen name="ChooseProperty" component={ChooseProperty} />
      <Stack.Screen name="ReservationDate" component={ReservationDate} />
      <Stack.Screen name="Numberguest" component={Numberguest} />
      {/* <Stack.Screen name="PropertyDetails" component={PropertyDetails} /> */}
      <Stack.Screen name="MapScreen" component={MapScreen} />
      <Stack.Screen name="Saved" component={Saved} />
      <Stack.Screen name="Inbox" component={Inbox} />
      <Stack.Screen name="More" component={More} />
      <Stack.Screen name="ModalData" component={ModalData} />
      <Stack.Screen name="BookNow" component={BookNow} />
      <Stack.Screen name="ProfilePage" component={ProfilePage} />
       <Stack.Screen name="ReviewScreen" component={ReviewScreen} />


      {/* <Stack.Screen name="Footer" component={Footer} /> */}
    </Stack.Navigator>
  );
};

export default Stacknav;
