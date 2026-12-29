
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>
            PERSONAL WORKSPACE
          </Text>

          <Text style={styles.title}>
            My Tasks<Text style={styles.dot}>.</Text>
          </Text>

          <Text style={styles.subtitle}>
            A little progress every day.
          </Text>
        </View>

        <View style={styles.iconContainer}>
          <Ionicons
            name="layers-outline"
            size={28}
            color="#292640"
          />
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Ionicons
          name="sparkles-outline"
          size={16}
          color="#292640"
        />

        <Text style={styles.bottomText}>
          Stay focused. Get things done.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 22,
    gap: 22,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#777487',
    marginBottom: 8,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#292640',
    letterSpacing: -1.2,
  },

  dot: {
    color: '#9CAF88',
  },

  subtitle: {
    fontSize: 14,
    color: '#777487',
    marginTop: 6,
  },

  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#E6E0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#D4CFDF',
    paddingTop: 15,
  },

  bottomText: {
    fontSize: 12,
    color: '#777487',
    fontWeight: '500',
  },
});
