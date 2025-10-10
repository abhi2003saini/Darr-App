import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
const ChooseProperty = ({ visible, onClose ,onContinue}) => {
  const [selected, setSelected] = useState("Villas & Appartments");
  const navigation = useNavigation();
 const propertyTypes = [
  { label: "property_types.all", icon: require("../assets/images/redcircle.png") },
  { label: "property_types.villas_apartments", icon: require("../assets/images/villas.png") },
  { label: "property_types.chalets_resorts", icon: require("../assets/images/challet.png") },
  { label: "property_types.farms", icon: require("../assets/images/farms.png") },
  { label: "property_types.camps", icon: require("../assets/images/camping.png") },
];

  const {t} = useTranslation();
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <TouchableOpacity style={styles.backArrow} onPress={()=> navigation.goBack()}>
                <Image source={require('../assets/images/Back.png')} style={{width:11,height:20}}/>
              </TouchableOpacity>
            </TouchableOpacity>
            <Text style={styles.title}>{t("choose_property_type")}</Text>
          </View>
          <TouchableOpacity style={styles.subTitle} > <Text> {t("riyadh_villas_apartments")}</Text></TouchableOpacity>
          <View style={styles.divider} />
          <ScrollView style={{ flex: 1 }}>
            {propertyTypes.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.option}
                onPress={() => setSelected(item.label)}
              >
             <View
  style={{
    width: 59,
    height: 59,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 80,
 borderWidth: item.label === "property_types.all" ? 0 : 1,    
    borderColor: "black"                        
  }}
>
<Image
    source={item.icon}
    style={[
      styles.icon,
       item.label === "property_types.all" && { width: 50, height: 50 } 
    ]}
  /> 
</View>
<Text 
  style={styles.optionText} 
  onPress={() => navigation.navigate('ReservationDate')}
>
  {t(item.label)}
</Text>
                {selected === item.label && <Text style={styles.checkMark}>
                    <Image source={require('../assets/images/right.png')} style={{width:16,height:11}}/>
                </Text>}
              </TouchableOpacity>
            ))}
                 <View style={{position:'absolute',left:20,top:30}}>
  <Image source={require('../assets/images/footermid.png')} style={{width:24,height:30}}/>
</View>
          </ScrollView>
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetBtn}>
              <Text style={styles.resetText}>{t("reset")}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.continueBtn} onPress={onContinue}>
              <Text style={styles.continueText}>{t("continue")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: "80%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  backArrow: {
    fontSize: 20,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  subTitle: {
    fontSize: 14,
    color: "#555",
    marginVertical: 5,
    left:23
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 10,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    
  },
  icon: {
    width: 32,
    height: 32,
    // marginRight: 12,
    resizeMode: "contain",
  },
  optionText: {
    fontSize: 16,
    color: "rgba(50, 46, 40, 1)",
    flex: 1,
    left:20
  },
  checkMark: {
    fontSize: 18,
    color: "red",
  },
   footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  resetBtn: {
    borderWidth: 1,
    borderColor: "rgba(218, 71, 38, 1)",
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  resetText: {
    color: "rgba(218, 71, 38, 1)",
    fontSize: 16,
    fontWeight: "600",
  },
  continueBtn: {
    backgroundColor: "rgba(218, 71, 38, 1)",
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ChooseProperty;
