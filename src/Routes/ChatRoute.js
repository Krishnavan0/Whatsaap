import { createStackNavigator } from '@react-navigation/stack';
import ChatList from '../pages/ChatList/ChatList';
import ChatForm from '../pages/ChatForm/ChatForm';



const ChatRoute = () => {
  const ChatStack = createStackNavigator();
  
  return (
    <ChatStack.Navigator
      screenOptions={{
        animationEnabled: false,
        headerShown: false,
       }}
      initialRouteName="ChatList">
      <ChatStack.Screen
        name="ChatList"
        component={ChatList}
        // options={{
        // }}
      />
      <ChatStack.Screen
        name="ChatForm"
        component={ChatForm}
        // options={{
        // }}
      />
    </ChatStack.Navigator>
  );
};

export default ChatRoute;