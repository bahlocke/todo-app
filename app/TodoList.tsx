// components/TodoList.js
import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import TodoItem from './TodoItem';

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

export default function TodoList() {
  // State Hooks
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState('');
  // Function to Add Task
  const addTask = () => {
    const newTask: Task = { id: Date.now(), text, completed: false };
    setTasks([...tasks, newTask]);
    setText('');
  }
  // Function to Delete Task
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  }
  // Function to Toggle Task Completion
  const toggleCompleted = (id: number) => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)));
  }
  // Render TodoList Component
  return (
    <View style={styles.container}>
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleCompleted={toggleCompleted}
        />
      ))}
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="New Task"
      />
      <Button title="Add" onPress={addTask} />
    </View>
  );
}

const styles = StyleSheet.create({
	container: {
		width: '30%',
		display: 'inline-flex',

	}
});