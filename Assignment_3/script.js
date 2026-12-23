
// QUESTION 1: Save favorite color

document.getElementById("saveColor").addEventListener("click", function () {
    localStorage.setItem("favColor", "Blue");
});

document.getElementById("showColor").addEventListener("click", function () {
    let color = localStorage.getItem("favColor");
    document.getElementById("colorOutput").innerHTML = color;
});


// QUESTION 2–3: Save and display age

document.getElementById("saveAge").addEventListener("click", function () {
    let age = document.getElementById("ageInput").value;

    if (age == "") return;

    localStorage.setItem("userAge", age);
    showAge();
});

function showAge() {
    let age = localStorage.getItem("userAge");

    document.getElementById("ageOutput").innerHTML =
        age == null ? "Age not found" : age;
}

showAge();


// QUESTION 4: Save and get city

function saveCity(city) {
    localStorage.setItem("city", city);
}

function getCity() {
    return localStorage.getItem("city") || "Not found";
}

document.getElementById("saveCity").addEventListener("click", function () {
    let city = document.getElementById("cityInput").value;
    saveCity(city);
});

document.getElementById("getCity").addEventListener("click", function () {
    document.getElementById("cityOutput").innerHTML = getCity();
});


// QUESTION 5: Save profile details

document.getElementById("saveProfile").addEventListener("click", function () {
    localStorage.setItem("userName", "Alex");
    localStorage.setItem("hobby", "Reading");
    localStorage.setItem("country", "India");
});

document.getElementById("showProfile").addEventListener("click", function () {
    document.getElementById("profileOutput").innerHTML =
        localStorage.getItem("userName") + "<br>" +
        localStorage.getItem("hobby") + "<br>" +
        localStorage.getItem("country");
});


// QUESTION 6: Save siblings as number

document.getElementById("saveSiblings").addEventListener("click", function () {
    let siblings = Number(document.getElementById("siblingsInput").value);

    localStorage.setItem("siblings", JSON.stringify(siblings));

    let result = JSON.parse(localStorage.getItem("siblings"));

    document.getElementById("siblingsOutput").innerHTML =
        result + " " + typeof result;
});


// QUESTION 7–8: Notifications toggle

function showNotifications() {
    let status = JSON.parse(
        localStorage.getItem("notificationsEnabled") || "false"
    );

    document.getElementById("notificationOutput").innerHTML =
        status ? "Notifications On" : "Notifications Off";
}

document.getElementById("notificationToggle").addEventListener("click", function () {
    let status = JSON.parse(
        localStorage.getItem("notificationsEnabled") || "false"
    );

    localStorage.setItem("notificationsEnabled", JSON.stringify(!status));

    showNotifications();
});

showNotifications();


// QUESTION 9: Score counter

let score = Number(localStorage.getItem("score")) || 0;

function displayScore() {
    document.getElementById("scoreOutput").innerHTML = score;
}

document.getElementById("addScore").addEventListener("click", function () {
    score = score + 10;
    localStorage.setItem("score", score);
    displayScore();
});

displayScore();


// QUESTION 10: Floating number

document.getElementById("saveFloat").addEventListener("click", function () {
    localStorage.setItem("floatingNumber", JSON.stringify(4.75));

    let number = JSON.parse(localStorage.getItem("floatingNumber"));

    document.getElementById("floatOutput").innerHTML =
        number + " " + typeof number;
});


// QUESTION 11: Save and remove dummy data

document.getElementById("saveDummy").addEventListener("click", function () {
    localStorage.setItem("dummyName", "Alex");
    localStorage.setItem("dummyHobby", "Gaming");
    localStorage.setItem("dummyCountry", "India");
});

document.getElementById("removeDummy").addEventListener("click", function () {
    localStorage.removeItem("dummyHobby");
    document.getElementById("dummyOutput").innerHTML = "Hobby removed";
});


// QUESTION 12: Clear localStorage

document.getElementById("resetStorage").addEventListener("click", function () {
    if (confirm("Are you sure?")) {
        localStorage.clear();
        document.getElementById("resetOutput").innerHTML = "All data cleared";
        location.reload();
    }
});


// QUESTION 13: Delete individual keys

let keys = ["itemOne", "itemTwo", "itemThree", "itemFour"];

keys.forEach(function (key) {
    localStorage.setItem(key, "Sample data");
});

document.querySelectorAll(".removeKey").forEach(function (button) {
    button.addEventListener("click", function () {
        let key = this.dataset.removeKey;
        localStorage.removeItem(key);
        document.getElementById("keysOutput").innerHTML =
            key + " deleted";
    });
});


// QUESTION 14–16: Movies app

let defaultMovies = [
    "Inception",
    "Interstellar",
    "3 Idiots",
    "Coco",
    "The Dark Knight"
];

function saveMovies(movies) {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function displayMovies() {
    let movies = JSON.parse(localStorage.getItem("movies") || "[]");

    let list = document.getElementById("movieList");
    list.innerHTML = "";

    movies.forEach(function (movie, index) {
        let li = document.createElement("li");
        li.innerHTML = movie;

        let btn = document.createElement("button");
        btn.innerHTML = "Delete";

        btn.addEventListener("click", function () {
            movies.splice(index, 1);
            saveMovies(movies);
            displayMovies();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}

document.getElementById("saveMovies").addEventListener("click", function () {
    saveMovies(defaultMovies);
    displayMovies();
});

document.getElementById("addMovie").addEventListener("click", function () {
    let movie = document.getElementById("movieInput").value.trim();

    if (movie == "") return;

    let movies = JSON.parse(localStorage.getItem("movies") || "[]");

    movies.push(movie);

    saveMovies(movies);
    document.getElementById("movieInput").value = "";

    displayMovies();
});

displayMovies();


// QUESTION 17–18: Skills app

let defaultSkills = [
    { name: "HTML", learned: false },
    { name: "CSS", learned: false },
    { name: "JavaScript", learned: false },
    { name: "Python", learned: false }
];

function displaySkills() {
    let skills = JSON.parse(
        localStorage.getItem("skills") || JSON.stringify(defaultSkills)
    );

    let list = document.getElementById("skillsList");
    list.innerHTML = "";

    skills.forEach(function (skill, index) {
        let li = document.createElement("li");

        li.innerHTML = skill.name;
        li.className = skill.learned ? "learned" : "not-learned";

        let btn = document.createElement("button");

        btn.innerHTML = skill.learned ? "Undo" : "Learned";

        btn.addEventListener("click", function () {
            skills[index].learned = !skills[index].learned;

            localStorage.setItem("skills", JSON.stringify(skills));

            displaySkills();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}

displaySkills();


// QUESTION 19–20: Theme selector

function applyTheme(theme) {
    document.body.style.backgroundColor =
        theme == "dark" ? "black" :
            theme == "blue" ? "lightblue" : "#f2f2f2";

    document.body.style.color =
        theme == "dark" ? "white" : "black";
}

let savedTheme = localStorage.getItem("theme") || "light";

document.getElementById("themeSelect").value = savedTheme;
applyTheme(savedTheme);

document.getElementById("themeSelect").addEventListener("change", function () {
    localStorage.setItem("theme", this.value);
    applyTheme(this.value);
});


// QUESTION 21: Font size

function applyFontSize(size) {
    document.body.classList.remove(
        "small-font", "medium-font", "large-font"
    );

    document.body.classList.add(size + "-font");
}

let font = localStorage.getItem("fontSize") || "medium";

document.getElementById("fontSizeSelect").value = font;
applyFontSize(font);

document.getElementById("fontSizeSelect").addEventListener("change", function () {
    localStorage.setItem("fontSize", this.value);
    applyFontSize(this.value);
});


// QUESTION 22–24: Feedback draft

let nameInput = document.getElementById("feedbackName");
let feedbackInput = document.getElementById("feedbackText");

nameInput.value = localStorage.getItem("feedbackName") || "";
feedbackInput.value = localStorage.getItem("feedbackText") || "";

function saveDraft() {
    localStorage.setItem("feedbackName", nameInput.value);
    localStorage.setItem("feedbackText", feedbackInput.value);
}

nameInput.addEventListener("input", saveDraft);
feedbackInput.addEventListener("input", saveDraft);

document.getElementById("discardDraft").addEventListener("click", function () {
    localStorage.removeItem("feedbackName");
    localStorage.removeItem("feedbackText");

    nameInput.value = "";
    feedbackInput.value = "";

    document.getElementById("draftOutput").innerHTML = "Draft discarded";
});


// QUESTION 25: Newsletter email

let email = document.getElementById("newsletterEmail");
let checkbox = document.getElementById("saveEmail");

email.value = localStorage.getItem("newsletterEmail") || "";

checkbox.checked = email.value !== "";

checkbox.addEventListener("change", function () {
    if (this.checked && email.value.trim() !== "") {
        localStorage.setItem("newsletterEmail", email.value);
    } else {
        localStorage.removeItem("newsletterEmail");
    }
});

email.addEventListener("input", function () {
    if (checkbox.checked) {
        localStorage.setItem("newsletterEmail", this.value);
    }
});


// QUESTION 26: Notes app

function displayNotes() {
    let notes = JSON.parse(localStorage.getItem("notes") || "[]");

    let list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach(function (note, index) {
        let li = document.createElement("li");
        li.innerHTML = note;

        let btn = document.createElement("button");
        btn.innerHTML = "Delete";

        btn.addEventListener("click", function () {
            notes.splice(index, 1);

            localStorage.setItem("notes", JSON.stringify(notes));
            displayNotes();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });
}

document.getElementById("addNote").addEventListener("click", function () {
    let note = document.getElementById("noteInput").value.trim();

    if (note == "") return;

    let notes = JSON.parse(localStorage.getItem("notes") || "[]");

    notes.push(note);

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteInput").value = "";

    displayNotes();
});

displayNotes();


// QUESTION 27: Recently viewed products

function displayRecent() {
    let products = JSON.parse(
        localStorage.getItem("recentProducts") || "[]"
    );

    document.getElementById("recentOutput").innerHTML =
        products.length ? products.join(", ") : "Nothing viewed yet";
}

document.querySelectorAll(".product").forEach(function (button) {
    button.addEventListener("click", function () {
        let product = this.dataset.product;

        let products = JSON.parse(
            localStorage.getItem("recentProducts") || "[]"
        );

        products = products.filter(function (item) {
            return item != product;
        });

        products.unshift(product);
        products = products.slice(0, 3);

        localStorage.setItem("recentProducts", JSON.stringify(products));

        displayRecent();
    });
});

displayRecent();


// QUESTION 28: Mood tracker

function displayMood() {
    let mood = JSON.parse(localStorage.getItem("dailyMood") || "null");

    document.getElementById("moodOutput").innerHTML =
        mood ? mood.mood + " - " + mood.date : "No mood saved";
}

document.getElementById("saveMood").addEventListener("click", function () {
    let mood = document.getElementById("moodSelect").value;

    let data = {
        mood: mood,
        date: new Date().toLocaleDateString()
    };

    localStorage.setItem("dailyMood", JSON.stringify(data));

    displayMood();
});

displayMood();


// QUESTION 29: Expense tracker

function displayExpenses() {
    let expenses = JSON.parse(
        localStorage.getItem("expenses") || "[]"
    );

    let list = document.getElementById("expenseList");
    list.innerHTML = "";

    let total = 0;

    expenses.forEach(function (expense, index) {
        total += expense.amount;

        let li = document.createElement("li");
        li.innerHTML = expense.name + " - ₹" + expense.amount;

        let btn = document.createElement("button");
        btn.innerHTML = "Delete";

        btn.addEventListener("click", function () {
            expenses.splice(index, 1);

            localStorage.setItem("expenses", JSON.stringify(expenses));

            displayExpenses();
        });

        li.appendChild(btn);
        list.appendChild(li);
    });

    document.getElementById("expenseTotal").innerHTML =
        "Total: ₹" + total;
}

document.getElementById("addExpense").addEventListener("click", function () {
    let name = document.getElementById("expenseName").value.trim();
    let amount = Number(document.getElementById("expenseAmount").value);

    if (name == "" || document.getElementById("expenseAmount").value == "" ||
        amount < 0 || !Number.isFinite(amount)) {
        alert("Enter valid details");
        return;
    }

    let expenses = JSON.parse(localStorage.getItem("expenses") || "[]");

    expenses.push({
        name: name,
        amount: amount
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
});

displayExpenses();


// QUESTION 30: Favorite quotes

let quotes = [
    "Believe in yourself.",
    "Never give up.",
    "Dream big.",
    "Work hard.",
    "Stay positive."
];

function displayQuotes() {
    let favorites = JSON.parse(
        localStorage.getItem("favoriteQuotes") || "[]"
    );

    let container = document.getElementById("quotesList");
    container.innerHTML = "";

    quotes.forEach(function (quote) {
        let p = document.createElement("p");
        p.innerHTML = quote + " ";

        let btn = document.createElement("button");

        btn.innerHTML = favorites.includes(quote) ?
            "Remove Favorite" : "Add Favorite";

        btn.addEventListener("click", function () {
            if (favorites.includes(quote)) {
                favorites = favorites.filter(function (item) {
                    return item != quote;
                });
            } else {
                favorites.push(quote);
            }

            localStorage.setItem(
                "favoriteQuotes",
                JSON.stringify(favorites)
            );

            displayQuotes();
        });

        p.appendChild(btn);
        container.appendChild(p);
    });

    let list = document.getElementById("favoriteQuotes");
    list.innerHTML = "";

    favorites.forEach(function (quote) {
        let li = document.createElement("li");
        li.innerHTML = quote;
        list.appendChild(li);
    });
}

displayQuotes();
