import { useState } from 'react'
import './App.css'
import Timer from './components/Timer'
import Calendar from './components/Calendar'
import RoutinePlanner from './components/RoutinePlanner'
import DailyChallenge from './components/DailyChallenge'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="app">
      <header className="app-header">
        <h1>💪 FitLearn Hub</h1>
        <p>Dein Fitness- & Lern-Partner</p>
      </header>

      <nav className="tab-navigation">
        <button
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          🏠 Dashboard
        </button>
        <button
          className={`nav-btn ${activeTab === 'challenge' ? 'active' : ''}`}
          onClick={() => setActiveTab('challenge')}
        >
          🔥 Challenge
        </button>
        <button
          className={`nav-btn ${activeTab === 'routine' ? 'active' : ''}`}
          onClick={() => setActiveTab('routine')}
        >
          📅 Routine
        </button>
        <button
          className={`nav-btn ${activeTab === 'calendar' ? 'active' : ''}`}
          onClick={() => setActiveTab('calendar')}
        >
          📆 Kalender
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard">
            <div className="dashboard-grid">
              <div className="card-wrapper">
                <Timer />
              </div>
              <div className="card-wrapper">
                <DailyChallenge />
              </div>
            </div>
          </div>
        )}
        {activeTab === 'challenge' && (
          <div className="challenge-section">
            <DailyChallenge />
          </div>
        )}
        {activeTab === 'routine' && (
          <div className="routine-section">
            <RoutinePlanner />
          </div>
        )}
        {activeTab === 'calendar' && (
          <div className="calendar-section">
            <Calendar />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>🚀 Bleib motiviert und lerne jeden Tag!</p>
      </footer>
    </div>
  )
}

export default App
