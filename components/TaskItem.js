
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TaskItem({
  item,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.taskArea}
        onPress={() => onToggleTask(item.id)}
      >
        <Ionicons
          name={item.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={23}
          color={item.completed ? '#9CAF88' : '#777487'}
          style={styles.checkbox}
        />

        <Text
          style={[
            styles.taskText,
            item.completed && styles.completedText,
          ]}
        >
          {item.title}
        </Text>
      </Pressable>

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

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6E0F0',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4CFDF',
  },

  taskArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    marginRight: 12,
  },

  taskText: {
    fontSize: 16,
    color: '#292640',
    flex: 1,
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: '#777487',
  },

  deleteButton: {
    backgroundColor: '#E5E4E2',
    padding: 9,
    borderRadius: 10,
    marginLeft: 10,
  },
});
