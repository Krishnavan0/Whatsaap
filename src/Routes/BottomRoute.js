import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Call from '../Routes/CallRoute';
import ChatRoute from '../Routes/ChatRoute';
import UpdateRoute from '../Routes/UpdateRoute';
import Community from '../pages/Community/Community';
// import ChatIcon from 'react-native-vector-icons/MaterialIcons';
import CustomBottomTab from '../components/CustomBottomTab/CustomBottomTab';

const Tabs = createBottomTabNavigator();

const TabArr = [
  { route: 'Chats', label: 'Chats', iconType: 'MaterialIcons', activeIcon: 'chat-bubble', inActiveIcon: 'chat-bubble-outline', component: 'ChatRoute' },
  { route: 'Updates', label: 'Updates', iconType: 'Ionicons', activeIcon: 'albums', inActiveIcon: 'albums-outline', component: 'UpdateRoute' },
  { route: 'Communities', label: 'Communities', iconType: 'MaterialCommunityIcons', activeIcon: 'account-group', inActiveIcon: 'account-group-outline', component: 'Community' },
  { route: 'Calls', label: 'Calls', iconType: '', activeIcon: '', inActiveIcon: '', component: 'Call' },
];

const BottomRoute = () => {
  return (
    <Tabs.Navigator
      screenOptions={{
        animationEnabled: false,
        headerShown: false,
      }}
    //   initialRouteName="Chats"
    //   tabBar={props => <CustomBottomTab {...props}
    >
      {TabArr.map((item, index) => {
        console.log(item)
        return (
          <Tabs.Screen
            name={item.route}
            component={item.component}
            tabBar
            options={{
              tabBarIcon: ({ tintColor }) => (
                <Icon type={item.iconType} name="chat" size={25} color="#54656f" />
              ),
            }}
          />
        )
      })}


    </Tabs.Navigator>
  );
};

export default BottomRoute;