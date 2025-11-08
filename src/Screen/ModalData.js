import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';

const ModalData = ({ visible, onClose, onDestinationSelect }) => {
  const [selectedDest, setSelectedDest] = useState(null);
  const { t } = useTranslation();
  const modalData = [
    { type: 'title', text: 'recent_search' },
    { type: 'recent', title: 'destinations.riyadh', subtitle: 'recent_subtitle' },
    { type: 'recent', title: 'destinations.jeddah', subtitle: 'recent_subtitle' },
    { type: 'title', text: 'all_destinations' },
    { type: 'dest', name: 'destination.riyadh' },
    { type: 'dest', name: 'destination.jeddah' },
    { type: 'dest', name: 'destination.alula' },
    { type: 'dest', name: 'destination.alhafuf_alahsa' },
    { type: 'dest', name: 'destination.al_khobar' },
    { type: 'dest', name: 'destination.dammam' },
  ];
  const handleDestinationSelect = (name) => {
    setSelectedDest(name);
    onClose();
    onDestinationSelect(name);
  };
  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={onClose}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <Text style={{ fontWeight: '600', fontSize: 18 }}>{t("whereto")}</Text>
              <Text style={styles.modalSubtitle}>{t("choose_or_search_destination")}</Text>
              <View style={styles.searchRow}>
                <Image
                  source={require('../assets/images/newsearch.png')}
                  style={styles.searchIcon}
                />
                <TextInput
                  style={styles.modalInput}
                  placeholder={t("search_for_destination")}
                  placeholderTextColor="rgba(50,46,40,1)"
                />
              </View>
              <FlatList
                data={modalData}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => {
                  if (item.type === 'title') {
                    return <Text style={styles.sectionTitle}>{t(item.text)}</Text>;
                  }
                  if (item.type === 'recent') {
                    return (
                      <View style={styles.recentItem}>
                        <Image
                          source={require('../assets/images/history.png')}
                          style={styles.recentIcon}
                        />
                        <View>
                          <Text style={styles.recentText}>{t(item.title)}</Text>
                          <Text style={styles.recentSub}>{t(item.subtitle)}</Text>
                        </View>
                      </View>
                    );
                  }

                  if (item.type === 'dest') {
                    const key = item.name.split('.')[1]; 
                    return (
                      <TouchableOpacity
                        style={styles.destItem}
                        onPress={() => handleDestinationSelect(item.name)}
                      >
                        <Text style={styles.destText}>{t(`destinations.${key}`)}</Text>
                        {selectedDest === item.name && (
                          <Image
                            source={require('../assets/images/right.png')}
                            style={{ width: 15, height: 11, right: 10 }}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  }

                  return null;
                }}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  );
};

export default ModalData;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    backgroundColor: 'white',
    padding: 20,
    elevation: 10,
    height: 600,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  modalSubtitle: {
    fontSize: 14,
    color: 'rgba(50, 46, 40, 1)',
    marginBottom: 16,
  },
  searchRow: {
    width: 340,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 80,
    elevation: 2,
    shadowColor: 'black',
    right: 3,
  },
  searchIcon: { width: 20, height: 20, tintColor: 'black', marginRight: 10 },
  modalInput: { flex: 1, fontSize: 14, color: 'black' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginVertical: 10 },
  recentItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  recentIcon: {
    width: 15,
    height: 14,
    tintColor: 'black',
    marginRight: 10,
    bottom: 5,
  },
  recentText: { fontSize: 14, color: 'black' },
  recentSub: { fontSize: 12, color: 'black', top: 3 },
  destItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  destText: { fontSize: 16, color: 'black' },
});
