import { View, Text, Linking, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import styles from './CustomBottomTabStyle';
import ChatIcon from 'react-native-vector-icons/MaterialIcons';
import CallIcon from 'react-native-vector-icons/Ionicons';

const CustomBottomTab = props => {
  return (
    <View style={styles.bottomtab}>
      <View style={styles.bottom}>
      <TouchableOpacity style={styles.tab} onPress={() => {
              props.navigation.navigate('Chats');
            }}>
      <ChatIcon name="chat" size={20} color="#54656f" style={styles.tab_text1} />
      <Text style={styles.tab_text}>Chats</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tab} onPress={() => {
              props.navigation.navigate('Updates');
            }}>
      <ChatIcon name="update" size={20} color="#54656f" style={styles.tab_text1}/>
      <Text style={styles.tab_text}>Updates</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tab} onPress={() => {
              props.navigation.navigate('Communities');
            }}>
      <ChatIcon name="groups" size={20} color="#54656f" style={styles.tab_text1}/>
      <Text style={styles.tab_text}>Communities</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tab} onPress={() => {
              props.navigation.navigate('Calls');
            }}>
      <CallIcon name="call-outline" size={20} color="#54656f" style={styles.tab_text1}/>
      <Text style={styles.tab_text}>Calls</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomBottomTab;