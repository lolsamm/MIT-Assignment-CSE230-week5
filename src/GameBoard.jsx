import Row from './Row';

export default function GameBoard({ currentGuess, pastGuesses, solutionWord }) {
  const emptyRows = 6 - pastGuesses.length - 1;

  return (
    <div className="board">
      {pastGuesses.map((guess, i) => (
        <Row key={i} guess={guess} solutionWord={solutionWord} />
      ))}
      <Row guess={currentGuess} solutionWord={solutionWord} isCurrent={true} />
      {emptyRows > 0 && Array.from({ length: emptyRows }).map((_, i) => (
        <Row key={i} guess="" />
      ))}
    </div>
  );
}