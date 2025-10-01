import { initializeApp } from 'firebase/app';
import { getFirestore, collection, setDoc, doc, getDocs } from 'firebase/firestore';

// Firebase configuration (replace with your actual Firebase project config from Firebase Console)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Programmatically create initial projects collection with sample data
const initializeProjects = async () => {
  try {
    // Check if projects collection already has data
    const projectsCollection = collection(db, 'projects');
    const projectsSnapshot = await getDocs(projectsCollection);
    
    if (projectsSnapshot.empty) {
      // Only initialize if collection is empty to avoid overwriting
      const projects = [
        { id: 'project1', name: 'Project Alpha', tasks: [{ id: '1', title: 'Task 1' }, { id: '2', title: 'Task 2' }] },
        { id: 'project2', name: 'Project Beta', tasks: [] }
      ];

      for (const project of projects) {
        await setDoc(doc(db, 'projects', project.id), {
          name: project.name,
          tasks: project.tasks
        });
      }
      console.log('Projects collection initialized successfully');
    } else {
      console.log('Projects collection already exists, skipping initialization');
    }
  } catch (error) {
    console.error('Error initializing projects:', error);
  }
};

// Run initialization once when the app starts
initializeProjects();

export { db };