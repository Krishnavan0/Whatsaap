import React from 'react';
import {View, Text} from 'react-native';
import {styles} from './ButtonStyle';

const BtnRounded = ({
  title = title,
  width = 100,
  height = 30,
  bgColor = '#bbb',
  textColor = '#000',
  edgecurv = 0,
}) => {
  return (
    <View
      style={{
        ...{
          width: width,
          height: height,
          backgroundColor: bgColor,
          borderRadius: edgecurv,
        },
        ...styles.container,
      }}>
      <Text style={{...styles.text, ...{color: textColor}}}>{title}</Text>
    </View>
  );
};

export default BtnRounded;
