import React, { useState } from 'react';
import { PasswordScreen } from './components/PasswordScreen';
import { MainApp } from './components/MainApp';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <PasswordScreen onSuccess={() => setIsAuthenticated(true)} />;
  }

  return <MainApp />;
}
