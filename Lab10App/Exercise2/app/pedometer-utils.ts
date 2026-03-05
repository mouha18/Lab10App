import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Import Pedometer from expo-sensors
const Pedometer = require('expo-sensors').Pedometer;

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

export async function requestPedometerPermissions(): Promise<boolean> {
  const { status } = await Pedometer.requestPermissionsAsync();
  return status === 'granted';
}

export async function requestNotificationPermissions(): Promise<boolean> {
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
    console.log('Failed to get permissions for notifications');
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('step-goal', {
      name: 'Step Goal Achieved',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF庄庄庄',
    });
  }

  return true;
}

export async function sendGoalReachedNotification(steps: number, goal: number): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🎉 Goal Achieved!',
      body: `Congratulations! You've reached ${steps} steps!`,
      data: { screen: 'stats', steps, goal },
    },
    trigger: null,
  });
}

export function getStepCountSubscription(
  callback: (result: { steps: number }) => void
): { remove: () => void } {
  return Pedometer.watchStepCount(callback);
}

export async function getStepsToday(): Promise<number> {
  const isAvailable = await Pedometer.isAvailableAsync();
  if (!isAvailable) {
    console.log('Pedometer is not available on this device');
    return 0;
  }

  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  const result = await Pedometer.getStepCountAsync(startOfDay, now);
  return result.steps;
}

export async function isPedometerAvailable(): Promise<boolean> {
  try {
    return await Pedometer.isAvailableAsync();
  } catch {
    return false;
  }
}
