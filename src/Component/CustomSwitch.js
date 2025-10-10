import React, { useState } from "react";
import { TouchableOpacity, View, StyleSheet, Animated } from "react-native";

const CustomSwitch = ({ value = false, onChange }) => {
  const [isOn, setIsOn] = useState(value);
  console.log(isOn);
  const translateX = new Animated.Value(isOn ? 20 : 0); 
  const toggleSwitch = () => {
    const newValue = !isOn;
    setIsOn(newValue);

    Animated.timing(translateX, {
      toValue: newValue ? 20 : 0, 
      duration: 200,
      useNativeDriver: true,
    }).start();

    if (onChange) onChange(newValue);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={toggleSwitch}
      style={[
        styles.switchContainer,
        { borderColor: isOn ? "rgba(217, 217, 217, 1)" : "rgba(217, 217, 217, 1)" },
      ]}
    >
      <Animated.View
        style={[
          styles.knob,
          {
            backgroundColor: isOn ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 1)",
            transform: [{ translateX }],
          },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  switchContainer: {
    width: 60,
    height: 38,
    borderRadius: 80,
    borderWidth: 1.5,
    padding: 2,
    justifyContent: "center",
    backgroundColor: "rgba(217, 217, 217, 1)",
  },
  knob: {
    width: 32,
    height: 32,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
});

export default CustomSwitch;
