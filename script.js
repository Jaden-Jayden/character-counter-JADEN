const area = document.getElementById("area");
const char = document.getElementById("char");
const word = document.getElementById("word");

area.addEventListener("input", function () {
	// Count characters
	let content = this.value;
	char.textContent = content.length;

	// Trim spaces (NOTE: trim() must be assigned to work)
	content = content.trim();

	let wordList = content.split(/\s/);

	// Remove empty items
	let words = wordList.filter(function (element) {
		return element !== "";
	});

	// Count words
	word.textContent = content === "" ? 0 : words.length;
});


// ===== MY CODE START =====
const lettersInput = document.getElementById("letters");
const resultsDiv = document.getElementById("results");

function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function updateLetterTracking() {
	const content = area.value;
	const letters = lettersInput.value
		.split(",")
		.map((l) => l.trim())
		.filter(Boolean);

	resultsDiv.innerHTML = "";

	if (!content || letters.length === 0) return;

	const counts = letters.map((letter) => {
		const regex = new RegExp(escapeRegex(letter), "gi");
		const matches = content.match(regex);
		return { letter, count: matches ? matches.length : 0 };
	});

	const maxCount = Math.max(...counts.map((c) => c.count), 1);

	counts.forEach(({ letter, count }) => {
	const percent =
		content.length === 0 ? 0 : (count / content.length) * 100;

	const wrapper = document.createElement("div");

	const label = document.createElement("p");
	label.innerHTML = `
		Letter "<b>${letter}</b>": ${count} times
		<span class="percent">(${percent.toFixed(1)}%)</span>
	`;

	const bar = document.createElement("progress");
	bar.max = 100;
	bar.value = percent;

	bar.style.accentColor =
		percent >= 10 ? "green" : "blue";

	wrapper.appendChild(label);
	wrapper.appendChild(bar);
	resultsDiv.appendChild(wrapper);
});

}

area.addEventListener("input", updateLetterTracking);
lettersInput.addEventListener("input", updateLetterTracking);
/*const message = document.getElementById("message");
const count = document.getElementById("count");
const counte = document.getElementById("counte");



message.addEventListener("input", () => {
	count.innerText = message.value.length;

	counte = wordList.filter(function (element) {
		return element != "";
	});

	counte.textContent = counte.length;
});*/
