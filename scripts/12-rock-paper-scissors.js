 let score = JSON.parse(localStorage.getItem('score')) 
      || {
          wins: 0,
          losses: 0,
          Ties: 0
        };
       
      updateScoreElement()
      // if(!score){
      //   score = {
      //     wins: 0,
      //     losses: 0,
      //     Ties: 0
      //   }
      // }

      
      let isAutoPlaying = false;
      let intervalId ;

      // const autoPlay = () =>{

      // };
      function autoPlay(){
        if(!isAutoPlaying){
        intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            playGame(playerMove)
          },1000);
        isAutoPlaying = true;
        } else {
          clearInterval(intervalId);
          isAutoPlaying = false;
        }
      }
      

      document.querySelector('.js-rock-button')
      .addEventListener('click',() => {
        playGame('rock');
      });
       document.querySelector('.js-paper-button')
      .addEventListener('click',() => {
        playGame('paper');
      });
       document.querySelector('.js-scissors-button')
      .addEventListener('click',() => {
        playGame('scissors');
      });

      // based on key press 
      document.body.addEventListener('keydown',(event) => {
        if(event.key === 'r'){
          playGame('rock');
        }else if (event.key === 'p')  {
          playGame('paper');
        }else if (event.key === 's'){
          playGame('scissors')
        }
      });

      function playGame(playerMove) {
        const computerMove = pickComputerMove();
        console.log(computerMove);
        let result = "";
        if (playerMove === "scissors") {
          if (computerMove === "rock") {
            result = "you lose";
          } else if (computerMove === "paper") {
            result = "you win";
          } else if (computerMove === "scissors") {
            result = "Tie";
          }
        } 

        else if (playerMove === "paper") {
          if (computerMove === "rock") {
            result = "you win";
          } else if (computerMove === "paper") {
            result = "Tie";
          } else if (computerMove === "scissors") {
            result = "you lose";
          }
        } 
        
        else if (playerMove === "rock") {
          if (computerMove === "rock") {
            result = "Tie";
          } else if (computerMove === "paper") {
            result = "you lose";
          } else if (computerMove === "scissors") {
            result = "you win";
          }
        }
        if(result === "you win") {
          score.wins += 1;
        } else if (result === "you lose"){
          score.losses += 1;
        } else if (result === "Tie"){
          score.Ties += 1;
        }
        // localStorage only suupport only strings
        localStorage.setItem('score',JSON.stringify(score));
        
        updateScoreElement()

        document.querySelector('.js-result')
        .innerHTML = result;
        document.querySelector('.js-moves')
        .innerHTML = `
        You 
        <img src="images/${playerMove}.png">
        <img src="images/${computerMove}.png">
        computer`;
      }

      function updateScoreElement() {
        document.querySelector('.js-score')
        .innerHTML = `wins:${score.wins} losses:${score.losses} Ties:${score.Ties}`;
      }
      // function updateResult() {
      //   document.querySelector('.js-result')
      //   .innerHTML =;
      // }

      function pickComputerMove() {
        const randomNum = Math.random();
        let computerMove = "";
        if (randomNum >= 0 && randomNum < 1 / 3) {
          computerMove = "rock";
        } else if (randomNum >= 1 / 3 && randomNum < 2 / 3) {
          computerMove = "paper";
        } else if (randomNum >= 2 / 3 && randomNum < 1) {
          computerMove = "scissors";
        }
        return computerMove;
      }