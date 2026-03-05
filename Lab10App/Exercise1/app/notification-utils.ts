import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    console.log('Must use physical device for Push Notifications');
    return false;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Failed to get push token for notifications');
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('water-reminder', {
      name: 'Water Reminder',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF庄庄庄',
    });
  }

  return true;
}

export async function scheduleWaterReminder(intervalMinutes: number = 60): Promise<string | null> {
  // Cancel any existing reminders first
  await Notifications.cancelAllScheduledNotificationsAsync();

  const trigger: Notifications.NotificationTriggerInput = {
    type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
    seconds: intervalMinutes * 60,
  };

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: '💧 Time to Drink Water!',
      body: 'Stay hydrated! Tap to open your reminder.',
      data: { screen: 'reminder', message: 'Water reminder triggered!' },
    },
    trigger,
  });

  return notificationId;
}

export async function cancelAllReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
