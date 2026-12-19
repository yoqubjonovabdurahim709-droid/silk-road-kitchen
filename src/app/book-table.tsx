import { StyleSheet, Text, View } from 'react-native';

export default function BookTableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book a table</Text>
      <Text style={styles.message}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF8EE', gap: 12 },
  title: { color: '#3B2A20', fontSize: 30, fontWeight: '700' },
  message: { color: '#3B2A20', fontSize: 20 },
});
