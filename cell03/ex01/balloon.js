var balloon = document.getElementById("balloon");
var colors = ["red", "green", "blue"];
var colorIndex = 0;
var size = 200;
var MIN_SIZE = 200;
var MAX_SIZE = 420;

function update() {
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", function () {
	size += 10;
	if (size > MAX_SIZE) {
		size = MIN_SIZE;
	}
	colorIndex = (colorIndex + 1) % colors.length;
	update();
});

balloon.addEventListener("mouseleave", function () {
	size -= 5;
	if (size < MIN_SIZE) {
		size = MIN_SIZE;
	}
	colorIndex = (colorIndex - 1 + colors.length) % colors.length;
	update();
});
