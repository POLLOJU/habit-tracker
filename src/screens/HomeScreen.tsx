import { View, Text, FlatList, Button } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { getHabits, saveHabits } from '../utils/storage';
import HabitItem from '../components/HabitItem';
import { Habit } from '../types/Habit';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [habits, setHabits] = useState<Habit[]>([]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const load = async () => {
    setHabits(await getHabits());
  };

  const deleteHabit = async (id: string) => {
    const updated = habits.filter(h => h.id !== id);
    await saveHabits(updated);
    setHabits(updated);
  };

  return (
    <View style={{ padding: 16 }}>
      <Button title="Create Habit" onPress={() => navigation.navigate('CreateHabit')} />
      <FlatList
        data={habits}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <HabitItem
            habit={item}
            onDelete={deleteHabit}
            onMonitor={() => navigation.navigate('Monitor', { habitId: item.id })}
          />
        )}
      />
    </View>
  );
}
