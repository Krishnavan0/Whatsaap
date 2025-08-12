import { createStackNavigator } from '@react-navigation/stack';
import Call from '../pages/Call/Call';
import CallInfo from '../pages/CallInfo/CallInfo';
import Calling from '../pages/Calling/Calling';

const CallStack = createStackNavigator();

const CallRoute = () => {
  return (
    <CallStack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: false,
      }}
      initialRouteName="call">
      <CallStack.Screen
        name="call"
        component={Call}
      />
      <CallStack.Screen
        name="CallInfo"
        component={CallInfo}
      />
      <CallStack.Screen
        name="Calling"
        component={Calling}
      />
    </CallStack.Navigator>
  );
};

export default CallRoute;