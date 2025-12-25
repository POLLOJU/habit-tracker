import * as Notifications from 'expo-notifications';

export const requestPermission = async () => {
  await Notifications.requestPermissionsAsync();
};

export const scheduleAlarm = async (
  habitName: string,
  triggerDate: Date
) => {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Habit Reminder',
      body: `Prepare for ${habitName}`,
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: triggerDate,
    },
  });
};

