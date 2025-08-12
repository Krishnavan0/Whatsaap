import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  callinfocard: {
    width: width,
    height: 67,
    alignItems: 'center',
    // backgroundColor: '#BDBDBD',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    marginHorizontal: 'auto',
    borderBottomColor:'#eee',
    borderTopColor:'#eee',
    borderRightColor:'transparent',
    borderLeftColor:'transparent',
    borderWidth:1,
  },
  callinfocard_content: {
    display: 'flex',
    flexDirection: 'row',
    // width: width - 30,
    height: 50,
  },
  sender_content:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width - 30 - 50 -10,
    alignItems:'center'
  },
  sender_logo:{
    width:50,
    height:50,
    borderRadius:30,
    marginRight: 15,
  },
  sender_name: {
    color: '#111B21',
    fontSize: 19,
    fontWeight: '400',
  },
  sender_message: {
    color: '#667781',
    fontSize: 15,
    fontWeight: '400',
  },
  sender_icon:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent:'space-between',
    width: 60
  }
});