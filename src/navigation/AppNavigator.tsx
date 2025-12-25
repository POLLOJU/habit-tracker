import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import CreateHabitScreen from '../screens/CreateHabitScreen';
import MonitorScreen from '../screens/MonitorScreen';

export type RootStackParamList = {
  Home: undefined;
  CreateHabit: undefined;
  Monitor: { habitId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="CreateHabit" component={CreateHabitScreen} />
      <Stack.Screen name="Monitor" component={MonitorScreen} />
    </Stack.Navigator>
  );
}
