import { useEffect, useState, useRef } from 'react';
import { Signal } from '../lib/api';
import SignalCard from './SignalCard';
import './SignalFeed.css';

interface SignalFeedProps {
  signals: Signal[];
}

export default function SignalFeed({ signals }: SignalFeedProps) {
  const [showNewIndicator, setShowNewIndicator] = useState(false);
  const previousSignalIds = useRef<Set<number>>(new Set());
  const isInitialMount = useRef(true);

  useEffect(() => {
    // Skip on initial mount
    if (isInitialMount.current) {
      isInitialMount.current = false;
      // Store initial signal IDs
      signals.forEach(s => previousSignalIds.current.add(s.id));
      return;
    }

    // Get current signal IDs
    const currentIds = new Set(signals.map(s => s.id));
    
    // Check if there are new signals (IDs in current but not in previous)
    const newSignals = signals.filter(s => !previousSignalIds.current.has(s.id));
    
    if (newSignals.length > 0) {
      console.log(`✨ ${newSignals.length} new signal(s) detected!`, newSignals);
      console.log('Previous IDs:', Array.from(previousSignalIds.current));
      console.log('Current IDs:', Array.from(currentIds));
      setShowNewIndicator(true);
      setTimeout(() => {
        setShowNewIndicator(false);
        console.log('Banner hidden');
      }, 4000);
    }
    
    // Update previous IDs
    previousSignalIds.current = currentIds;
  }, [signals]);

  if (signals.length === 0) {
    return (
      <div className="signal-feed-empty">
        <p>No signals yet. Click "Run Agent" to start monitoring.</p>
      </div>
    );
  }

  return (
    <div className="signal-feed">
      {showNewIndicator && (
        <div className="new-signals-indicator" style={{ display: 'block' }}>
          ✨ New signals detected!
        </div>
      )}
      {signals.slice().reverse().map((signal) => (
        <SignalCard key={signal.id} signal={signal} />
      ))}
    </div>
  );
}
