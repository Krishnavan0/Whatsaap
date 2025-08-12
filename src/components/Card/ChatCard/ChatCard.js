import React, { useContext } from 'react'
import { Text, View, Image, TouchableOpacity } from 'react-native'
import styles from './ChatCardStyle.js';
import {NavigationContext} from '@react-navigation/native';

const ChatCard = (props) => {
  const navigation = useContext(NavigationContext);
  return (
    <TouchableOpacity style={styles.chatcard} onPress={() => {
      navigation.navigate('ChatForm')}}>
      <View style={styles.chatcard_content}>
        <Image style={styles.sender_logo} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
        <View style={styles.sender_content}>
        <View style={styles.sender_text}>
          <Text style={styles.sender_name}>{props.name}</Text>
          <Text style={styles.sender_message}>{props.message}</Text>
        </View>
        <Text style={styles.sender_time}>{props.time}</Text>
      </View>
      </View>
    </TouchableOpacity>
  );
};

export default ChatCard;
