$(function () {
	var $list = $("#ft_list");

	function saveCookie() {
		var items = [];
		$list.children().each(function () {
			items.push($(this).text());
		});
		var expires = new Date();
		expires.setFullYear(expires.getFullYear() + 1);
		document.cookie = "ft_list=" + encodeURIComponent(JSON.stringify(items))
			+ "; expires=" + expires.toUTCString() + "; path=/";
	}

	function createTodo(text) {
		return $("<div>").text(text).on("click", function () {
			if (confirm("Do you want to remove this TO DO?")) {
				$(this).remove();
				saveCookie();
			}
		});
	}

	function loadCookie() {
		var cookies = document.cookie.split(";");
		for (var i = 0; i < cookies.length; i++) {
			var cookie = cookies[i].trim();
			if (cookie.indexOf("ft_list=") === 0) {
				try {
					var items = JSON.parse(decodeURIComponent(cookie.substring(8)));
					for (var j = 0; j < items.length; j++) {
						$list.append(createTodo(items[j]));
					}
				} catch (e) {
					return;
				}
			}
		}
	}

	$("#new").on("click", function () {
		var text = prompt("New TO DO:");
		if (text === null) {
			return;
		}
		text = text.trim();
		if (text === "") {
			return;
		}
		$list.prepend(createTodo(text));
		saveCookie();
	});

	loadCookie();
});
