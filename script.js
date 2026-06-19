let health = 20;
let ap = 6;
let currentTurn = "You";

const startingAttributes = {
  might: 3,
  speed: 4,
  resolve: 3,
  focus: 4,
  influence: 2
};

let attributes = { ...startingAttributes };

function setText(id, value) {
  document.getElementById(id).innerText = value;
}

function changeHealth(amount) {
  health += amount;
  if (health < 0) health = 0;
  setText("health", health);
}

function changeAP(amount) {
  ap += amount;
  if (ap < 0) ap = 0;
  setText("ap", ap);
}

function changeAttribute(attribute, amount) {
  attributes[attribute] += amount;

  if (attributes[attribute] < 0) {
    attributes[attribute] = 0;
  }

  setText(attribute, attributes[attribute]);
}

function endTurn() {
  currentTurn = currentTurn === "You" ? "Opponent" : "You";
  setText("turnText", "Current Turn: " + currentTurn);
}

function resetGame() {
  health = 20;
  ap = 6;
  currentTurn = "You";
  attributes = { ...startingAttributes };

  setText("health", health);
  setText("ap", ap);
  setText("turnText", "Current Turn: " + currentTurn);

  for (const attribute in attributes) {
    setText(attribute, attributes[attribute]);
  }
}

function newGame() {
  resetGame();
}
