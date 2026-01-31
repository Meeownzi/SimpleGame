let square = document.getElementById("square");

square.addEventListener("mousemove", function() {
  let x = Math.random() * (window.innerWidth - 60);
  let y = Math.random() * (window.innerHeight - 60);
    square.style.left = x + "px";
    square.style.top = y + "px";
});

square.addEventListener("click", function() {
    alert("You Win! 🥳");
});

