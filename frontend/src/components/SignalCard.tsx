import { Signal } from '../lib/api';
import './SignalCard.css';

interface SignalCardProps {
  signal: Signal;
}

export default function SignalCard({ signal }: SignalCardProps) {
  const getChangeTypeColor = (type: string) => {
    switch (type) {
      case 'pricing': return '#ff3366';
      case 'feature': return '#3366ff';
      case 'messaging': return '#ffaa00';
      default: return '#666';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.7) return '#00ff88';
    if (score >= 0.4) return '#ffaa00';
    return '#ff3366';
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="signal-card">
      <div className="signal-header">
        <div className="signal-competitor">
          <span className="competitor-name">{signal.competitor}</span>
          <span 
            className="change-type-badge"
            style={{ backgroundColor: getChangeTypeColor(signal.changeType) }}
          >
            {signal.changeType}
          </span>
        </div>
        <span className="signal-time">{formatTime(signal.timestamp)}</span>
      </div>
      
      <p className="signal-summary">{signal.summary}</p>
      
      <div className="signal-footer">
        <div className="score-bar-container">
          <div className="score-label">Relevance: {signal.autoScore.toFixed(2)}</div>
          <div className="score-bar">
            <div 
              className="score-bar-fill"
              style={{ 
                width: `${signal.autoScore * 100}%`,
                backgroundColor: getScoreColor(signal.autoScore)
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


