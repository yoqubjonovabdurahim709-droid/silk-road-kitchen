import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const colors = {
  terracotta: '#B5451B',
  cream: '#FFF8EE',
  darkBrown: '#3B2A20',
  paleTerracotta: '#E7B89F',
};

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Silk Road Kitchen</Text>
      <Text style={styles.hours}>Open daily 11:00-23:00</Text>

      <View accessible accessibilityLabel="Photo placeholder" style={styles.photo}>
        <Text style={styles.photoText}>Photo</Text>
      </View>

      <Link href="/book-table" asChild>
        <Pressable accessibilityRole="button" style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>
      </Link>

      <Link href="/(tabs)/menu" asChild>
        <Pressable accessibilityRole="button" style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    padding: 24,
    gap: 20,
  },
  title: {
    color: colors.darkBrown,
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  hours: {
    color: colors.darkBrown,
    fontSize: 20,
  },
  photo: {
    width: '100%',
    height: 220,
    maxWidth: 440,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.paleTerracotta,
    borderColor: colors.terracotta,
    borderWidth: 2,
    borderRadius: 16,
  },
  photoText: {
    color: colors.darkBrown,
    fontSize: 20,
  },
  primaryButton: {
    width: '100%',
    maxWidth: 440,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.terracotta,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: colors.cream,
    fontSize: 20,
    fontWeight: '700',
  },
  secondaryButton: {
    width: '100%',
    maxWidth: 440,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    borderColor: colors.terracotta,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  secondaryButtonText: {
    color: colors.terracotta,
    fontSize: 20,
    fontWeight: '700',
  },
});
