import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function ReminderScreen() {
  const params = useLocalSearchParams();
  const message = params.message as string || 'Time to drink water!';

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>💧</Text>
        <Text style={styles.title}>Water Reminder</Text>
        <Text style={styles.message}>{message}</Text>
        
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Hydration Tips:</Text>
          <Text style={styles.tipText}>• Drink at least 8 glasses of water daily</Text>
          <Text style={styles.tipText}>• Start your day with a glass of water</Text>
          <Text style={styles.tipText}>• Keep a water bottle nearby</Text>
          <Text style={styles.tipText}>• Set regular reminder intervals</Text>
        </View>
        
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>✅ I've had water!</Text>
        </TouchableOpacity>
        
        <Text style={styles.note}>
          Tip: Keeping hydrated helps improve energy levels and focus!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
  },
  message: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  tipCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#34C759',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  note: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
