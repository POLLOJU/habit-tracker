import { View, TextInput, Button } from 'react-native';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getHabits, saveHabits } from '../utils/storage';
import { scheduleAlarm, requestPermission } from '../utils/notifications';

export default function CreateHabitScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [habitTime, setHabitTime] = useState('18:00');
  const [alarmTime, setAlarmTime] = useState('16:00');

  useEffect(() => {
    requestPermission();
  }, []);

  const save = async () => {
    const alarmDate = dayjs().hour(16).minute(0).toDate();
    await scheduleAlarm(name, alarmDate);

    const habits = await getHabits();
    habits.push({
      id: Date.now().toString(),
      name,
      habitTime,
      alarmTime,
      progress: [],
    });

    await saveHabits(habits);
    navigation.goBack();
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Habit name" value={name} onChangeText={setName} />
      <TextInput placeholder="Habit time (18:00)" value={habitTime} onChangeText={setHabitTime} />
      <TextInput placeholder="Alarm time (16:00)" value={alarmTime} onChangeText={setAlarmTime} />
      <Button title="Save Habit" onPress={save} />
    </View>
  );
}
