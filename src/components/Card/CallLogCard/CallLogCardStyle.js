import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  calllogcard: {
    width: width,
    height: 67,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  //   borderColor:'red',
  //   borderWidth:1,
  },
  calllogcard_content: {
    display: 'flex',
    flexDirection: 'row',
    height: 50,
    width: width -30,
    marginHorizontal:'auto',
    alignContent:'center',
    alignItems:'center',
    // borderColor:'red',
    // borderWidth:1,
  },
  sender_logo:{
    width:45,
    height:45,
    borderRadius:30,
    marginRight: 15,
  },
  calllog_text:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent:'space-between',
    width: width - 30 - 35,
    alignItems:'center'
  },
  calllog_call:{
    color: '#111B21',
    fontSize: 19,
    fontWeight: '400',
  },
  calllog_time:{
    display: 'flex',
    flexDirection: 'row',
    alignItems:'center'

  },
  sender_contact:{
    display: 'flex',
    // flexDirection: 'row',
    marginLeft:15
  },
  calllog_time_text:{
    color: '#667781',
    fontSize: 16,
    fontWeight: '400',
  },
  calllog_duration:{
    // borderColor:'red',
    // borderWidth:1,
  },
  calllog_duration_text:{
    textAlign:'right',
  }
});