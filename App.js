
import { View, StyleSheet } from 'react-native';
import { useState } from 'react';

import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import Navigation from './components/Navigation';
import CompletedList from './components/CompletedList';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('active');

  function addTask(title) {
    const newTask = {
      id: Date.now().toString(),
      title: title,
      completed: false,
      completedAt: null,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function toggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              completedAt: !task.completed
                ? new Date().toLocaleString()
                : null,
            }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }

  const activeTasks = tasks.filter(
    (task) => !task.completed
  );

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.content}>
        {activeTab === 'active' ? (
          <>
            <TaskInput onAddTask={addTask} />

            <TaskList
              tasks={activeTasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </>
        ) : (
          <CompletedList
            tasks={completedTasks}
            onDeleteTask={deleteTask}
          />
        )}
      </View>

      <Navigation
        activeTab={activeTab}
        onChangeTab={setActiveTab}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5E4E2',
    paddingTop: 70,
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
  },
});
