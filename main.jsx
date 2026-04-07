import { useState } from "react";
import { createRoot } from "react-dom/client";

export default function App(){
  const [u_score, setU_score] = useState(0);
  const [c_score, setC_score] = useState(0);
  const [streak, setStreak] = useState(0);
  const [round, setRound] = useState(0);
  const [Umove, setUMove] = useState("");
  const [Cmove, setCMove] = useState("");
  const [winner, setWinner] = useState("");
  const [history, setHistory] = useState([]);

  let emojiData={"Rock":"🪨","Paper":"📄","Scissors":"✂️"}
  
  function handleC_move(){
    let value = Math.random();  
    if(value<0.33){
        return "Rock"
    }else if(value<0.66){
        return "Paper"
    }else{
        return "Scissors"
    }
  }
  function handleClick(move){
    const compMove=handleC_move()
    setUMove(move)
    setCMove(compMove)
    setRound(round+1)
    const result=getResult(move,compMove)

    setHistory(prev=>[
    ...prev,
    { player: move,computer: compMove, result }
  ])

    handleScores(move,compMove)
  }
  function getResult(player, computer){
    if(player===computer){
      return "Draw"
    } 

    if(
      (player==="Rock" && computer==="Scissors") ||
      (player==="Paper" && computer==="Rock") ||
      (player==="Scissors" && computer==="Paper")
    ){
      return "Player"
    }else{
      return "Computer"
    }
  }

  function handleScores(player, computer){
    if(player === computer){
        setWinner("Draw 🤝")
        return
    }

    if(
        (player==="Rock" && computer==="Scissors") ||
        (player==="Paper" && computer==="Rock") ||
        (player==="Scissors" && computer==="Paper")
    ){
        setU_score(prev => prev + 1)
        setStreak(prev => prev + 1)
        setWinner("Player Wins 🎉")
    }
    else{
        setC_score(prev => prev + 1)
        setStreak(0)
        setWinner("Computer Wins 🤖")
    }
}

  return (
    <div className="container">
      <h1>Rock Paper Scissors</h1>
      <div className="stats">
        <h2>Round {round}</h2>
        <h2>Streak {streak}</h2>

      </div>

      <div className="scores">
        <div>Player: {u_score}</div> 
        <div>Computer: {c_score}</div>
      </div>

      <br />

      <div>
        <div className="moves">
            Player's Choice:{emojiData[Umove]}
        </div>
        <div>
            Computer's Choice:{emojiData[Cmove]}
        </div>
        <h2>{winner}</h2>
      </div>

      <br />

      <div className="choices">
        <button id="rock" onClick={()=>{handleClick("Rock")}}>🪨</button>
        <button id="paper" onClick={()=>{handleClick("Paper")}}>📄</button>
        <button id="scissors" onClick={()=>{handleClick("Scissors")}}>✂️</button>
      </div><br />

      <div>
        <button id="reset" onClick={()=>{
          setU_score(0),setC_score(0),setRound(0),setCMove(""),setUMove(""),setStreak(0),setHistory([]),setWinner("");
        }}>Reset</button>
      </div>
      <h3>Move History</h3>

      <div>
        {history.map((item, index)=>(
          <div key={index}>
            Round {index+1}: Player {emojiData[item.player]} vs Computer {emojiData[item.computer]} →
            {item.result}
          </div>
        ))}
      </div>
      
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);

