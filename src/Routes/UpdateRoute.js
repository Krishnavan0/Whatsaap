import { createStackNavigator } from '@react-navigation/stack';
import Update from '../pages/Update/Update';

const UpdateStack = createStackNavigator();

const UpdateRoute = () => {
  return (
    <UpdateStack.Navigator
      screenOptions={{ 
        animationEnabled: false,
        headerShown: false,
      }}
      initialRouteName="update">
      <UpdateStack.Screen
        name="update"
        component={Update}
        // options={{
        // }}
      />
    </UpdateStack.Navigator>
  );
};

export default UpdateRoute;