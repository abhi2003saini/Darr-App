import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import images from '../constant/Image/images';
import colors from '../constant/colors';

const Footer = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("explore");

  useEffect(() => {
    if (route.name === "TopCities") {
      setActiveTab("explore");
    } else {
      setActiveTab(route.name.toLowerCase());
    }
  }, [route]);

  const tabs = [
    { key: "explore", route: "TopCities", icon: images.search, activeIcon: images.redsearch },
    { key: "saved", route: "Saved", icon: images.heart, activeIcon: images.love },
    { key: "trips", route: "Trips", icon: images.redcircle },
    { key: "inbox", route: "Inbox", icon: images.message, activeIcon: images.redmessage },
    { key: "more", route: "More", icon: images.more, activeIcon: images.red },
  ];

  const handlePress = (tab) => {
    navigation.navigate(tab.route);
  };

  return (
    <View style={{ position: 'absolute', bottom: 0, width: '100%' }}>
      <Image source={images.Footer} style={{ width: '100%', height: 90 }} resizeMode="cover" />
      <View style={styles.overlayContainer}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.tabBtn, tab.key === "trips" && styles.tripsBtn]}
            onPress={() => handlePress(tab)}
          >
            <Image
              source={activeTab === tab.key && tab.activeIcon ? tab.activeIcon : tab.icon}
              style={tab.key === "trips" ? styles.tripsIcon : styles.icon}
            />
            <Text
              style={[
                styles.label,
                {
                  color: activeTab === tab.key ? colors.primary : colors.black,
                  marginTop: tab.key === "trips" ? 13 : 2,
                },
              ]}
            >
              {t(tab.key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ position: 'absolute', left: 180, top: 8 }}>
        <Image source={images.footermid} style={{ width: 24, height: 30 }} />
      </View>
    </View>
  );
};

export default Footer;
const styles = StyleSheet.create({
  overlayContainer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    width: '100%',
    height: 90,
    paddingHorizontal: 10,
    top: 18,
  },
  tabBtn: {
    width: 70,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },
  tripsBtn: {
    marginBottom: 25,
  },
  tripsIcon: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});
