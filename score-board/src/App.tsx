import "./App.css";

function App() {
  return (
    <main>

      <div className="board-before"></div>

      <div className="board">

        <section className="header">
          <h1>SCOREBOARD</h1>
          <div className="actions"><button type="button">add player</button>
          <button type="button">reset</button>
          </div>
        </section>

        <section className="scores">

          <div className="score-card">
            <h3 className="player-name">Player1</h3>

            <div className="panel">
              <div className="player-score">0</div>
              <div className="controls">
              <button>+</button>
            </div>
            </div>

            

          </div>

          <div className="score-card">

            <h3 className="player-name">Player2</h3>

            <div className="panel">
              <div className="player-score">1</div>
              <div className="controls">
              <button>+</button> 
            </div>

            
            </div>

          </div>

        </section>

      </div>

    </main>
  );
}

export default App;
