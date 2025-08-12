import React from 'react'
import { Text, View, ScrollView, SafeAreaView, ImageBackground, Image } from 'react-native'
import styles from './CallingStyle.js';

const Calling = () => {
  return (
    <ScrollView style={styles.calling_home}>
      <SafeAreaView>
        <ImageBackground source={{ uri: 'https://i.pinimg.com/736x/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg' }} resizeMode="cover"  style={styles.calling_home}>
          <View style={styles}>
            <Text style={styles}>Hallo Damp</Text>
            <Image style={styles.sender_img} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
          </View>
        </ImageBackground>
      </SafeAreaView>
    </ScrollView>
  )
}

export default Calling;
