
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Navigation({ activeTab, onChangeTab }) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.tab}
        onPress={() => onChangeTab('active')}
      >
        <Ionicons
          name="list-outline"
          size={24}
          color={activeTab === 'active' ? '#292640' : '#9994A8'}
        />

        <Text
          style={[
            styles.label,
            activeTab === 'active' && styles.activeLabel,
          ]}
        >
          Active
        </Text>
      </Pressable>

      <Pressable
        style={styles.tab}
        onPress={() => onChangeTab('completed')}
      >
        <Ionicons
          name="checkmark-done-circle-outline"
          size={24}
          color={activeTab === 'completed' ? '#292640' : '#9994A8'}
        />

        <Text
          style={[
            styles.label,
            activeTab === 'completed' && styles.activeLabel,
          ]}
        >
          Completed
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#E6E0F0',
    borderTopWidth: 1,
    borderTopColor: '#D4CFDF',
    paddingTop: 12,
    paddingBottom: 25,
    minHeight: 75,
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 5,
  },

  label: {
    fontSize: 12,
    color: '#9994A8',
    fontWeight: '500',
  },

  activeLabel: {
    color: '#292640',
    fontWeight: '700',
  },
});
