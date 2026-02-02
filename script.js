const area = document.getElementById("area");
const char = document.getElementById("char");
const counte = document.getElementById("word");

area.addEventListener("input", function () {
	// Count characters
	const content = this.value;
	char.textContent = content.length;

	// Remove empty spaces from start and end
	content.trim();
	console.log(content);

	const wordList = content.split(/\s/);

	// Remove spaces from between words
	const words = wordList.filter(function (element) {
		return element != "";
	});

	// Count words
	word.textContent = words.length;
});

let MeterValue = document.getElementById("myMeter")
let myTextArea = document.getElementById("area")

    function increase() {
        var length = myTextArea.value.length;
        value = length;
        MeterValue.setAttribute("value",value);
        document.getElementById("conterPlace")
    }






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
