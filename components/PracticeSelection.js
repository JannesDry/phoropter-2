import React, { useState, useEffect, useContext } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { AppContext } from '../context/AppContext';

export default function PracticeSelection() {
  const [practices, setPractices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSelectedPractice } = useContext(AppContext);

  useEffect(() => {
    async function fetchPractices() {
      try {
        const querySnapshot = await getDocs(collection(db, 'practices'));
        const practicesList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPractices(practicesList);
      } catch (error) {
        console.error("Error fetching practices: ", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPractices();
  }, []);

  const handleSelectPractice = (practice) => {
    setSelectedPractice(practice);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="flex justify-between items-center py-6 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900">Select a Practice</h1>
        <button onClick={() => signOut(auth)} className="px-4 py-2 text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 rounded-md shadow-sm">
          Sign Out
        </button>
      </header>
      <main className="mt-8">
        {loading ? (
          <p className="text-center">Loading practices...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practices.map(practice => (
              <div 
                key={practice.id} 
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
                onClick={() => handleSelectPractice(practice)}
              >
                <h3 className="text-xl font-bold text-gray-800 text-center">{practice.name}</h3>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}