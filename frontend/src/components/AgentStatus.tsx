import './AgentStatus.css';

interface AgentStatusProps {
  status: 'idle' | 'running' | 'improving';
}

export default function AgentStatus({ status }: AgentStatusProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'running':
        return { color: '#00ff88', label: 'Running', pulse: true };
      case 'improving':
        return { color: '#aa00ff', label: 'Improving', pulse: true };
      default:
        return { color: '#666', label: 'Idle', pulse: false };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="agent-status">
      <div 
        className={`status-dot ${config.pulse ? 'pulse' : ''}`}
        style={{ backgroundColor: config.color }}
      />
      <span className="status-label">{config.label}</span>
    </div>
  );
}


