

function getText() {
    return document.getElementById("userText").value;
}


function showResult(value) {
    document.getElementById("result").textContent = value;
}


function countVowels() {
    const matches = getText().match(/[aeiou]/gi);

    showResult("Number of vowels: " +
        (matches ? matches.length : 0));
}

function countConsonants() {
    const matches = getText().match(/[bcdfghjklmnpqrstvwxyz]/gi);

    showResult("Number of consonants: " +
        (matches ? matches.length : 0));
}

function countSpaces() {
    const matches = getText().match(/ /g);

    showResult("Number of spaces: " +
        (matches ? matches.length : 0));
}

function countLines() {
    const text = getText();

    showResult("Number of lines: " +
        (text.length === 0 ? 0 :
        text.split(/\r\n|\r|\n/).length));
}

function toLower() {
    showResult(getText().toLowerCase());
}


function toUpper() {
    showResult(getText().toUpperCase());
}


function toTitleCase() {
    const result = getText()
        .toLowerCase()
        .replace(/\b[a-z]/g, letter =>
            letter.toUpperCase());

    showResult(result);
}


function checkPalindrome() {
    const cleaned = getText()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    if (!cleaned) {
        showResult("Please enter a string.");
        return;
    }

    if (cleaned === [...cleaned].reverse().join("")) {
        showResult("It is a palindrome.");
    } else {
        showResult("It is not a palindrome.");
    }
}

function extractFirstWord() {
    const text = getText().trim();

    if (text === "") {
        showResult("Please enter a string.");
        return;
    }

    const words = text.split(/\s+/);

    showResult("First word: " + words[0]);
}

function replaceSpaces() {
    showResult(getText().replace(/ /g, "-"));
}


function reverseString() {
    showResult([...getText()].reverse().join(""));
}
function sortWords() {
    const words = getText()
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    showResult(
        words.sort((a, b) =>
            a.localeCompare(b)).join(" ")
    );
}

function reverseWordOrder() {
    const words = getText()
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    showResult(words.reverse().join(" "));
}

function splitWords() {
    const words = getText()
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    showResult(
        words.length ? words.join("\n") :
        "Please enter a string."
    );
}

function countCharacter() {
    const character = prompt("Enter the character to count:");

    if (character === null) {
        return;
    }

    if (character.length !== 1) {
        showResult("Please enter exactly one character.");
        return;
    }

    const count = [...getText()].filter(ch =>
        ch.toLowerCase() === character.toLowerCase()
    ).length;

    showResult(
        `Character "${character}" occurs ${count} time(s).`
    );
}


function removeSpecial() {
    showResult(
        getText().replace(/[^a-zA-Z0-9\s]/g, "")
    );
}

function sameStartEnd() {
    const text = getText().trim();

    if (text === "") {
        showResult("Please enter a string.");
        return;
    }

    const first = text[0].toLowerCase();
    const last = text[text.length - 1].toLowerCase();

    if (first === last) {
        showResult(
            "String starts and ends with the same character."
        );
    } else {
        showResult(
            "String does not start and end with the same character."
        );
    }
}


function clearResult() {
    document.getElementById("result").textContent =
        "Result will be displayed here.";
}
