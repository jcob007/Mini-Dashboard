import React from 'react';
import SideNavBar from './components/SideNavBar';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-shell">
      <SideNavBar onNewAnalysis={() => window.location.reload()} />
      <main className="main-content">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
