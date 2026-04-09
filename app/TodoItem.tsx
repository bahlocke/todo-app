// components/TodoItem.js
import { Checkbox } from 'expo-checkbox';
import React from 'react';
import { Button, Text, View } from 'react-native';
import styles from './styles.css';

export default function TodoItem({ task, deleteTask, toggleCompleted }) {
  return (
    <View style={styles.todoItem}>
      <Checkbox
        value={task.completed}
        onValueChange={() => toggleCompleted(task.id)}
      />
      <Text style={styles.todoItemText}>
        {task.text}
      </Text>
      <Button title="X" onPress={() => deleteTask(task.id)} />
    </View>
  );
}