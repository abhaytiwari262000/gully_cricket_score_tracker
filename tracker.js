let runsForExtras = 1;

let overs;

let wickets;

let teamAChoice;

let firstTeamScore = 1000;

let team;

let teamA;
let teamB;

let innings = 1;

let target = 1000;

function handleHomeClick(event) {
  let teamANameInput = document.getElementById("teamANameInput");
  let teamBNameInput = document.getElementById("teamBNameInput");

  let teamAChoiceInput = document.getElementsByName("batOrBall");

  let teamAChoice = null;

  let numberOfOversInput = document.getElementById("numberOfOvers");
  overs = Number(numberOfOversInput.value);

  let numberOfWicketsInput = document.getElementById("numberOfWickets");
  wickets = Number(numberOfWicketsInput.value);

  let noExtraRuns = document.getElementById("extraRuns");

  if (noExtraRuns != null && noExtraRuns.checked) {
    runsForExtras = 0;
  }

  for (let i = 0; i < teamAChoiceInput.length; i++) {
    if (teamAChoiceInput[i].checked) {
      if (teamAChoiceInput[i].value == "Bat") {
        teamAChoice = "Bat";
      } else {
        teamAChoice = "Ball";
      }
    }
  }
  teamAName = teamANameInput.value;

  teamBName = teamBNameInput.value;

  teamA = new Team(teamAName);
  teamB = new Team(teamBName);

  if (teamAChoice == "Bat") {
    team = teamA;
  } else {
    team = teamB;
  }

  let firstSection = document.getElementById("firstSection");
  let mainSection = document.getElementById("mainSection");

  firstSection.classList.add("hideSection");
  mainSection.classList.remove("hideSection");
}

class Team {
  constructor(teamName) {
    this.name = teamName;
    this.score = 0;
    this.wickets = 0;
    this.oversPlayed = 0;
    this.overScores = [];
    this.overScoresIndex = 0;
    this.currentBall = 0;
  }
}

function refreshScoreCard() {
  const currentScore = document.getElementById("currentScore");
  currentScore.innerHTML = team.name + ": " + team.score + "/" + team.wickets;
}

function refreshCurrentOvers() {
  let oversPlayed = team.oversPlayed;
  let currentBall = team.currentBall;

  if (currentBall == 6) {
    currentBall = 0;
    oversPlayed += 1;
  }

  let currentOvers = document.getElementById("currentOvers");

  currentOvers.innerHTML = "Overs:" + oversPlayed + "." + currentBall;
}

function matchOver(secondTeamWon) {
  if (secondTeamWon==1) {
    window.alert(team.name + "Won!");
    
  } else if(secondTeamWon==0) {
    window.alert(team.name + "Lost..");
    
  }
  else{
    window.alert("Match draw");
  }
  window.location.reload();
}
function refreshTargetCard() {
  if (innings == 2) {
    let currentOvers = team.oversPlayed;
    let currentBalls = team.currentBall;

    let ballsRemaining = (overs - currentOvers - 1) * 6 + (6 - currentBalls);

    let targetH3 = document.getElementById("target");

    targetH3.innerHTML = "Need " + target + " in " + ballsRemaining;
  }
}

function refresh() {
  refreshCurrentOvers();
  refreshScoreCard();
  refreshTargetCard();
  refreshOversArray();
}
function createScoreArrayElement(score) {
  let src = "utils/" + score + ".png";

  console.log(src);
  const element = document.createElement("img");
  element.setAttribute("src", src);

  element.setAttribute("class", "scoreImages");

  return element;
}
function refreshOversArray() {

  let divElement = document.getElementById("scoreArray");

  let scores = team.overScores;
  let length = scores.length;

  

  if (length == 0) {
    divElement.innerHTML = "";
    return;
  }

  let index = length - 1;

  let event = scores[index];
  console.log("event", event);
  const element = createScoreArrayElement(event);
  divElement.appendChild(element);
}

function checkIfInningsOver() {
  if (innings == 2 && target <= 0) {
    matchOver(1);
    return;
  }

  if (team.oversPlayed >= overs || team.wickets == wickets) {
    if (innings == 1) {
      firstTeamScore = team.score;
      if (team == teamA) {
        team = teamB;
      } else {
        team = teamA;
      }

      innings = 2;
      target = firstTeamScore - team.score;

      mainSection.classList.add("hideSection");
      let inningsOverElement = document.getElementById("inningsOver");

      inningsOverElement.innerHTML = "Second innings"

      setTimeout(function(){
        refresh()
        mainSection.classList.remove("hideSection");
      },3000);



    } else {
      if(target==1){
        matchOver(2);
      }
      else{
        matchOver(0);
      }
      
    }
  }
}

function ball(runs, wicket, balls, extra) {
  team.currentBall += balls;
  team.score += runs;
  if (innings == 2) {
    target = firstTeamScore - team.score;
  }

  team.wickets += wicket;

  if (wicket == 1) {
    team.overScores.push("W");
  } else if (balls == 0) {
    team.overScores.push(extra);
  } else {
    team.overScores.push(runs);
  }

  refresh();

  
  if (team.currentBall == 6) {
    team.oversPlayed += 1;
    team.overScores = [];
    team.currentBall = 0;
    refreshOversArray();
  }


  checkIfInningsOver();
}

function handleClickOnZero() {
  ball(0, 0, 1);
}

function handleClickOnOne() {
  ball(1, 0, 1);
}

function handleClickOnTwo() {
  ball(2, 0, 1);
}

function handleClickOnThree() {
  ball(3, 0, 1);
}

function handleClickOnFour() {
  ball(4, 0, 1);
}

function handleClickOnSix() {
  ball(6, 0, 1);
}

function handleWicket() {
  ball(0, 1, 1);
}

function handleWide() {
  ball(runsForExtras, 0, 0, "WI");
}

function handleNo() {
  ball(runsForExtras, 0, 0, "NO");
}
