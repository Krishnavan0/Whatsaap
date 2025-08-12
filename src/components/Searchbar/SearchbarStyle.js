import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  searchbar: {
    width: width - 30,
    backgroundColor:'#F0F2F5',
    borderRadius:16,
    height: 38,
    marginHorizontal:'auto',
    marginVertical:10,
    paddingLeft:20,
    paddingRight: 0,
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    // borderColor: 'red',
    // borderWidth:1   
  },
  search:{
    width: width - 80,
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingRight:20,
  },
  search_icon:{
    position:'relative',
    left:-20
  }
});