import { View, Text, Button } from 'react-native';
import { Habit } from '../types/Habit';

export default function HabitItem({
  habit,
  onDelete,
  onMonitor,
}: {
  habit: Habit;
  onDelete: (id: string) => void;
  onMonitor: () => void;
}) {
  return (
    <View style={{ marginVertical: 8 }}>
      <Text>{habit.name}</Text>
      <Text>Time: {habit.habitTime}</Text>
      <Button title="Monitor" onPress={onMonitor} />
      <Button title="Delete" onPress={() => onDelete(habit.id)} />
    </View>
  );
}
