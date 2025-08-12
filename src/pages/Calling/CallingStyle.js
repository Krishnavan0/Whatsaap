import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  calling_home: {
    backgroundColor: '#ffffff',
    width: width,
    height: height,
  },
  sender_img: {
    width: 150,
    height: 150,
    borderRadius: 90,
    marginHorizontal:'auto',
  }
});