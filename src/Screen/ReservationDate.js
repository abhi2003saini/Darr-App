import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
const ReservationDate = ({ visible, onGoBack, onContinue }) => {
  const [selectedTab, setSelectedTab] = useState('6 hours');
  const [selectedTime, setSelectedTime] = useState('13:00 PM-19:00 PM');
  const [selectedDates, setSelectedDates] = useState([7, 8]);
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const tabs = ['6 hours', '10 hours', 'Dates', 'Months'];
  const times = ['13:00 PM-19:00 PM', '21:00 PM-03:00 AM', '05:00 AM-11:00 AM'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const toggleDate = (day) => {
    if (selectedDates.includes(day)) {
      setSelectedDates(selectedDates.filter(d => d !== day));
    } else {
      setSelectedDates([...selectedDates, day]);
    }
  };
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };
  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  const monthNames = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December'
  ];
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
                    <View style={styles.header}>
            <TouchableOpacity onPress={onGoBack}>
              <Image
                source={require('../assets/images/Back.png')}
                style={{ width: 10, height: 18, right: 5 }}
              />
            </TouchableOpacity>
            <Text style={styles.title}>Choose reservation date</Text>
          </View>
          <View style={{ flexDirection: 'column' }}>
            <Text style={styles.subTitle}>Riyadh · Villas & Apartments</Text>
            <Text style={{ fontSize: 14, color: '#555', left: 20 }}>
              From 07 - 08 {monthNames[currentMonth]} {currentYear} (1 night)
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.tabRow}>
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.tabBtn, selectedTab === tab && styles.activeTabBtn]}
                onPress={() => setSelectedTab(tab)}
              >
                <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.timeRow}>
            {times.map((time, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.timeBtn, selectedTime === time && styles.activeTimeBtn]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, selectedTime === time && styles.activeTimeText]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.dayRow}>
            {days.map((day, i) => (
              <Text key={i} style={styles.dayText}>{day}</Text>
            ))}
          </View>
          <ScrollView>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
              <TouchableOpacity onPress={goToPreviousMonth}>
                <Image source={require('../assets/images/Back.png')} style={{ width: 11, height: 20 }} />
              </TouchableOpacity>
              <Text style={styles.calendarTitle}>
                {monthNames[currentMonth]} {currentYear}
              </Text>
              <TouchableOpacity onPress={goToNextMonth}>
                <Image source={require('../assets/images/oo.png')} style={{ width: 11, height: 20 }} />
              </TouchableOpacity>
            </View>
            <View style={styles.calendar}>
              {monthDays.map(day => {
                const isSelected = selectedDates.includes(day);
                const isToday =
                  day === today.getDate() &&
                  currentMonth === today.getMonth() &&
                  currentYear === today.getFullYear();
                return (
                  <TouchableOpacity
                    key={day}
                    style={[styles.dayCell, isSelected && styles.selectedDayCell]}
                    onPress={() => toggleDate(day)}
                  >
                    <Text
                      style={[
                        styles.dayNumber,
                        isSelected && styles.selectedDayText,
                        isToday && !isSelected && { color: 'blue', fontWeight: '700' },
                      ]}
                    >    
                      {day}
                    </Text>
        </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetBtn} onPress={() => setSelectedDates([])}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.continueBtn} onPress={onContinue}>
              <Text style={styles.continueText}>Continue</Text>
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
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: '82%',
  },

  header: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#000', left: 10 },
  subTitle: {
    fontSize: 14,
    color: '#555',
    marginVertical: 5,
    left: 20,
    flexDirection: 'column',
  },
  divider: { height: 1, backgroundColor: '#ddd', marginVertical: 10 },

  tabRow: {
    flexDirection: 'row',
    marginVertical: 10,
    backgroundColor: 'rgba(244, 244, 244, 1)',
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 20,
  },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 15, marginRight: 10, },
  activeTabBtn: { backgroundColor: 'rgba(218, 71, 38, 1)', borderRadius: 20 },
  tabText: { fontSize: 14, color: '#333', fontWeight: '600' },
  activeTabText: { color: '#fff', fontWeight: '600' },

  timeRow: { flexDirection: 'row', marginBottom: 15 },
  timeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#f2f2f2',
    marginRight: 1,
  },
  activeTimeBtn: { backgroundColor: 'rgba(218, 71, 38, 1)' },
  timeText: { fontSize: 12, color: '#333' },
  activeTimeText: { color: '#fff', fontWeight: '600' },

  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
    backgroundColor: 'rgba(244, 244, 244, 1)',
    height: 54,
    borderRadius: 5,
  },
  dayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: '#444',
    top: 20,
    fontWeight: '500',
  },

  calendarTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
    textAlign: 'center',
  },

  calendar: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 2,
    padding:10
  },
  selectedDayCell: { backgroundColor: 'rgba(218, 71, 38, 1)', borderRadius: 8 },
  dayNumber: { fontSize: 14, color: '#000' },
  selectedDayText: { color: '#fff', fontWeight: '600' },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  resetBtn: {
    borderWidth: 1,
    borderColor: 'rgba(218, 71, 38, 1)',
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { color: 'rgba(218, 71, 38, 1)',
     fontSize: 16, fontWeight: '600' },
  continueBtn: {
    backgroundColor: 'rgba(218, 71, 38, 1)',
    borderRadius: 30,
    width: 170,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default ReservationDate;







