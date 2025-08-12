import React from 'react'
import { Text, View, TouchableOpacity } from 'react-native';
import styles from './SelectorStyle.js';
import Icon from 'react-native-vector-icons/Ionicons';

const Selector = () => {
  return (
    <View style={styles.selector}>
      <View style={styles.selector1}>
        <TouchableOpacity style={styles.selector_box}>
          <Text style={styles.selector_text}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.selector_box}>
          <Text style={styles.selector_text}>Unread</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.selector_box}>
          <Text style={styles.selector_text}>Favorites</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.selector_box}>
          <Text style={styles.selector_text}>Group</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.selector2}>
        <Icon name="archive-outline" size={22} color="#54656F" style={{marginLeft:15,}}/>
        <Text style={styles.selector_text_Ar}>Archived</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Selector;
