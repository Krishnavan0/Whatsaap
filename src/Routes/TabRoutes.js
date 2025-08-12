import React from 'react';
import Call from './CallRoute';
import Chat from './ChatRoute';
import Update from './UpdateRoute';
import Community from '../pages/Community/Community';
import CallIcon from 'react-native-vector-icons/Ionicons';
import ChatIcon from 'react-native-vector-icons/MaterialIcons';
import ComIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import CustomBottomTab from '../components/CustomBottomTab/CustomBottomTab';
// import { View, Text } from 'react-native';

const Tabs = createBottomTabNavigator();

const TabRoute = () => {
  return (
    <Tabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#00e676',
        tabBarInactiveTintColor:'#54656f',
        animationEnabled: false,
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 70,
          // elevation:5,
          // width:'80%',
          // position:'absolute',
          // bottom:20,
          // borderRadius:10,
          // left:50,
          // backgroundColor:'#ffdefa'
        }
      }}
      initialRouteName="Chats"
    // tabBar={props => <CustomBottomTab {...props} />}
    >
      <Tabs.Screen
        name="Chats"
        component={Chat}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <ComIcon name={focused ? 'message-reply' : 'message-reply-outline'} size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Updates"
        component={Update}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <ChatIcon name="update" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Communities"
        component={Community}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <ComIcon name={focused ? 'account-group' : 'account-group-outline'} size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Calls"
        component={Call}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <CallIcon name={focused ? 'call' : 'call-outline'} size={28} color={color} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
};

export default TabRoute;