import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export default function PatientList() {
  const { selectedPractice, setSelectedPractice } = useContext(AppContext);

  if (!selectedPractice) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <header className="flex items-center py-6 border-b border-gray-200">
        <button 
          onClick={() => setSelectedPractice(null)}
          className="mr-4 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
        >
          &larr; Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900">
          Patients for <span className="text-blue-600">{selectedPractice.name}</span>
        </h1>
      </header>
      <main className="mt-8">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h2 className="text-2xl font-bold text-gray-800">Patient Database</h2>
            <p className="mt-2 text-gray-600">This is where the list of patients will appear.</p>
            <p className="mt-4 text-sm text-gray-500">Next step: Fetch and display patient data from Firestore!</p>
        </div>
      </main>
    </div>
  );
}
