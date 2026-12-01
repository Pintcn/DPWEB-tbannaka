$(function () {
	var $balloon = $("#balloon");
	var colors = ["red", "green", "blue"];
	var colorIndex = 0;
	var size = 200;
	var MIN_SIZE = 200;
	var MAX_SIZE = 420;

	function update() {
		$balloon.css({
			"width": size + "px",
			"height": size + "px",
			"background-color": colors[colorIndex]
		});
	}

	$balloon.on("click", function () {
		size += 10;
		if (size > MAX_SIZE) {
			size = MIN_SIZE;
		}
		colorIndex = (colorIndex + 1) % colors.length;
		update();
	});

	$balloon.on("mouseleave", function () {
		size -= 5;
		if (size < MIN_SIZE) {
			size = MIN_SIZE;
		}
		colorIndex = (colorIndex - 1 + colors.length) % colors.length;
		update();
	});
});
