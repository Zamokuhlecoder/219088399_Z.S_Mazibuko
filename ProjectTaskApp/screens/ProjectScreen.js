import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, onSnapshot } from 'firebase/firestore';
import { ProjectContext } from '../context/ProjectContext';

export default function ProjectsScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const { setSelectedProjectId } = useContext(ProjectContext);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projectsData);
    });
    return () => unsubscribe();
  }, []);

  const renderProject = ({ item }) => (
    <TouchableOpacity
      style={styles.projectItem}
      onPress={() => {
        setSelectedProjectId(item.id);
        navigation.navigate('TasksScreen', { projectId: item.id });
      }}
    >
      <Text style={styles.projectText}>{item.name} (Tasks: {item.tasks ? item.tasks.length : 0})</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={projects}
        keyExtractor={item => item.id}
        renderItem={renderProject}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  projectItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  projectText: {
    fontSize: 18,
  }
});