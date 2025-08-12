import { StyleSheet, Dimensions } from 'react-native';
const { width } = Dimensions.get('screen');

export default StyleSheet.create({
  bottomtab: {
    height: 80,
    width: '100%',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderColor: '#dedede',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    height: 52,
    //   backgroundColor: '#ff0000',
    // width: width - 30,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  tab: {
    borderColor: '#ff0000',
    // borderWidth: 1,
    flex:1
  },
  tab_text:{
    textAlign:'center',
    fontSize: 10,
  },
  tab_text1:{
    textAlign:'center',
    marginBottom:2,
    // width:58,
    // height: 31,
    // backgroundColor: '#E7FCE3',
    // borderRadius:16,

  }
});