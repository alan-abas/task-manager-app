
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function CompletedList({
  tasks,
  onDeleteTask,
}) {
  function renderTask({ item }) {
    return (
      <View style={styles.taskCard}>
        <View style={styles.taskIcon}>
          <Ionicons
            name="checkmark"
            size={20}
            color="#292640"
          />
        </View>

        <View style={styles.taskContent}>
          <Text style={styles.taskTitle}>
            {item.title}
          </Text>

          <View style={styles.dateRow}>
            <Ionicons
              name="time-outline"
              size={13}
              color="#777487"
            />

            <Text style={styles.dateText}>
              {item.completedAt}
            </Text>
          </View>
        </View>

        <Ionicons
          name="checkmark-circle"
          size={21}
          color="#9CAF88"
        />

        {/* Delete Button */}
        <Pressable
          style={styles.deleteButton}
          onPress={() => onDeleteTask(item.id)}
        >
          <Ionicons
            name="trash-outline"
            size={18}
            color="#292640"
          />
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>
            YOUR ACHIEVEMENTS
          </Text>

          <Text style={styles.heading}>
            Completed
          </Text>

          <Text style={styles.subtitle}>
            Look at everything you've accomplished.
          </Text>
        </View>

        <View style={styles.counter}>
          <Text style={styles.counterNumber}>
            {tasks.length}
          </Text>

          <Text style={styles.counterLabel}>
            DONE
          </Text>
        </View>
      </View>

      <FlatList
        data={[...tasks].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="archive-outline"
                size={35}
                color="#292640"
              />
            </View>

            <Text style={styles.emptyTitle}>
              Nothing here yet
            </Text>

            <Text style={styles.emptyText}>
              Completed tasks will appear here.
              Keep going, you've got this!
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#777487',
    marginBottom: 7,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#292640',
  },

  subtitle: {
    fontSize: 12,
    color: '#777487',
    marginTop: 6,
  },

  counter: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#E6E0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  counterNumber: {
    fontSize: 23,
    fontWeight: '700',
    color: '#292640',
  },

  counterLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#292640',
    letterSpacing: 1,
  },

  list: {
    paddingBottom: 20,
    flexGrow: 1,
  },

  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6E0F0',
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#D4CFDF',
  },

  taskIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#9CAF88',
    alignItems: 'center',
    justifyContent: 'center',
  },

  taskContent: {
    flex: 1,
    gap: 7,
  },

  taskTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#292640',
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  dateText: {
    fontSize: 10,
    color: '#777487',
  },

  // Delete button
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E5E4E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingBottom: 60,
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: '#E6E0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#292640',
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 13,
    color: '#777487',
    textAlign: 'center',
    lineHeight: 21,
  },
});
