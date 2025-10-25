import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import UserListPage from './pages/UserListPage';
import UserProfilePage from './pages/UserProfilePage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto py-8 px-4">
        <Routes>
          <Route path="/" element={<UserListPage />} />
          <Route path="/profile/:userId" element={<UserProfilePage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
