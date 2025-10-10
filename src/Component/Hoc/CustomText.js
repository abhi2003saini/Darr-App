import React from 'react';
import { Text  } from 'react-native';
import colors from '../../constant/colors';
import fonts from '../../constant/fonts/fonts'; 

const CustomText = ({
  children,
  fontFamily = fonts.regular,
  fontSize = 14,
  color = colors.black,
  marginTop = 0,
  numberOfLines,
  textAlign = 'left',
  lineHeight,
  fontWeight = 'normal',
   bottom,
   top,
   left,
  style, 
  ...props
}) => {
  return (
    <Text
      style={[
        { fontFamily, fontSize, color, marginTop, textAlign, lineHeight, fontWeight, bottom,top,left },
        style
      ]}
      numberOfLines={numberOfLines}
      {...props}
    >
      {children}
    </Text>
  );
};

export default CustomText;
