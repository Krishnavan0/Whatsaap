import React, { useContext } from 'react'
import { Text, View, Image, TouchableOpacity } from 'react-native'
import { NavigationContext } from '@react-navigation/native';
import styles from './CallInfoCardStyle.js';
import CallIcon from 'react-native-vector-icons/Ionicons';
import VideoIcon from 'react-native-vector-icons/MaterialCommunityIcons';

const CallInfoCard = (props) => {
  const navigation = useContext(NavigationContext);
  return (
    <View style={styles.callinfocard}>
      <View style={styles.callinfocard_content}>
        <Image style={styles.sender_logo} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
        <View style={styles.sender_content}>
          <View style={styles.sender_text}>
            <Text style={styles.sender_name}>{props.name}</Text>
            <Text style={styles.sender_message}>{props.status}</Text>
          </View>
          <View style={styles.sender_icon}>
            <TouchableOpacity onPress={() => {
              navigation.navigate('Calling')
            }}>
              <CallIcon name="call-outline" size={22} color="#54656f" />
            </TouchableOpacity>
            <TouchableOpacity>
              <VideoIcon name="video-outline" size={25} color="#54656f" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CallInfoCard;