import { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { 
  requestPedometerPermissions, 
  requestNotificationPermissions,
  getStepCountSubscription,
  sendGoalReachedNotification,
  isPedometerAvailable
} from '../pedometer-utils';

export default function HomeScreen() {
  const [dailyGoal, setDailyGoal] = useState('10000');
  const [currentSteps, setCurrentSteps] = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const [pedometerAvailable, setPedometerAvailable] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState(false);
  const [goalReached, setGoalReached] = useState(false);
  const subscriptionRef = useRef<{ remove: () => void } | null>(null);
  const goalReachedRef = useRef(false);

  useEffect(() => {
    checkPermissions();
    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.remove();
      }
    };
  }, []);

  const checkPermissions = async () => {
    const pedometerGranted = await requestPedometerPermissions();
    const notificationGranted = await requestNotificationPermissions();
    
    setNotificationPermission(notificationGranted);
    
    // Check availability
    const available = await isPedometerAvailable();
    setPedometerAvailable(available);
  };

  const startTracking = async () => {
    if (!pedometerAvailable) {
      Alert.alert('Unavailable', 'Pedometer is not available on this device.');
      return;
    }

    const goal = parseInt(dailyGoal, 10);
    if (isNaN(goal) || goal < 1) {
      Alert.alert('Invalid Goal', 'Please enter a valid step goal.');
      return;
    }

    setIsTracking(true);
    setGoalReached(false);
    goalReachedRef.current = false;

    subscriptionRef.current = getStepCountSubscription((result: { steps: number }) => {
      setCurrentSteps(result.steps);
      
      // Check if goal reached
      if (result.steps >= goal && !goalReachedRef.current) {
        goalReachedRef.current = true;
        setGoalReached(true);
        
        if (notificationPermission) {
          sendGoalReachedNotification(result.steps, goal);
        }
        
        Alert.alert(
          '🎉 Goal Achieved!',
          `Congratulations! You've reached ${result.steps} steps!`,
          [{ text: 'View Stats', onPress: () => {} }]
        );
      }
    });
  };

  const stopTracking = () => {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
    setIsTracking(false);
  };

  const progress = parseInt(dailyGoal, 10) > 0 
    ? Math.min((currentSteps / parseInt(dailyGoal, 10)) * 100, 100)
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👟 Step Counter</Text>
      <Text style={styles.subtitle}>Track your daily steps and reach your goals!</Text>
      
      <View style={styles.card}>
        <View style={styles.stepsContainer}>
          <Text style={styles.stepsNumber}>{currentSteps.toLocaleString()}</Text>
          <Text style={styles.stepsLabel}>steps today</Text>
        </View>
        
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{progress.toFixed(1)}% of goal</Text>
        
        <View style={styles.goalContainer}>
          <Text style={styles.goalLabel}>Daily Goal</Text>
          <TextInput
            style={styles.goalInput}
            value={dailyGoal}
            onChangeText={setDailyGoal}
            keyboardType="numeric"
            placeholder="Enter goal"
            editable={!isTracking}
          />
        </View>
        
        {!pedometerAvailable && (
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              ⚠️ Pedometer is not available on this device
            </Text>
          </View>
        )}
        
        {!notificationPermission && (
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              ⚠️ Enable notifications to receive goal alerts
            </Text>
          </View>
        )}
        
        {goalReached && (
          <View style={styles.success}>
            <Text style={styles.successText}>🎉 Goal Reached!</Text>
          </View>
        )}
        
        <TouchableOpacity
          style={[styles.button, isTracking ? styles.stopButton : styles.startButton]}
          onPress={isTracking ? stopTracking : startTracking}
          disabled={!pedometerAvailable}
        >
          <Text style={styles.buttonText}>
            {isTracking ? '⏹ Stop Tracking' : '▶️ Start Tracking'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.info}>
        <Text style={styles.infoTitle}>How it works:</Text>
        <Text style={styles.infoText}>• Set your daily step goal</Text>
        <Text style={styles.infoText}>• Start tracking to count your steps</Text>
        <Text style={styles.infoText}>• Get notified when you reach your goal</Text>
        <Text style={styles.infoText}>• Tap the notification for detailed stats</Text>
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
  stepsContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  stepsNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  stepsLabel: {
    fontSize: 16,
    color: '#666',
  },
  progressBarContainer: {
    height: 20,
    backgroundColor: '#E5E5EA',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#34C759',
    borderRadius: 10,
  },
  progressText: {
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  goalContainer: {
    marginBottom: 15,
  },
  goalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  goalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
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
  success: {
    backgroundColor: '#D4EDDA',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  successText: {
    color: '#155724',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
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
