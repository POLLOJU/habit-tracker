import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit } from '../types/Habit';

const KEY = '@habits';

export const getHabits = async (): Promise<Habit[]> => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveHabits = async (habits: Habit[]) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(habits));
};
