import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Stacknav from './Stacknav';  
import Trips from '../Screen/Trips';
import Inbox from '../Screen/Inbox';
import More from '../Screen/More';
import Saved from '../Screen/Saved';
import { useTranslation } from 'react-i18next';
import colors from '../constant/colors';
const Tab = createBottomTabNavigator();

const CustomTabBarButton = ({ children, onPress }) => (
  <TouchableOpacity
    style={{
      top: -30,
      justifyContent: 'center',
      alignItems: 'center',
      ...styles.shadow,
    }}
    onPress={onPress}
  >
    <View
      style={{
        width: 59,
        height: 70,
        borderRadius: 40,
      }}
    >
      {children}
    </View>
    <View style={{ position: 'absolute' }}>
      <Image source={require('../assets/images/footermid.png')} style={{ bottom: 5 }} />
    </View>
  </TouchableOpacity>
);

const Bottomtab = () => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          height: 75,
          backgroundColor: 'transparent',
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarBackground: () => (
          <ImageBackground
            source={require('../assets/images/ff.png')}
            style={styles.tabBackground}
            resizeMode="stretch"
          />
        ),
        tabBarActiveTintColor: '#E74C3C',
        tabBarInactiveTintColor: 'black',
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 13,
        },
      }}
    >
    
      <Tab.Screen
        name="Explore"
        component={Stacknav}
        options={{
          tabBarLabel: t('explore'),
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/images/search.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: focused ? colors.primary : colors.black,
                marginTop: 23,
              }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Saved"
        component={Saved}
        options={{
          tabBarLabel: t('saved'),
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/images/heart.png')}
              style={{
                width: 26,
                height: 22,
                tintColor: focused ? colors.primary : colors.black,
                marginTop: 23,
              }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Trips"
        component={Trips}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Trips', { screen: 'Trips' });
          },
        })}
        options={{
          tabBarLabel: t('trips'),
          tabBarIcon: () => (
            <Image
              source={require('../assets/images/redcircle.png')}
              style={{
                width: 59,
                height: 59,
                marginTop: 35,
                marginLeft: 24,
              }}
            />
          ),
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
          tabBarLabelStyle: {
            fontSize: 12,
            marginTop: 48,
          },
        }}
      />

      <Tab.Screen
        name="Inbox"
        component={Inbox}
        options={{
          tabBarLabel: t('inbox'),
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/images/message.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: focused ? colors.primary : colors.black,
                marginTop: 23,
              }}
            />
          ),
        }}
      />

      <Tab.Screen
        name="More"
        component={More}
        options={{
          tabBarLabel: t('more'),
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/images/more.png')}
              style={{
                width: 22,
                height: 22,
                tintColor: focused ? colors.primary : colors.black,
                marginTop: 23,
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBackground: {
    flex: 1,
    width: '100%',
    height: 80,
  },
  shadow: {
    shadowColor: '#7F5DF0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
});

export default Bottomtab;
