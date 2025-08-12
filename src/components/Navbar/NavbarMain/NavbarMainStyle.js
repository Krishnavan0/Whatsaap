import { StyleSheet, Dimensions } from 'react-native';
const { width, height } = Dimensions.get('screen');

export default StyleSheet.create({
  navbar: {
    width: width,
    height: 55,
    alignItems: 'center',
    backgroundColor:'#ffffff'
    // position: 'static',
    // top: 0,
    // borderColor: 'red',
    // borderWidth:1
  },
  nav: {
    flexDirection: 'row',
    width: width - 30,
    height: 29,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10
  },
  nav_what_chat_title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#00D757'
  },
  nav_chat_title: {
    fontSize: 22,
    fontWeight: '400',
    color: '#111B21'
  },
  nav_main_menu: {
    width: 93,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nav_main_menu1: {
    width: 120,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});