import React, { useContext } from 'react'
import { Text, View, Image, TouchableOpacity } from 'react-native'
import styles from './CallCardStyle.js';
import { NavigationContext } from '@react-navigation/native';
import CallIcon from 'react-native-vector-icons/Ionicons';

const CallCard = (props) => {
  const navigation = useContext(NavigationContext);
  return (
    <TouchableOpacity style={styles.callcard} onPress={() => {
      navigation.navigate('CallInfo')
    }}>
      <View style={styles.callcard_content}>
        <Image style={styles.sender_logo} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
        <View style={styles.sender_content}>
          <View style={styles.sender_text}>
            <Text style={styles.sender_name}>{props.name}</Text>
            <Text style={styles.sender_message}>{props.time}</Text>
          </View>
          <CallIcon name="call-outline" size={25} color="#54656f" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default CallCard;