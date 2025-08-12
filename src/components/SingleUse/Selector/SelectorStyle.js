import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  selector:{
    width: width - 30,
    marginHorizontal:'auto',
    marginVertical:10,
  },
  selector1: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 10,
  },
  selector_box: {
    height: 30,
    marginRight: 10,
    backgroundColor: '#F0F2F5',
    borderRadius: 16,
    paddingHorizontal:20,
    display: 'flex',
    justifyContent:'center',
  },
  selector_text: {
    color: '#54656F',
    fontSize: 16,
  },
  selector2: {
    display: 'flex',
    flexDirection: 'row',
  },
  selector_text_Ar:{
    color: '#54656F',
    fontSize: 20,
    marginLeft:15,
  }

});