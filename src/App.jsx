import { useState, useEffect } from 'react';
import GameBoard from './GameBoard';
import Keyboard from './Keyboard';
import './App.css';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;

function App() {
  // 1. State Management
  const [solutionWord] = useState('REACT'); // The hidden word
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');

  // 2. Physical Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameStatus !== 'IN_PROGRESS') return;
      const key = e.key.toUpperCase();

      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
      } else if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, gameStatus]);

  // 3. Submit Logic
  const submitGuess = () => {
    if (currentGuess.length !== WORD_LENGTH) return;

    if (currentGuess === solutionWord) {
      setGameStatus('WON');
      setPastGuesses([...pastGuesses, currentGuess]);
    } else {
      const newPastGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(newPastGuesses);
      if (newPastGuesses.length === MAX_GUESSES) {
        setGameStatus('LOST');
      }
    }
    setCurrentGuess('');
  };

  // 4. Virtual Keyboard Click Logic
  const handleVirtualKey = (key) => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (key === 'ENTER') submitGuess();
    else if (key === 'BACKSPACE') setCurrentGuess((prev) => prev.slice(0, -1));
    else if (/^[A-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key);
    }
  };

  return (
    <div className="app-container">
      <h1>Wordle Clone</h1>
      <GameBoard 
        currentGuess={currentGuess} 
        pastGuesses={pastGuesses} 
        solutionWord={solutionWord} 
      />
      <Keyboard onKeyPress={handleVirtualKey} pastGuesses={pastGuesses} solutionWord={solutionWord} />
      
      {/* Game Over Modal */}
      {gameStatus !== 'IN_PROGRESS' && (
        <div className="modal">
          <h2>{gameStatus === 'WON' ? 'You Won!' : 'Game Over!'}</h2>
          <p>The word was: <strong>{solutionWord}</strong></p>
          <button onClick={() => window.location.reload()}>Play Again</button>
        </div>
      )}
    </div>
  );
}

export default App;