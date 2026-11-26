const KEYS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['ENTER','Z','X','C','V','B','N','M','BACKSPACE']
];

export default function Keyboard({ onKeyPress, pastGuesses, solutionWord }) {
  // Figure out which keys are green/yellow/gray
  const getKeyStatus = (key) => {
    let status = '';
    pastGuesses.forEach(guess => {
      for (let i = 0; i < guess.length; i++) {
        if (guess[i] === key) {
          if (solutionWord[i] === key) status = 'correct'; // Highest priority
          else if (solutionWord.includes(key) && status !== 'correct') status = 'present';
          else if (status === '') status = 'absent';
        }
      }
    });
    return status;
  };

  return (
    <div className="keyboard">
      {KEYS.map((row, i) => (
        <div key={i} className="keyboard-row">
          {row.map((key) => (
            <button 
              key={key} 
              className={`key ${key.length > 1 ? 'wide' : ''} ${getKeyStatus(key)}`}
              onClick={() => onKeyPress(key)}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}