import React from 'react';
import { Text, View, ScrollView,SafeAreaView } from 'react-native';
import styles from './ChatFormStyle.js';

const ChatForm = () => {
  return (
    <ScrollView style={styles.chatform_home}>
      <SafeAreaView>
        <View>
          <Text>Chat Form</Text>
        </View>
      </SafeAreaView>
    </ScrollView>
  )
}

export default ChatForm;