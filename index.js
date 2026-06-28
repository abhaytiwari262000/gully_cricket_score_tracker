function handleHomeClick(event) {
  let teamANameInput = document.getElementById("teamANameInput");
  let teamBNameInput = document.getElementById("teamBNameInput");

  let teamAChoiceInput = document.getElementsByName("batOrBall");

  let teamAChoice = null;

  let numberOfOversInput = document.getElementById("numberOfOvers");
  let extraRuns = document.getElementById("extraRuns");

  for (let i = 0; i < teamAChoiceInput.length; i++) {
    if (teamAChoiceInput[i].checked) {
      if (teamAChoiceInput[i].value == "Bat") {
        teamAChoice = "Bat";
      } else {
        teamAChoice = "Ball";
      }
    }
  }

  let context = {
    teamAName: teamANameInput.value,
    teamBName: teamBNameInput.value,
    teamAChoice: "Bat",
    overs: numberOfOversInput.value,
    noRunsForExtras: extraRuns.checked,
  };

  let strigifiedContext = JSON.stringify(context);

  localStorage.setItem("context", strigifiedContext);
}
