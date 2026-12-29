
import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

import { useState } from 'react';

export default function TaskInput({ onAddTask }) {
  const [task, setTask] = useState('');

  function handleAddTask() {
    if (task.trim() === '') {
      return;
    }

    onAddTask(task.trim());
    setTask('');
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter a new task..."
        placeholderTextColor="#898598"
        value={task}
        onChangeText={setTask}
      />

      <Pressable
        style={styles.button}
        onPress={handleAddTask}
      >
        <Text style={styles.buttonText}>
          + Add Task
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#E6E0F0',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: '#292640',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4CFDF',
  },

  button: {
    backgroundColor: '#292640',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
