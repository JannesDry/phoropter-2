import React, { useState, useEffect, useContext } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { AppProvider, AppContext } from '../context/AppContext';
import Login from '../components/Login';
import PracticeSelection from '../components/PracticeSelection';
import PatientList from '../components/PatientList';
import Head from 'next/head';

// This is the main component that decides what to render.
const AppContent = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { selectedPractice } = useContext(AppContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div className="text-center"><p>Loading...</p></div>;
  }

  if (!user) {
    return <Login />;
  }

  if (selectedPractice) {
    return <PatientList />;
  }

  return <PracticeSelection />;
};

// This is the main page export that wraps our app in the state provider.
export default function HomePage() {
  return (
    <AppProvider>
      <Head>
        <title>Optometry PM</title>
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <AppContent />
      </main>
    </AppProvider>
  );
}
