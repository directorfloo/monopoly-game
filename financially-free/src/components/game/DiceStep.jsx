import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { rollDiceAction, nextRound } from '../../features/game/gameSlice';
import { selectDiceResult, selectDiceEvent, selectRound } from '../../features/game/gameSelectors';
import { TOTAL_ROUNDS, DICE_EVENTS } from '../../utils/constants';
import Button from '../ui/Button';

const FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

export default function DiceStep() {
  const dispatch = useDispatch();
  const diceResult = useSelector(selectDiceResult);
  const diceEvent = useSelector(selectDiceEvent);
  const round = useSelector(selectRound);
  const [rolling, setRolling] = useState(false);
  const [displayDice, setDisplayDice] = useState(null);

  const handleRoll = () => {
    if (rolling || diceResult) return;
    setRolling(true);
    let count = 0;
    const interval = setInterval(() => {
      setDisplayDice(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 12) {
        clearInterval(interval);
        setRolling(false);
        dispatch(rollDiceAction());
      }
    }, 80);
  };

  const dice = diceResult || displayDice;

  return (
    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: 8, color: '#f0d060' }}>🎲 Roll for Life Events</h2>
      <p style={{ color: '#888', marginBottom: 32, fontSize: '0.85rem' }}>Life is unpredictable. Roll the dice to see what happens this round.</p>
      <div onClick={handleRoll} style={{ fontSize: '6rem', cursor: diceResult ? 'default' : 'pointer', display: 'inline-block', marginBottom: 24, filter: diceResult ? 'drop-shadow(0 0 20px rgba(201,168,76,0.6))' : 'none' }}>
        {dice ? FACES[dice - 1] : '🎲'}
      </div>
      {!diceResult && <div style={{ marginBottom: 24 }}><Button onClick={handleRoll} disabled={rolling} size="lg">{rolling ? 'Rolling...' : 'Roll the Dice'}</Button></div>}
      {diceEvent && (
        <div style={{ background: diceEvent.type === 'bad' ? 'rgba(239,68,68,0.06)' : 'rgba(74,222,128,0.06)', border: `1px solid ${diceEvent.type === 'bad' ? 'rgba(239,68,68,0.25)' : 'rgba(74,222,128,0.25)'}`, padding: '24px', marginBottom: 24, textAlign: 'left' }}>
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>{diceEvent.icon}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f0d060', marginBottom: 8 }}>{diceEvent.label}</div>
          <div style={{ fontSize: '0.85rem', color: '#aaa' }}>{diceEvent.description}</div>
        </div>
      )}
      {diceResult && <Button onClick={() => dispatch(nextRound())} size="lg">{round >= TOTAL_ROUNDS ? 'View Final Results' : `Advance to Round ${round + 1}`}</Button>}
      {!diceResult && (
        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: '0.7rem', color: '#555', letterSpacing: '0.08em', marginBottom: 12, textTransform: 'uppercase' }}>Possible Events</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {Object.entries(DICE_EVENTS).map(([k, ev]) => (
              <div key={k} style={{ padding: '8px 12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', fontSize: '0.72rem', textAlign: 'left', color: '#666' }}>
                <span style={{ color: '#c9a84c', marginRight: 8 }}>{k}</span>{ev.icon} {ev.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}