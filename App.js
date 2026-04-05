import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === '') return;

    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask('');
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((item) => item.id !== id);
    setTasks(filteredTasks);
  };

  // Render Task Item
  const renderItem = ({ item }) => (
    <View style={[styles.taskCard, item.completed && styles.taskCardDone]}>
      <TouchableOpacity
        style={item.completed ? styles.circleDone : styles.circle}
        onPress={() => toggleComplete(item.id)}
      />

      <View style={styles.taskInfo}>
        <Text style={item.completed ? styles.taskTextDone : styles.taskText}>
          {item.text}
        </Text>
        <Text style={styles.taskStatus}>
          {item.completed ? 'Completed' : 'In Progress'}
        </Text>
      </View>

      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <Text style={styles.deleteBtn}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Task Manager</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task..."
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.addBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No tasks yet! Add a new task to get started.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#f1f3f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#343a40',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff',
  },
  addBtn: {
    backgroundColor: '#0d6efd',
    borderRadius: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
    marginLeft: 10,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  taskCardDone: {
    backgroundColor: '#e9ecef',
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#0d6efd',
    marginRight: 15,
  },
  circleDone: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#198754',
    marginRight: 15,
  },
  taskInfo: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
    color: '#212529',
    fontWeight: '500',
  },
  taskTextDone: {
    fontSize: 16,
    color: '#868e96',
    textDecorationLine: 'line-through',
  },
  taskStatus: {
    fontSize: 12,
    color: '#868e96',
    marginTop: 3,
  },
  deleteBtn: {
    fontSize: 18,
    padding: 5,
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    color: '#adb5bd',
    fontSize: 16,
  },
});