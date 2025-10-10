import React, { useState, useEffect } from "react";
import { 
  View, Text, StyleSheet, Image, TouchableOpacity, 
  ActivityIndicator
} from "react-native";
import fonts from "../constant/fonts/fonts";
import { useTranslation } from "react-i18next"; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import { useNavigation } from '@react-navigation/native'; 
import images from "../constant/Image/images";
import { I18nManager } from "react-native"; 
const LanguageScreen = () => {
  const [selectedLang, setSelectedLang] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const { t, i18n } = useTranslation();
  
  const navigation = useNavigation();
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLang = await AsyncStorage.getItem("selectedLanguage");
        const langChosen = await AsyncStorage.getItem("hasChosenLanguage");
        const otpPending = await AsyncStorage.getItem("otpPending");
        if (otpPending) {
          navigation.replace("OtpScreen");
          return;
        }
        let finalLang = "en";
        if (savedLang && (savedLang === "en" || savedLang === "ar")) {
          finalLang = savedLang;
        }
        await i18n.changeLanguage(finalLang);
        I18nManager.forceRTL(finalLang === "ar");
        setSelectedLang(finalLang);
        if (langChosen === "true") {
          navigation.replace("Login");
          return;
        }
      } catch (error) {
        console.warn("Failed to load saved language:", error);
        setSelectedLang("en");
        await i18n.changeLanguage("en");
        I18nManager.forceRTL(false);
      } finally {
        setLoading(false);
      }
    };
    loadLanguage();
  }, [i18n, navigation]);

   const handleLanguageSelect = async (selectedLang) => {
    try {
      await AsyncStorage.setItem('hasChosenLanguage', 'true');
      await AsyncStorage.setItem('selectedLanguage', selectedLang);
      await i18n.changeLanguage(selectedLang);
      I18nManager.forceRTL(selectedLang === 'ar');
      navigation.replace('Login'); 
    } catch (error) {
      console.error('Error setting language:', error);
      await i18n.changeLanguage('en');
      I18nManager.forceRTL(false);
      await AsyncStorage.setItem('selectedLanguage', 'en');
      await AsyncStorage.setItem('hasChosenLanguage', 'true');
      navigation.replace('Login');
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#DA4726" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={images.redtext} style={styles.logo} resizeMode="contain" />

      <View style={styles.titleContainer}>
        <View>
          <Text style={[styles.title, { marginBottom: 2 }]}>{t("choose_your")}</Text>
          <Text style={[styles.title, { bottom: 10 }]}>{t("preferred_language")}</Text>
        </View>
        <Text style={styles.subtitle}>{t("please_select_language")}</Text>
      </View>

      <TouchableOpacity
        style={[styles.option, selectedLang === "en" && styles.selectedOption]}
        onPress={() => handleLanguageSelect('en')}
      >
        <View style={styles.optionContent}>
          <Image source={images.flagsource2} style={styles.flag} /> 
          <Text style={styles.optionText}>{t("english")}</Text>
        </View>
        {selectedLang === "en" && (
          <Image source={images.right} style={{ width: 21, height: 15 }} />
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, selectedLang === "ar" && styles.selectedOption]}
        onPress={() => handleLanguageSelect('ar')}
      >
        <View style={styles.optionContent}>
          <Image source={images.flagsource} style={styles.flag} />
          <Text style={styles.optionText}>{t("arabic")}</Text>
        </View>
        {selectedLang === "ar" && (
          <Image source={images.right} style={{ width: 21, height: 15 }} />
        )}
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  logo: {
    width: 118,
    height: 68,
    marginTop: 20,
    marginBottom: 40,
    alignSelf: 'left',
  },
  titleContainer: { 
    marginBottom: 25,
  },
  title: {
    fontSize: 30,
    fontFamily: fonts.semiBold,
  },
  subtitle: {
    fontSize: 18,
    color: "#888",
    marginTop: 10, 
    fontFamily: fonts.medium,
    bottom:10
  },
  option: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 30,
    padding: 14,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    top:10
  },
  selectedOption: {
    borderColor: "#e74c3c",
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  flag: {
    width: 30,
    height: 30,
    marginEnd: 12,
    borderRadius: 15,
  },
  optionText: {
    fontSize: 16,
    fontFamily: fonts.semiBold, 
  },
});

export default LanguageScreen;
