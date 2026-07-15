import './style.css'

let fuel = 10;
let distanceToEarth = 5;
let cargo = 0;

function fly() {
  distanceToEarth -= 1;
  fuel -= 2;
  cargo +=5;
  console.log("you flew closer to Earth.")
};
const scavenge = function() {
 fuel -= 1;
 if (Math.random() < 0.5){
  fuel += 3;
  console.log("Scavenge successful! Found 3 fuel");
 } else {
  console.log("Scavenge failed. Nothing found.");
 }
}
function startGame() {
  const playerName = prompt("What is your name seeker: ")
  console.log("Welcome Comrade " + playerName);
  let loop2 = true;
  while (loop2){
    let loop1 = true;
    let userInput = "";

    while (loop1){
      const input = prompt("Do you want to fly or scavenge");
      if (input === "fly" || input === "scavenge"){
        userInput = input;
        loop1 = false;
      } else {
        console.log("Invalid entry. Please type either 'fly or 'scavenge'.");
      }
    }
    if (userInput === "fly"){
      fly();
    } else {
      scavenge();
    }

    if (distanceToEarth <= 0 && fuel>= 0){
      console.log("Victory! You made it back to Earth with " + cargo + " tons of cargo.");
      loop2 = false;
      return "Win";
    } else if (fuel < 0) {
      console.log("Game Over! You ran out of fuel in the cold vacuum of space.");
      loop2 = false;
      return "lose";
    } else {
      console.log(`You currently have ${fuel} fuel, ${distanceToEarth} distance to get to Earth and ${cargo} cargo. `)
    }
  }
}
startGame();