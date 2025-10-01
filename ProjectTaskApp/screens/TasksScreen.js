import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TextInput, Button, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { ProjectContext } from '../context/ProjectContext';

export default function TasksScreen({ navigation, route }) {
  const { projectId } = route.params || {};
  const { selectedProjectId, setSelectedProjectId } = useContext(ProjectContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const effectiveProjectId = projectId || selectedProjectId;

  useEffect(() => {
    if (!effectiveProjectId) {
      navigation.navigate('Projects');
      return;
    }

    const projectRef = doc(db, 'projects', effectiveProjectId);
    const unsubscribe = onSnapshot(projectRef, (doc) => {
      if (!doc.exists()) {
        navigation.navigate('Projects');
        setSelectedProjectId(null);
        return;
      }
      const data = doc.data();
      setTasks(data.tasks || []);
    });
    return () => unsubscribe();
  }, [effectiveProjectId, navigation, setSelectedProjectId]);

  const addTask = async () => {
    if (newTask.trim() && effectiveProjectId) {
      const projectRef = doc(db, 'projects', effectiveProjectId);
      const newTaskObj = { id: Date.now().toString(), title: newTask };
      await updateDoc(projectRef, {
        tasks: [...tasks, newTaskObj]
      });
      setNewTask('');
    }
  };

  const deleteTask = async (taskId) => {
    if (effectiveProjectId) {
      const projectRef = doc(db, 'projects', effectiveProjectId);
      const updatedTasks = tasks.filter(task => task.id !== taskId);
      await updateDoc(projectRef, {
        tasks: updatedTasks
      });
    }
  };

  return (
    <View style={styles.container}>
      {tasks.length === 0 ? (
        <Text style={styles.noTasksText}>No tasks found for this project.</Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskItem}>
              <Text style={styles.taskText}>{item.title}</Text>
              <Button title="Delete" onPress={() => deleteTask(item.id)} />
            </View>
          )}
        />
      )}
      <TextInput
        style={styles.input}
        value={newTask}
        onChangeText={setNewTask}
        placeholder="Enter new task"
      />
      <Button title="Add Task" onPress={addTask} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  taskText: {
    fontSize: 16,
  },
  noTasksText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  }
});