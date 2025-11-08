import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, Alert, Dimensions,TouchableWithoutFeedback } from 'react-native'
import ModalData from '../Screen/ModalData';
import ChooseProperty from '../Screen/ChooseProperty';
import ReservationDate from '../Screen/ReservationDate';
import Numberguest from '../Screen/Numberguest';
import images from '../constant/Image/images';
import colors from '../constant/colors';
// import fonts from '../constant/fonts/fonts';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const SearchModal = ({}) => {
      const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [numberguest, setNumberguest] = useState(false);
  const {t} = useTranslation();

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;
  const isAnyOpen = isModalVisible || modalVisible || showReservationModal || numberguest;

  return (
    <View style={{ backgroundColor: colors.white, paddingVertical: 10 }}>
            <View style={styles.textinput}>
              <View style={{ position: 'absolute' }}>
                <Image
                  source={images.newsearch}
                  style={{ width: 26, height: 26, top: 20, left: 20 }}
                />
              </View>
              <TextInput
                placeholder={t("whereto")}
                placeholderTextColor="#000"
                style={{
                  fontWeight: '600',
                  fontSize: 18,
                  left: 60,
                  top: 12,
                  color: colors.black,
                }}
              />
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderWidth: 1,
                  borderRadius: 50,
                  left: 280,
                  bottom: 31,
                  borderColor: colors.bgr,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <TouchableOpacity onPress={() => setIsModalVisible(true)}>
                  <Image
                    source={images.two}
                    style={{ width: 16, height: 18 }}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {isAnyOpen && (
              <TouchableWithoutFeedback
                onPress={() => {
                  if (numberguest) {
                    setNumberguest(false);
                    setShowReservationModal(true);
                  } else if (showReservationModal) {
                    setShowReservationModal(false);
                    setModalVisible(true);
                  } else if (modalVisible) {
                    setModalVisible(false);
                    setIsModalVisible(true);
                  } else {
                    setIsModalVisible(false);
                  }
                }}
              >
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: screenWidth,
                    height: screenHeight,
                    backgroundColor: 'transparent',
                  }}
                />
              </TouchableWithoutFeedback>
            )}

            <ModalData
              visible={isModalVisible}
              onClose={() => setIsModalVisible(false)}
              onDestinationSelect={() => {
                setIsModalVisible(false);
                setModalVisible(true);
              }}
            />
            <ChooseProperty
              visible={modalVisible}
              onClose={() => {
                setModalVisible(false);
                setIsModalVisible(true);
              }}
              onContinue={() => {
                setModalVisible(false);
                setShowReservationModal(true);
              }}
            />
            <ReservationDate
              visible={showReservationModal}
              onGoBack={() => {
                setShowReservationModal(false);
                setModalVisible(true);
              }}
              onContinue={() => {
                setShowReservationModal(false);
                setNumberguest(true);
              }}
            />

            <Numberguest
              visible={numberguest}
              onClose={() => {
                setNumberguest(false);
                setShowReservationModal(true);
              }}
              handleApply={() => {
                setNumberguest(false);
                Alert.alert('adfk');
              }}
            />
          </View>          
  )
}

export default SearchModal

const styles = StyleSheet.create({
      textinput: {
        width: 350,
        height: 65,
        marginHorizontal: 16,
        backgroundColor: colors.white,
        borderRadius: 80,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
        marginTop: 10,
      },
})
