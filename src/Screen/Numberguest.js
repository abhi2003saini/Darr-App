import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
  Image
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const { height } = Dimensions.get("window");

const CounterRow = ({
  label,
  subtitle,
  value,
  onDecrement,
  onIncrement,
  disabledIncrement,
  disabledDecrement,
}) => (
  <View style={styles.row}>
    <View style={{ flex: 1 }}>
      <Text style={styles.rowLabel}>{label}</Text>
      {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
    </View>

    <View style={styles.counter}>
      <TouchableOpacity
        onPress={onDecrement}
        disabled={disabledDecrement}
        style={[styles.circleBtn, disabledDecrement && styles.disabledBtn]}
      >
        <Text style={styles.sign}>−</Text>
      </TouchableOpacity>
      <Text style={styles.count}>{value}</Text>

      <TouchableOpacity
        onPress={onIncrement}
        disabled={disabledIncrement}
        style={[styles.circleBtn, disabledIncrement && styles.disabledBtn]}
      >
        <Text style={styles.sign}>+</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default function Numberguest({
  visible,
  onClose = () => {},
  onApply = () => {},
  propertyLine = "Riyadh · Villas & Appartments",
  dateLine = "From 07 - 08 July (1 night)",
  initialCounts = { adults: 3, children: 2, infants: 0, pets: 0 },
  maxGuests = 3,
  petsAllowed = false,
}) {
  const [adults, setAdults] = useState(initialCounts.adults ?? 0);
  const [children, setChildren] = useState(initialCounts.children ?? 0);
  const [infants, setInfants] = useState(initialCounts.infants ?? 0);
  const [pets, setPets] = useState(initialCounts.pets ?? 0);
  const [showMaxWarning, setShowMaxWarning] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    if (!visible) return;
    setAdults(initialCounts.adults ?? 0);
    setChildren(initialCounts.children ?? 0);
    setInfants(initialCounts.infants ?? 0);
    setPets(initialCounts.pets ?? 0);
    setShowMaxWarning(false);
  }, [visible, initialCounts]);

  const totalGuests = adults + children;
  const summaryText = `${totalGuests + infants + pets} guests - ${adults} Adults, ${children} Children`;

  const incrementAdult = () => {
    if (totalGuests >= maxGuests) {
      setShowMaxWarning(true);
      return;
    }
    setAdults((a) => a + 1);
    setShowMaxWarning(false);
  };
  const decrementAdult = () => setAdults((a) => Math.max(0, a - 1));

  const incrementChildren = () => {
    if (totalGuests >= maxGuests) {
      setShowMaxWarning(true);
      return;
    }
    setChildren((c) => c + 1);
    setShowMaxWarning(false);
  };
  const decrementChildren = () => setChildren((c) => Math.max(0, c - 1));

  const incrementInfants = () => setInfants((i) => i + 1);
  const decrementInfants = () => setInfants((i) => Math.max(0, i - 1));

  const incrementPets = () => {
    if (!petsAllowed) return;
    setPets((p) => p + 1);
  };
  const decrementPets = () => setPets((p) => Math.max(0, p - 1));

  const handleApply = () => {
    onApply({ adults, children, infants, pets });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={onClose} style={styles.backBtn}>
              <Image source={require('../assets/images/Back.png')} style={{width:11,height:20,right:10,bottom:2}}/>
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Number of guests</Text>
          </View>

          <View style={{left:30,bottom:5 }}>
            <Text style={styles.infoLine}>{propertyLine}</Text>
            <Text style={styles.infoSubLine}>{dateLine}</Text>
            <Text style={styles.infoSubLine}>{summaryText}</Text>
          </View>

          <View style={styles.separator} />

          <CounterRow
            label="Adults"
            subtitle="Age 13+"
            value={adults}
            onDecrement={decrementAdult}
            onIncrement={incrementAdult}
            disabledIncrement={totalGuests >= maxGuests}
            disabledDecrement={adults <= 0}
          />
          <CounterRow
            label="Children"
            subtitle="Age 2-12"
            value={children}
            onDecrement={decrementChildren}
            onIncrement={incrementChildren}
            disabledIncrement={totalGuests >= maxGuests}
            disabledDecrement={children <= 0}
          />
          <CounterRow
            label="Infants"
            subtitle="Under 2"
            value={infants}
            onDecrement={decrementInfants}
            onIncrement={incrementInfants}
            disabledIncrement={false}
            disabledDecrement={infants <= 0}
          />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowLabel}>Pets</Text>
              <TouchableOpacity  onPress={() => {}}>
                <Text style={styles.petsLink}>Bringing a service animal?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.counter}>
              <TouchableOpacity
                onPress={decrementPets}
                disabled={!petsAllowed || pets <= 0}
                style={[styles.circleBtn, (!petsAllowed || pets <= 0) && styles.disabledBtn]}
              >
                <Text style={styles.sign}>−</Text>
              </TouchableOpacity>
              <Text style={styles.count}>{pets}</Text>
              <TouchableOpacity
                onPress={incrementPets}
                disabled={!petsAllowed}
                style={[styles.circleBtn, !petsAllowed && styles.disabledBtn]}
              >
                <Text style={styles.sign}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.note}>
            This place has a maximum of {maxGuests} guests, not including infants
            {petsAllowed ? "." : ", Pets aren't allowed."}
          </Text>

          {showMaxWarning ? <Text style={styles.warning}>Maximum {maxGuests} guests (excluding infants) allowed.</Text> : null}

          <TouchableOpacity style={styles.searchBtn}>
          <Image source={require('../assets/images/newsearch.png')} style={{width:17,height:17,tintColor:'white'}}/>
            <Text style={styles.searchBtnText}> Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  container: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 30 : 20,
    maxHeight: Math.round(height * 0.95),
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    // marginRight: 3,
  },
  backIcon: {
    fontSize: 24,
    color: "#111",
  },
  headerTitle: {
    fontSize: 20,
    right:7,
    fontFamily:'Poppins-SemiBold'
  },
  infoLine: {
    fontSize: 14,
    color:'#322E28',
    fontFamily:'Poppins-Regular'
  },
  infoSubLine: {
    marginTop: 4,
    fontSize: 13,
    color: "#322E28",
   fontFamily:'Poppins-Regular'

  },
  separator: {
    height: 1,
    backgroundColor: "#e9e9e9",
    marginVertical: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  rowLabel: {
    fontSize: 18,
    // fontWeight: "600",
    color:'#322E28',
    fontFamily:'Poppins-Medium'
  },
  rowSubtitle: {
    // marginTop: 2,
    color: "#322E28",
    fontSize: 14,
    fontFamily:'Poppins-Regular'
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#BFBFBF",
    justifyContent: "center",
    alignItems: "center",
  },
  disabledBtn: {
    opacity: 0.35,
  },
  sign: {
    fontSize: 20,
    fontWeight: "600",
  },
  count: {
    width: 30,
    textAlign: "center",
    fontSize: 16,
    marginHorizontal: 10,
  },
  petsLink: {
    marginTop: 4,
    color: "#6a6a6a",
    textDecorationLine: "underline",
    fontSize: 13,
  },
  note: {
    marginTop: 10,
    color: "#6b6b6b",
    fontSize: 13,
    fontFamily:'Poppins-Regular'
  },
  warning: {
    marginTop: 6,
    color: "#c04036",
    fontSize: 13,
  },
  searchBtn: {
    marginTop: 20,
    backgroundColor: "#DA4726",
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    flexDirection:'row',
    gap:5
  },
  searchBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
