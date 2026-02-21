import { useState, useEffect } from 'react';
import { fetchSignals, fetchScores, triggerAgent, Signal, Score } from './lib/api';
import SignalFeed from './components/SignalFeed';
import ScoreChart from './components/ScoreChart';
import AgentStatus from './components/AgentStatus';
import './App.css';

function App() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [scores, setScores] = useState<Score[]>([]);
  const [agentStatus, setAgentStatus] = useState<'idle' | 'running' | 'improving'>('idle');
  const [loading, setLoading] = useState(true);
  const [isPollingFast, setIsPollingFast] = useState(false);

  const fetchData = async () => {
    try {
      const [s, sc] = await Promise.all([
        fetchSignals(),
        fetchScores()
      ]);
      
      // Check if new signals appeared
      const previousCount = signals.length;
      const newCount = s.length;
      if (newCount > previousCount && previousCount > 0) {
        console.log(`✨ ${newCount - previousCount} new signal(s) detected!`);
      }
      
      setSignals(s);
      setScores(sc);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Dynamic polling: fast when agent is running, normal otherwise
    const pollInterval = isPollingFast ? 1000 : 5000; // 1s when fast, 5s normally
    
    const interval = setInterval(fetchData, pollInterval);
    return () => clearInterval(interval);
  }, [isPollingFast, signals.length]); // Re-run when polling speed changes

  const handleRunAgent = async () => {
    setAgentStatus('running');
    setIsPollingFast(true); // Start fast polling
    
    try {
      await triggerAgent();
      
      // Keep polling fast for 15 seconds to catch new signals
      // Then slow down to normal polling
      setTimeout(() => {
        setIsPollingFast(false);
        setAgentStatus('idle');
      }, 15000);
      
      // Also do immediate refresh after 2 seconds
      setTimeout(() => {
        fetchData();
      }, 2000);
      
    } catch (error) {
      console.error('Error triggering agent:', error);
      setAgentStatus('idle');
      setIsPollingFast(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>👁 WebWatcher</h1>
        <div className="header-right">
          <AgentStatus status={agentStatus} />
          {isPollingFast && agentStatus === 'running' && (
            <span className="polling-indicator">🔄 Live updates...</span>
          )}
          <button onClick={handleRunAgent} className="run-button" disabled={agentStatus === 'running'}>
            {agentStatus === 'running' ? '⏳ Running...' : '▶ Run Agent'}
          </button>
        </div>
      </header>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="dashboard">
          <div className="dashboard-left">
            <h2>Intelligence Feed</h2>
            <SignalFeed signals={signals} />
          </div>
          <div className="dashboard-right">
            <h2>Relevance Score Trend</h2>
            <ScoreChart scores={scores} />
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="stats">
          <span>📊 {signals.length} Signals</span>
          <span>📈 Avg: {scores.length > 0 ? (scores.reduce((sum, s) => sum + s.score, 0) / scores.length).toFixed(2) : '0.00'}</span>
          <span>🔢 Version: {signals[0]?.promptVersion || 1}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

