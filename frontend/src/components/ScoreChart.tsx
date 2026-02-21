import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Score } from '../lib/api';
import './ScoreChart.css';

interface ScoreChartProps {
  scores: Score[];
}

export default function ScoreChart({ scores }: ScoreChartProps) {
  if (scores.length === 0) {
    return (
      <div className="chart-empty">
        <p>No score data yet. Run the agent to generate scores.</p>
      </div>
    );
  }

  // Prepare data for chart (last 20 scores)
  const chartData = scores.slice(-20).map((score, index) => ({
    index: index + 1,
    score: score.score,
    competitor: score.competitor,
    time: new Date(score.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }));

  return (
    <div className="score-chart">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
          <XAxis 
            dataKey="index" 
            stroke="#666"
            style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
          />
          <YAxis 
            domain={[0, 1]}
            stroke="#666"
            style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a2e',
              border: '1px solid #2a2a3e',
              borderRadius: '6px',
              color: '#fff',
              fontFamily: 'JetBrains Mono'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="score" 
            stroke="#00ff88" 
            strokeWidth={2}
            dot={{ fill: '#00ff88', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}


