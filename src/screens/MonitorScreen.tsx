import { View, Button } from 'react-native';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { getHabits, saveHabits } from '../utils/storage';
import ProgressChart from '../components/ProgressChart';
import { Habit } from '../types/Habit';

export default function MonitorScreen({ route }: any) {
  const { habitId } = route.params;
  const [habit, setHabit] = useState<Habit | null>(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const habits = await getHabits();
    const found = habits.find(h => h.id === habitId) || null;
    setHabit(found);
  };
  

  const markDone = async () => {
    if (!habit) return;

    habit.progress.push({
      date: dayjs().format('YYYY-MM-DD'),
      completed: true,
    });

    const habits = await getHabits();
    const updated = habits.map(h => (h.id === habit.id ? habit : h));
    await saveHabits(updated);
    setHabit({ ...habit });
  };

  if (!habit) return null;

  return (
    <View>
      <ProgressChart progress={habit.progress} />
      <Button title="Mark as Done" onPress={markDone} />
    </View>
  );
}
