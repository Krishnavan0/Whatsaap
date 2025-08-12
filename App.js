/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import 'react-native-gesture-handler';
import React from 'react';
// import axios from 'axios';
// import Chat from './src/pages/ChatList/ChatList';
// import {LogBox} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import TabRoute from './src/Routes/TabRoutes';



const App = () => {
  // LogBox.ignoreAllLogs();
  return (
    <NavigationContainer>
      <TabRoute/>
    </NavigationContainer>
  );
}

export default App;
