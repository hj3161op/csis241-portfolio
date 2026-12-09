const action1 = document.querySelector("#action1");
const action2 = document.querySelector("#action2");
const message = document.querySelector("#message");
const count = document.querySelector("#count");

let selected = "";

function chooseSnack(snack) {
  if (snack !== "" && selected === snack) {
    selected = "";
    message.textContent = "Changed my mind!";
    count.textContent = "0";
    return;
  }

  selected = snack;

  if (selected === "") {
    message.textContent = "No snack";
    count.textContent = "0";
  } else {
    message.textContent = selected;
    count.textContent = "1";
  }
}

function popcorn() {
  chooseSnack("Popcorn");
}

function nachos() {
  chooseSnack("Nachos");
}

action1.addEventListener("click", popcorn);
action2.addEventListener("click", nachos);

chooseSnack("");
