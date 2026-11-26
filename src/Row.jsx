import Tile from './Tile';

export default function Row({ guess, solutionWord, isCurrent }) {
  const tiles = [];
  
  for (let i = 0; i < 5; i++) {
    let letter = guess[i] || '';
    let status = 'empty';

    if (!isCurrent && guess) {
      // Logic for Green/Yellow/Gray
      if (letter === solutionWord[i]) {
        status = 'correct';
      } else if (solutionWord.includes(letter)) {
        status = 'present';
      } else {
        status = 'absent';
      }
    } else if (isCurrent && letter) {
      status = 'filled';
    }

    tiles.push(<Tile key={i} letter={letter} status={status} />);
  }

  return <div className="row">{tiles}</div>;
}