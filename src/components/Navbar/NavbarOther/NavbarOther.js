import React, {useContext} from "react";
import {
  TouchableOpacity,
  Text,
  View,
} from 'react-native';
import { NavigationContext } from "@react-navigation/native";
import styles from './NavbarOtherStyle.js';

const NavbarOther = ({ backButton = false, noButtonRight = true, heading = "" }) => {
  const navigation = useContext(NavigationContext);
  const showBackButton = () => {
    if (backButton) {
      return (
        <View style={styles.back_head}>
          <TouchableOpacity onPress={navigation.goBack}>
            {/* <BackArrow name="arrow-back" size={24} color="#333333" /> */}
          </TouchableOpacity>
          <Text style={styles.nav_heading}>{heading}</Text>
        </View>
      );
    } else {
      return (
        <Text style={styles.nav_heading}>{heading}</Text>
      )
    };
  }
}

export default NavbarOther;