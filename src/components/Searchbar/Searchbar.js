import React from "react";
import {
  Text,
  View,
  //   TextInput
} from 'react-native';
import styles from './SearchbarStyle.js';
import { TextInput } from "react-native-gesture-handler";
import Icon from 'react-native-vector-icons/Feather';

const Searchbar = () => {
  return (
    <View style={styles.searchbar}>
      <View style={styles.search}>
        <TextInput placeholder="Search" />
      </View>
      <Icon name="search" size={19} color="#000000" style={styles.search_icon} />
    </View>
  )
}

export default Searchbar;