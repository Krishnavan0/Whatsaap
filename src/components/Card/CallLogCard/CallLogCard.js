import React, { useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { NavigationContext } from '@react-navigation/native';
import styles from './CallLogCardStyle.js';
import ArrowIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import CallIcon from 'react-native-vector-icons/Ionicons';

const CallLogCard = () => {
  const navigation = useContext(NavigationContext);
  return (
    <TouchableOpacity style={styles.calllogcard} onPress={() => {
      navigation.navigate('Calling')
    }}>
      <View style={styles.calllogcard_content}>
        {/* <Image style={styles.sender_logo} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} /> */}
        <ArrowIcon name="arrow-top-right" size={35} color="#25d366" />
        <View style={styles.calllog_text}>
          <View style={styles.sender_contact}>
            <Text style={styles.calllog_call}>Outgoing</Text>
            <View style={styles.calllog_time}>
              <CallIcon name="call-outline" size={13} color="#54656f" />
              <Text style={styles.calllog_time_text}>9:15 am</Text>
            </View>
          </View>
          <View style={styles.calllog_duration}>
            <Text style={styles.calllog_duration_text}>14:38</Text>
            <Text style={styles.calllog_duration_text}>3.34 MB</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
};

export default CallLogCard;
