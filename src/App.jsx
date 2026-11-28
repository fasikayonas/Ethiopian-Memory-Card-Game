
import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import ScoreBoard from "./components/ScoreBoard";
import Card from "./components/Card";

// Import Ethiopian cultural images
import jebena from "./assets/jebena.jpg";
import mesob from "./assets/mesob.jpg";
import injera from "./assets/injera.jpg";
import kebero from "./assets/kebero.jpg";
import netela from "./assets/netela.jpg";
import habeshaDress from "./assets/habesha-dress.jpg";
import ethiopianCross from "./assets/ethiopian-cross.jpg";
import pottery from "./assets/pottery.jpg";
import buna from "./assets/buna.jpg";
import ethiopianFlag from "./assets/ethiopian-flag.jpg";
import basket from "./assets/basket.jpg";
import eskista from "./assets/eskista.jpg";

// Card data
const cards = [
  { id: 1, name: "Jebena", image: jebena },
  { id: 2, name: "Mesob", image: mesob },
  { id: 3, name: "Injera", image: injera },
  { id: 4, name: "Kebero", image: kebero },
  { id: 5, name: "Netela", image: netela },
  { id: 6, name: "Habesha Dress", image: habeshaDress },
  { id: 7, name: "Ethiopian Cross", image: ethiopianCross },
  { id: 8, name: "Traditional Pottery", image: pottery },
  { id: 9, name: "Buna", image: buna },
  { id: 10, name: "Ethiopian Flag", image: ethiopianFlag },
  { id: 11, name: "Traditional Basket", image: basket },
  { id: 12, name: "Eskista", image: eskista },
];

function shuffleCards(cardsArray) {
  const shuffled = [...cardsArray];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
}

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [clickedCards, setClickedCards] = useState([]);
  const [shuffledCards, setShuffledCards] = useState(cards);
  const [gameWon, setGameWon] = useState(false);

  function handleCardClick(cardId) {
    if (gameWon) return;

    if (clickedCards.includes(cardId)) {
      setScore(0);
      setClickedCards([]);
      setShuffledCards(shuffleCards(cards));
      return;
    }

    const newClickedCards = [...clickedCards, cardId];

    setClickedCards(newClickedCards);
    setScore(newClickedCards.length);
    setShuffledCards(shuffleCards(cards));

    if (newClickedCards.length > bestScore) {
      setBestScore(newClickedCards.length);
    }

    if (newClickedCards.length === cards.length) {
      setGameWon(true);
    }
  }

  function restartGame() {
    setScore(0);
    setClickedCards([]);
    setShuffledCards(shuffleCards(cards));
    setGameWon(false);
  }

  return (
    <div className="app">
      <Header />

      <ScoreBoard score={score} bestScore={bestScore} />

      {gameWon && (
        <div className="game-message">
          <h2>Congratulations!</h2>
          <p>You remembered all the Ethiopian cultural cards!</p>
          <button onClick={restartGame}>Play Again</button>
        </div>
      )}

      <div className="card-container">
        {shuffledCards.map((card) => (
          <Card
            key={card.id}
            name={card.name}
            image={card.image}
            onClick={() => handleCardClick(card.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
