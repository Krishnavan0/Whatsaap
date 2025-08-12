import React, { useContext } from "react";
import {
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { NavigationContext } from "@react-navigation/native";
import styles from './NavbarMainStyle.js';
import Icon from 'react-native-vector-icons/Feather';
import ScanIcon from 'react-native-vector-icons/MaterialCommunityIcons';

const NavbarMain = ({ color = false, title = '', search = false }) => {
  const navigation = useContext(NavigationContext);

  const showTitleColor = () => {
    if (color == true) {
      return (
        <Text style={styles.nav_what_chat_title}>{title}</Text>
      );
    } else {
      return (
        <Text style={styles.nav_chat_title}>{title}</Text>
      );
    }
  };

  const showMenus = () => {
    if (search == true) {
      return (
        <View style={styles.nav_main_menu1}>
          <TouchableOpacity>
            <ScanIcon name="line-scan" size={19} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="camera" size={19} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="search" size={19} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="more-vertical" size={20} color="#000000" />
          </TouchableOpacity>
        </View>
      );
    } else {
      return (
        <View style={styles.nav_main_menu}>
          <TouchableOpacity>
            <ScanIcon name="line-scan" size={19} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="camera" size={19} color="#000000" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Icon name="more-vertical" size={20} color="#000000" />
          </TouchableOpacity>
        </View>
      );
    }
  };


  return (
    <View style={styles.navbar}>
      <View style={styles.nav}>
        {showTitleColor()}
        {showMenus()}
      </View>
    </View>
  )
}

export default NavbarMain;