import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import Editor from './components/Editor/Editor';
import './index.css';

function App() {
  console.log("App rendering");
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<div style={{ padding: '40px', color: '#999' }}>Select or create a page to get started</div>} />
          <Route path="page/:pageId" element={<Editor />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
