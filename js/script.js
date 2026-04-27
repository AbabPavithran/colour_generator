const changeBtn = document.getElementById("changeBtn");
const copyBtn = document.getElementById("copyBtn");
const colorCode = document.getElementById("colorCode");
const copiedText = document.getElementById("copiedText");

function getRandomColor() {
  let letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
    console.log(letters)
  }

  return color;
}

changeBtn.addEventListener("click", () => {
  const newColor = getRandomColor();
  document.body.style.backgroundColor = newColor;
  colorCode.innerText = newColor;
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(colorCode.innerText);

  copiedText.style.display = "block";

  setTimeout(() => {
    copiedText.style.display = "none";
  }, 1500);
});