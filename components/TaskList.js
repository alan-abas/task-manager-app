
import { FlatList, Text, StyleSheet } from 'react-native';
import TaskItem from './TaskItem';

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TaskItem
          item={item}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.emptyText}>
          No tasks yet. Add your first task! 📝
        </Text>
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={
        tasks.length === 0 ? styles.emptyContainer : null
      }
    />
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  emptyText: {
    textAlign: 'center',
    color: '#292640',
    fontSize: 15,
    fontWeight: '500',
  },
});
