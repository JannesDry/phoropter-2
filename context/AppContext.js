import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedPractice, setSelectedPractice] = useState(null);

  return (
    <AppContext.Provider value={{ selectedPractice, setSelectedPractice }}>
      {children}
    </AppContext.Provider>
  );
};
