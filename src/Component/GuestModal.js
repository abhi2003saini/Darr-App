import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const CircleButton = ({ onPress, disabled, children }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.7}
    style={[styles.circleButton, disabled && styles.disabledCircle]}
  >
    <Text style={[styles.circleIcon, disabled && styles.disabledCircleIcon]}>
      {children}
    </Text>
  </TouchableOpacity>
);

const GuestRow = ({ title, subtitle, value, onDec, onInc, disabled = false }) => (
  <View style={styles.row}>
    <View style={styles.rowLabel}>
      <Text style={styles.rowTitle}>{title}</Text>
      {subtitle ? <Text style={styles.rowSubtitle}>{subtitle}</Text> : null}
    </View>

    <View style={styles.rowControls} pointerEvents={disabled ? 'none' : 'auto'}>
      <CircleButton onPress={onDec} disabled={disabled || value <= 0}>−</CircleButton>
      <Text style={styles.countText}>{value}</Text>
      <CircleButton onPress={onInc} disabled={disabled}>+</CircleButton>
    </View>
  </View>
);

export default function GuestModal({
  visible,
  onClose,
  maxGuests = 3,
  initial = { adults: 1, children: 0, infants: 0, pets: 0 },
  onSearch = () => {},
  petsAllowed = false,
}) {
  const [adults, setAdults] = useState(initial.adults || 1);
  const [children, setChildren] = useState(initial.children || 0);
  const [infants, setInfants] = useState(initial.infants || 0);
  const [pets, setPets] = useState(initial.pets || 0);

  useEffect(() => {
    if (visible) {
      setAdults(initial.adults ?? 1);
      setChildren(initial.children ?? 0);
      setInfants(initial.infants ?? 0);
      setPets(initial.pets ?? 0);
    }
  }, [visible]);

  const totalGuests = adults + children; 
  const canAddGuest = totalGuests < maxGuests;

  function change(type, delta) {
    if (type === 'adults') {
      if (delta > 0 && !canAddGuest) return;
      setAdults((v) => Math.max(0, v + delta));
    }
    if (type === 'children') {
      if (delta > 0 && !canAddGuest) return;
      setChildren((v) => Math.max(0, v + delta));
    }
    if (type === 'infants') {
      setInfants((v) => Math.max(0, v + delta));
    }
    if (type === 'pets') {
      if (!petsAllowed) return;
      setPets((v) => Math.max(0, v + delta));
    }
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop} />

      <View style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Number of guests</Text>
        </View>

        <View style={styles.subInfo}>
          <Text style={styles.subInfoText}>Riyadh · Villas & Appartments</Text>
          <Text style={styles.subInfoText}>From 07 - 08 July (1 night)</Text>
          <Text style={styles.subInfoTextBold}>
            {totalGuests + infants} guests - {adults} Adults, {children} Children
          </Text>
        </View>

        <View style={styles.sep} />

        <View style={styles.rowsContainer}>
          <GuestRow
            title="Adults"
            subtitle="Age 13+"
            value={adults}
            onDec={() => change('adults', -1)}
            onInc={() => change('adults', +1)}
          />

          <GuestRow
            title="Children"
            subtitle="Age 2–12"
            value={children}
            onDec={() => change('children', -1)}
            onInc={() => change('children', +1)}
          />

          <View style={[styles.row, styles.infantRow]}>
            <View style={styles.rowLabel}>
              <Text style={styles.rowTitle}>Infants</Text>
              <Text style={styles.rowSubtitle}>Under 2</Text>
            </View>

            <View style={styles.dashedWrapper} pointerEvents="none">
              <View style={styles.dashedLine} />
              <View style={styles.dashedX}>
                <Text style={styles.dashedXText}>✕</Text>
              </View>
            </View>

            <View style={styles.rowControls}>
              <CircleButton onPress={() => change('infants', -1)} disabled={infants <= 0}>−</CircleButton>
              <Text style={styles.countText}>{infants}</Text>
              <CircleButton onPress={() => change('infants', +1)}>+</CircleButton>
            </View>
          </View>

          <GuestRow
            title="Pets"
            subtitle="Bringing a service animal?"
            value={pets}
            onDec={() => change('pets', -1)}
            onInc={() => change('pets', +1)}
            disabled={!petsAllowed}
          />    
        </View>

        <Text style={styles.hintText}>
          This place has a maximum of {maxGuests} guests, not including infants, Pets aren’t allowed.
        </Text>

        {/* Search button */}
        <View style={styles.footer}>
          <TouchableOpacity
            onPress={() => onSearch({ adults, children, infants, pets })}
            style={styles.searchButton}
            activeOpacity={0.9}
          >
            <Text style={styles.searchText}>🔍  Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingTop: 10,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
    minHeight: height * 0.65,
  },
  handle: {
    width: 40,
    height: 5,
    backgroundColor: '#E6E6E6',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  backIcon: {
    fontSize: 28,
    color: '#222',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  subInfo: {
    marginTop: 12,
  },
  subInfoText: {
    color: '#666',
    marginTop: 2,
  },
  subInfoTextBold: {
    color: '#222',
    marginTop: 6,
    fontWeight: '600',
  },
  sep: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowLabel: {
    flex: 1,
    paddingRight: 8,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  rowSubtitle: {
    fontSize: 12,
    color: '#8a8a8a',
    marginTop: 4,
  },
  rowControls: {
    width: 140,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D1D6',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    backgroundColor: '#fff',
  },
  circleIcon: {
    fontSize: 20,
    fontWeight: '600',
    color: '#222',
  },
  countText: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 16,
    color: '#222',
  },
  disabledCircle: {
    borderColor: '#E6E6E6',
    backgroundColor: '#FBFBFB',
  },
  disabledCircleIcon: {
    color: '#C1C1C1',
  },
  infantRow: {},
  dashedWrapper: {
    position: 'absolute',
    left: 120,
    right: 140,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashedLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#6EA4FF',
    transform: [{ translateY: -0.5 }],
  },
  dashedX: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#6EA4FF',
  },
  dashedXText: {
    color: '#6EA4FF',
    fontSize: 12,
    lineHeight: 12,
  },
  hintText: {
    fontSize: 12,
    color: '#7A7A7A',
    marginTop: 14,
  },
  footer: {
    marginTop: 18,
  },
  searchButton: {
    backgroundColor: '#E85A3A',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
