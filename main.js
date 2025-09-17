const btn = document.getElementById("btn")

btn.addEventListener("click", function () {
  const randomNumber = Math.ceil(Math.random() * 6)
  if (randomNumber === 6) {
    alert(`Your Result Is: ${randomNumber} Nice! You Win`)
  } else {
    alert(`Your Result Is: ${randomNumber} Not Quite Right Try Again`)
  }
})