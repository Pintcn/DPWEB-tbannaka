var list = document.getElementById("ft_list");
var newButton = document.getElementById("new");

function saveCookie() {
	var items = [];
	for (var i = 0; i < list.children.length; i++) {
		items.push(list.children[i].textContent);
	}
	var expires = new Date();
	expires.setFullYear(expires.getFullYear() + 1);
	document.cookie = "ft_list=" + encodeURIComponent(JSON.stringify(items))
		+ "; expires=" + expires.toUTCString() + "; path=/";
}

function loadCookie() {
	var cookies = document.cookie.split(";");
	for (var i = 0; i < cookies.length; i++) {
		var cookie = cookies[i].trim();
		if (cookie.indexOf("ft_list=") === 0) {
			try {
				var items = JSON.parse(decodeURIComponent(cookie.substring(8)));
				for (var j = 0; j < items.length; j++) {
					list.appendChild(createTodo(items[j]));
				}
			} catch (e) {
				return;
			}
		}
	}
}

function createTodo(text) {
	var todo = document.createElement("div");
	todo.textContent = text;
	todo.addEventListener("click", function () {
		if (confirm("Do you want to remove this TO DO?")) {
			list.removeChild(todo);
			saveCookie();
		}
	});
	return todo;
}

newButton.addEventListener("click", function () {
	var text = prompt("New TO DO:");
	if (text === null) {
		return;
	}
	text = text.trim();
	if (text === "") {
		return;
	}
	list.insertBefore(createTodo(text), list.firstChild);
	saveCookie();
});

loadCookie();
