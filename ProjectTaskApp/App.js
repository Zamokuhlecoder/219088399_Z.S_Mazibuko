import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabsNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import ProjectsScreen from './screens/ProjectsScreen';
import TasksScreen from './screens/TasksScreen';
import { ProjectProvider } from './context/ProjectContext';

const Tab = createBottomTabsNavigator();
const Stack = createStackNavigator();

export default function App() {
  return (
    <ProjectProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Projects" component={ProjectsScreen} />
          <Tab.Screen
            name="Tasks"
            component={(props) => (
              <Stack.Navigator>
                <Stack.Screen name="TasksScreen" component={TasksScreen} />
              </Stack.Navigator>
            )}
            options={{ headerShown: false }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </ProjectProvider>
  );
}
