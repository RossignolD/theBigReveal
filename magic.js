function calculate() {
  for (const id of [
    "playerPenny",
    "playerNickel",
    "playerDime",
    "playerQuarter",
  ]) {
    document.getElementById(id).innerText = "";
  }

  const input = Number(document.getElementById("search-input").value);
  if (!Number.isSafeInteger(input) || input <= 0) return;
  let penny = input % 5;
  let dime = (input - 2) % 4 || 4;
  let nickel = (Math.floor(input / 5) + 3 * dime) % 5;
  let playerArray = [];
  let fullArray = ["A", "B", "C", "D"];

  if (penny == 1) {
    document.getElementById("playerPenny").innerText = "Player D";
    playerArray.push("D");
  } else if (penny == 2) {
    document.getElementById("playerPenny").innerText = "Player C";
    playerArray.push("C");
  } else if (penny == 3) {
    document.getElementById("playerPenny").innerText = "Player B";
    playerArray.push("B");
  } else if (penny == 4) {
    document.getElementById("playerPenny").innerText = "Player A";
    playerArray.push("A");
  }

  if (dime == 1) {
    document.getElementById("playerDime").innerText = "Player D";
    playerArray.push("D");
  } else if (dime == 2) {
    document.getElementById("playerDime").innerText = "Player C";
    playerArray.push("C");
  } else if (dime == 3) {
    document.getElementById("playerDime").innerText = "Player B";
    playerArray.push("B");
  } else if (dime == 4) {
    document.getElementById("playerDime").innerText = "Player A";
    playerArray.push("A");
  }

  if (nickel == 1) {
    document.getElementById("playerNickel").innerText = "Player D";
    playerArray.push("D");
  } else if (nickel == 2) {
    document.getElementById("playerNickel").innerText = "Player C";
    playerArray.push("C");
  } else if (nickel == 3) {
    document.getElementById("playerNickel").innerText = "Player B";
    playerArray.push("B");
  } else if (nickel == 4) {
    document.getElementById("playerNickel").innerText = "Player A";
    playerArray.push("A");
  }

  let remainingPlayer = fullArray.filter((x) => !playerArray.includes(x));
  document.getElementById("playerQuarter").innerText =
    "Player " + remainingPlayer[0];
}
