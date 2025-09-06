// votes array
let votes = [0, 0, 0, 0, 0];

// email user (iska dhig inaad soo galisay user)
let currentUser = "xamzaadan4@gmail.com"; // adigu bedel haddii loo baahdo

function vote(candidate) {
  // hubi haddii uu yahay adiga (xamzaadan4@gmail.com)
  if (currentUser === "xamzaadan4@gmail.com") {
    // adiga markasta waad codsan kartaa
    castVote(candidate);
    return;
  }

  // hubi haddii userkan horey u codeeyay
  if (localStorage.getItem("hasVoted")) {
    alert("😔 Macamiil waan ka xunnahay, horay ayaad u codeysay. Mar kale ma codeyn kartid.");
    return;
  }

  // haddii uu yahay user cusub
  castVote(candidate);
  localStorage.setItem("hasVoted", "true"); // calaamadeyn inuu codeeyay
}

// function caawiye oo codka dira
function castVote(candidate) {
  // kordhi codka musharaxa
  votes[candidate - 1]++;
  document.getElementById("votes" + candidate).innerText = votes[candidate - 1];

  // animation effect
  let box = document.querySelectorAll(".candidate")[candidate - 1];
  box.classList.add("voted");
  setTimeout(() => box.classList.remove("voted"), 600);

  // fariin kooban
  alert("✅ Waad u codeysay Musharax " + candidate);
}

// muuji musharaxa ugu guuleystay
function showWinner() {
  let maxVotes = Math.max(...votes);
  let winnerIndex = votes.indexOf(maxVotes) + 1;
  document.getElementById("winner").innerText =
    "🏆 Musharaxa ugu codka badan waa: Musharax " + winnerIndex +
    " oo helay " + maxVotes + " cod";
}
