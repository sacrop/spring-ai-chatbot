import React from 'react';
import './App.css';
import Sidebar from './components/Sidebar.js';
import Chatwindow from './components/Chatwindow.jsx';

function App() {
  return (
    <div className="App flex h-screen overflow-hidden bg-white">
      <Sidebar />
      <Chatwindow />
    </div>
  );
}

export default App;
