const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const question = document.querySelector(".question-container");
const result = document.querySelector(".result-container");
const sound = document.getElementById("yesSound");

yesBtn.addEventListener("click", () => {
  sound.play();               
  question.style.display = "none";
  result.style.display = "block";
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 250;
  const y = Math.random() * 80;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});
