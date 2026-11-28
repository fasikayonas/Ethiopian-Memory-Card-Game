
function ScoreBoard(props) {
  return (
    <div className="score-board">
      <h2>Game Score</h2>

      <p>Current Score: {props.score}</p>
      <p>Best Score: {props.bestScore}</p>
    </div>
  );
}

export default ScoreBoard;
