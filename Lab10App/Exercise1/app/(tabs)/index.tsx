import { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { requestPermissions, scheduleWaterReminder, cancelAllReminders } from '../notification-utils';

export default function HomeScreen() {
  const [interval, setInterval] = useState('60');
  const [isActive, setIsActive] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    const granted = await requestPermissions();
    setPermissionGranted(granted);
  };

  const handleStartReminder = async () => {
    if (!permissionGranted) {
      Alert.alert('Permission Required', 'Please grant notification permissions first.');
      return;
    }

    const minutes = parseInt(interval, 10);
    if (isNaN(minutes) || minutes < 1) {
      Alert.alert('Invalid Input', 'Please enter a valid number of minutes.');
      return;
    }

    try {
      await scheduleWaterReminder(minutes);
      setIsActive(true);
      Alert.alert('Reminder Set', `You will be reminded to drink water every ${minutes} minutes.`);
    } catch (error) {
      console.error('Error scheduling notification:', error);
      Alert.alert('Error', 'Failed to set reminder. Please try again.');
    }
  };

  const handleStopReminder = async () => {
    try {
      await cancelAllReminders();
      setIsActive(false);
      Alert.alert('Reminder Cancelled', 'Water reminder has been stopped.');
    } catch (error) {
      console.error('Error cancelling notification:', error);
      Alert.alert('Error', 'Failed to cancel reminder. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💧 Water Reminder</Text>
      <Text style={styles.subtitle}>Stay hydrated throughout the day!</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Reminder Interval (minutes)</Text>
        <TextInput
          style={styles.input}
          value={interval}
          onChangeText={setInterval}
          keyboardType="numeric"
          placeholder="Enter minutes"
          editable={!isActive}
        />
        
        {!permissionGranted && (
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              ⚠️ Notification permissions not granted. Please enable in settings.
            </Text>
          </View>
        )}
        
        <TouchableOpacity
          style={[styles.button, isActive ? styles.stopButton : styles.startButton]}
          onPress={isActive ? handleStopReminder : handleStartReminder}
        >
          <Text style={styles.buttonText}>
            {isActive ? '⏹ Stop Reminder' : '▶️ Start Reminder'}
          </Text>
        </TouchableOpacity>
        
        {isActive && (
          <Text style={styles.status}>✅ Reminder is active</Text>
        )}
      </View>
      
      <View style={styles.info}>
        <Text style={styles.infoTitle}>How it works:</Text>
        <Text style={styles.infoText}>• Set your preferred reminder interval</Text>
        <Text style={styles.infoText}>• Click Start to begin receiving reminders</Text>
        <Text style={styles.infoText}>• You'll receive notifications even when the app is in background</Text>
        <Text style={styles.infoText}>• Tap the notification to see your reminder details</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
    backgroundColor: '#fafafa',
  },
  warning: {
    backgroundColor: '#FFF3CD',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  warningText: {
    color: '#856404',
    fontSize: 14,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  startButton: {
    backgroundColor: '#007AFF',
  },
  stopButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  status: {
    textAlign: 'center',
    marginTop: 15,
    color: '#34C759',
    fontWeight: '600',
  },
  info: {
    marginTop: 30,
    padding: 15,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
});
