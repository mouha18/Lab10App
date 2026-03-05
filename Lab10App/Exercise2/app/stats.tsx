import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function StatsScreen() {
  const params = useLocalSearchParams();
  const steps = parseInt(params.steps as string || '0', 10);
  const goal = parseInt(params.goal as string || '0', 10);
  const progress = goal > 0 ? Math.min((steps / goal) * 100, 100) : 0;
  
  // Calculate additional stats
  const distanceKm = (steps * 0.0008).toFixed(2); // Average stride length ~0.8m
  const caloriesBurned = Math.round(steps * 0.04); // Approximate calories per step
  const timeWalked = Math.round(steps / 100); // Approximate minutes (100 steps per minute)

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.celebration}>🎉</Text>
        <Text style={styles.title}>Goal Achieved!</Text>
      </View>

      <View style={styles.mainCard}>
        <Text style={styles.stepsNumber}>{steps.toLocaleString()}</Text>
        <Text style={styles.stepsLabel}>Total Steps</Text>
        
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{progress.toFixed(1)}% of {goal.toLocaleString()} goal</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{distanceKm}</Text>
          <Text style={styles.statLabel}>km walked</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{caloriesBurned}</Text>
          <Text style={styles.statLabel}>calories burned</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{timeWalked}</Text>
          <Text style={styles.statLabel}>minutes active</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{goal - steps > 0 ? goal - steps : 0}</Text>
          <Text style={styles.statLabel}>steps to go</Text>
        </View>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Keep it up!</Text>
        <Text style={styles.tipText}>Walking {steps.toLocaleString()} steps has significant health benefits:</Text>
        <Text style={styles.tipText}>• Improved cardiovascular health</Text>
        <Text style={styles.tipText}>• Better mood and energy levels</Text>
        <Text style={styles.tipText}>• Supports weight management</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>🏆 Set New Goal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  celebration: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#34C759',
  },
  mainCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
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
    marginBottom: 15,
  },
  progressBarContainer: {
    height: 20,
    backgroundColor: '#E5E5EA',
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 10,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#34C759',
    borderRadius: 10,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    width: '48%',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  tipCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
