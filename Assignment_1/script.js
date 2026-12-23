//Q1
let p1 = document.getElementById("demo");
let btn10 = document.getElementById("btn10");

btn10.addEventListener("click", function() {
    p1.innerHTML = "Text Changed Successfully!";
});




//Q2
let h = document.getElementById("heading");
let btn2 = document.getElementById("btn2");

btn2.addEventListener("click", function() {
    h.style.color = "white";
    h.style.fontSize = "40px";
    h.style.backgroundColor = "blue";
});





//Q3
let box3 = document.getElementById("box");
let btn3 = document.getElementById("btn");

let flag3 = 0;

btn3.addEventListener("click", function() {

    if (flag3 == 0) {
        box3.innerHTML = "Welcome!";
        box3.style.backgroundColor = "lightblue";
        flag3 = 1;
    }
    else {
        box3.innerHTML = "Hello!";
        box3.style.backgroundColor = "yellow";
        flag3 = 0;
    }

});




// Q4
let input = document.getElementById("input");
let count1 = document.getElementById("count");

input.addEventListener("input", function () {

    let len = input.value.length;

    count1.innerHTML = "Characters: " + len;

    if (len > 40) {
        count1.style.color = "red";
    }
    else {
        count1.style.color = "black";
    }

});




//q5
let form = document.getElementById("myForm");
let name = document.getElementById("name");
let msg = document.getElementById("message");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    msg.innerHTML = "Thank you, " + name.value + "!";

    name.value = "";

});




//q6
let box = document.getElementById("boxer");

document.addEventListener("keydown", function (event) {

    if (event.key == " ") {

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        box.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
        // box.style.backgroundColor="rgb("+r+","+g+","+b+")"
    }

});





//q7

let count = document.getElementById("counter");

let num = 0;

document.getElementById("inc").addEventListener("click", function () {
    num += 1;
    update();
});

document.getElementById("dec").addEventListener("click", function () {
    num -= 1;
    update();
});

document.getElementById("reset").addEventListener("click", function () {
    num = 0;
    update();
});

function update() {

    count.innerHTML = num;

    if (num > 0) {
        count.style.color = "green";
    }
    else if (num < 0) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }

}




//q8

let btn1 = document.getElementById("btn1");

let flag = 0;

btn1.addEventListener("click", function () {

    if (flag == 0) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        btn1.innerHTML = "Light Mode";

        flag = 1;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        btn1.innerHTML = "Dark Mode";

        flag = 0;

    }

});






//q9
let quotes = [
    {text: "Believe in yourself.",author: "kamlesh"},
    {text: "give up.",author: "Winston Churchill"},
    {text: "Dream big and work hard.",author: "raman"},
    {text: "Practice makes perfect.",author: "helen keller"}
];

let q = document.getElementById("quote");
let a1 = document.getElementById("author");
let btn = document.getElementById("btn9");

btn.addEventListener("click", function () {

    let x = Math.floor(Math.random() * quotes.length);

    q.innerHTML = quotes[x].text;
    a1.innerHTML = "~"+quotes[x].author;

});





//q10
let task = document.getElementById("task");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.addEventListener("click", function() {

    if (task.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = task.value + " ";

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(del);

    list.appendChild(li);

    task.value = "";

});



// Q11
let p11 = document.getElementById("q11Para");
let btn11 = document.getElementById("q11Btn");

btn11.addEventListener("click", function() {
    p11.innerHTML = "Button was clicked!";
});


// Q12
let h12 = document.getElementById("q12Heading");
let btn12 = document.getElementById("q12Btn");

btn12.addEventListener("click", function() {
    h12.innerHTML = "New Title Updated";
});


// Q13
let div13 = document.getElementById("q13Div");
let btn13 = document.getElementById("q13Btn");

btn13.addEventListener("click", function() {
    div13.innerHTML = "Content loaded successfully";
});


// Q14
let first14 = document.getElementById("q14First");
let second14 = document.getElementById("q14Second");
let btn14 = document.getElementById("q14Btn");

btn14.addEventListener("click", function() {
    first14.innerHTML = second14.innerHTML;
});


// Q15
let status15 = document.getElementById("q15Status");
let btn15 = document.getElementById("q15Btn");

btn15.addEventListener("click", function() {
    status15.innerHTML = "Process completed";
});


// Q16
let heading16 = document.getElementById("q16Heading");
let btn16 = document.getElementById("q16Btn");

btn16.addEventListener("click", function() {
    heading16.style.color = "purple";
    heading16.style.fontSize = "28px";
    heading16.style.backgroundColor = "lightyellow";
});


// Q17
let box17 = document.getElementById("q17Box");
let btn17 = document.getElementById("q17Btn");

btn17.addEventListener("click", function() {
    box17.style.border = "3px solid green";
    box17.style.padding = "30px";
});


// Q18
let para18 = document.getElementById("q18Para");
let btn18 = document.getElementById("q18Btn");

btn18.addEventListener("click", function() {
    para18.style.fontFamily = "Courier New";
    para18.style.color = "darkblue";
});


// Q19
let card19 = document.getElementById("q19Card");
let btn19 = document.getElementById("q19Btn");

btn19.addEventListener("click", function() {
    card19.style.boxShadow = "2px 2px 10px gray";
    card19.style.backgroundColor = "lightgray";
});


// Q20
let btn20 = document.getElementById("q20Btn");

btn20.addEventListener("click", function() {
    document.body.style.backgroundColor = "pink";
});


// Q21
let box21 = document.getElementById("q21Box");
let btn21 = document.getElementById("q21Btn");

let flag21 = 0;

btn21.addEventListener("click", function() {

    if (flag21 == 0) {
        box21.innerHTML = "Unlocked";
        box21.style.backgroundColor = "lightgreen";
        flag21 = 1;
    }
    else {
        box21.innerHTML = "Locked";
        box21.style.backgroundColor = "lightgray";
        flag21 = 0;
    }

});


// Q22
let btn22 = document.getElementById("q22Btn");

let flag22 = 0;

btn22.addEventListener("click", function() {

    if (flag22 == 0) {
        btn22.innerHTML = "Hide";
        btn22.style.backgroundColor = "lightgreen";
        flag22 = 1;
    }
    else {
        btn22.innerHTML = "Show";
        btn22.style.backgroundColor = "lightcoral";
        flag22 = 0;
    }

});


// Q23
let message23 = document.getElementById("q23Message");
let btn23 = document.getElementById("q23Btn");

let flag23 = 0;

btn23.addEventListener("click", function() {

    if (flag23 == 0) {
        message23.innerHTML = "Success!";
        message23.style.backgroundColor = "lightgreen";
        message23.style.color = "green";
        flag23 = 1;
    }
    else {
        message23.innerHTML = "Error!";
        message23.style.backgroundColor = "lightcoral";
        message23.style.color = "red";
        flag23 = 0;
    }

});


// Q24
let status24 = document.getElementById("q24Status");
let btn24 = document.getElementById("q24Btn");

let flag24 = 0;

btn24.addEventListener("click", function() {

    if (flag24 == 0) {
        status24.innerHTML = "Offline";
        status24.style.color = "gray";
        flag24 = 1;
    }
    else {
        status24.innerHTML = "Online";
        status24.style.color = "green";
        flag24 = 0;
    }

});


// Q25
let para25 = document.getElementById("q25Para");
let btn25 = document.getElementById("q25Btn");

let flag25 = 0;

btn25.addEventListener("click", function() {

    if (flag25 == 0) {
        para25.style.color = "white";
        para25.style.backgroundColor = "black";
        flag25 = 1;
    }
    else {
        para25.style.color = "black";
        para25.style.backgroundColor = "white";
        flag25 = 0;
    }

});


// Q26
let input26 = document.getElementById("q26Input");
let count26 = document.getElementById("q26Count");

input26.addEventListener("input", function() {

    let len = input26.value.length;

    count26.innerHTML = "Characters: " + len;

    if (len > 35) {
        count26.style.color = "red";
    }
    else {
        count26.style.color = "black";
    }

});


// Q27
let textarea27 = document.getElementById("q27Textarea");
let count27 = document.getElementById("q27Count");

textarea27.addEventListener("input", function() {

    let remaining = 80 - textarea27.value.length;

    count27.innerHTML = "Characters remaining: " + remaining;

    if (remaining < 15) {
        count27.style.color = "red";
    }
    else {
        count27.style.color = "black";
    }

});


// Q28
let input28 = document.getElementById("q28Input");
let count28 = document.getElementById("q28Count");

input28.addEventListener("input", function() {

    let len = input28.value.length;

    count28.innerHTML = "Characters: " + len;

    if (len >= 25) {
        input28.style.border = "2px solid orange";
    }
    else {
        input28.style.border = "1px solid gray";
    }

});


// Q29
let password29 = document.getElementById("q29Password");
let count29 = document.getElementById("q29Count");

password29.addEventListener("input", function() {

    let len = password29.value.length;

    count29.innerHTML = "Length: " + len;

    if (len >= 8) {
        count29.style.color = "green";
    }
    else {
        count29.style.color = "black";
    }

});


// Q30
let search30 = document.getElementById("q30Search");
let count30 = document.getElementById("q30Count");

search30.addEventListener("input", function() {

    let len = search30.value.length;

    count30.innerHTML = "Characters: " + len;

    if (len > 40) {
        count30.style.color = "red";
        count30.style.fontWeight = "bold";
    }
    else {
        count30.style.color = "black";
        count30.style.fontWeight = "normal";
    }

});


// Q31
let form31 = document.getElementById("q31Form");
let name31 = document.getElementById("q31Name");
let msg31 = document.getElementById("q31Message");

form31.addEventListener("submit", function(e) {

    e.preventDefault();

    msg31.innerHTML = "Thank you, " + name31.value + "!";

    name31.value = "";

});


// Q32
let form32 = document.getElementById("q32Form");
let email32 = document.getElementById("q32Email");
let text32 = document.getElementById("q32Text");
let msg32 = document.getElementById("q32Message");

form32.addEventListener("submit", function(e) {

    e.preventDefault();

    msg32.innerHTML = "Email: " + email32.value +
                      "<br>Message: " + text32.value;

});


// Q33
let form33 = document.getElementById("q33Form");
let msg33 = document.getElementById("q33Message");

form33.addEventListener("submit", function(e) {

    e.preventDefault();

    form33.innerHTML = "Feedback received";

});


// Q34
let form34 = document.getElementById("q34Form");
let age34 = document.getElementById("q34Age");
let msg34 = document.getElementById("q34Message");

form34.addEventListener("submit", function(e) {

    e.preventDefault();

    if (age34.value >= 18) {
        msg34.innerHTML = "Eligible";
    }
    else {
        msg34.innerHTML = "Not eligible";
    }

});


// Q35
let form35 = document.getElementById("q35Form");
let comment35 = document.getElementById("q35Comment");
let list35 = document.getElementById("q35List");

form35.addEventListener("submit", function(e) {

    e.preventDefault();

    if (comment35.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = comment35.value;

    list35.appendChild(li);

    comment35.value = "";

});


// Q36
let box36 = document.getElementById("q36Box");

document.addEventListener("keydown", function(event) {

    if (event.code == "Space") {

        event.preventDefault();

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        box36.style.backgroundColor =
            "rgb(" + r + "," + g + "," + b + ")";

    }

});


// Q37
let div37 = document.getElementById("q37Div");

document.addEventListener("keydown", function(event) {

    if (event.key == "Enter") {
        div37.innerHTML = "Enter key detected";
        div37.style.backgroundColor = "teal";
    }

});


// Q38
let box38 = document.getElementById("q38Box");

let move38 = 0;

document.addEventListener("keydown", function(event) {

    if (event.key == "ArrowRight") {

        move38 += 10;

        box38.style.marginLeft = move38 + "px";

    }

});


// Q39
let msg39 = document.getElementById("q39Message");

document.addEventListener("keydown", function(event) {

    if (event.key == "Escape") {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        msg39.innerHTML = "Exit mode";

    }

});


// Q40
let square40 = document.getElementById("q40Square");

document.addEventListener("keydown", function(event) {

    if (event.key >= "0" && event.key <= "9") {

        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);

        square40.style.backgroundColor =
            "rgb(" + r + "," + g + "," + b + ")";

    }

});


// Q41
let counter41 = document.getElementById("q41Counter");

let num41 = 0;

document.getElementById("q41Inc").addEventListener("click", function() {
    num41++;
    update41();
});

document.getElementById("q41Dec").addEventListener("click", function() {
    num41--;
    update41();
});

document.getElementById("q41Reset").addEventListener("click", function() {
    num41 = 0;
    update41();
});

function update41() {

    counter41.innerHTML = num41;

    if (num41 > 0) {
        counter41.style.color = "green";
    }
    else if (num41 < 0) {
        counter41.style.color = "red";
    }
    else {
        counter41.style.color = "black";
    }

}


// Q42
let counter42 = document.getElementById("q42Counter");

let num42 = 0;

document.getElementById("q42Inc").addEventListener("click", function() {

    num42 += 10;

    update42();

});

document.getElementById("q42Dec").addEventListener("click", function() {

    num42 -= 10;

    update42();

});

function update42() {

    counter42.innerHTML = num42;

    if (num42 > 50) {
        counter42.style.color = "green";
    }
    else if (num42 < 0) {
        counter42.style.color = "red";
    }
    else {
        counter42.style.color = "black";
    }

}


// Q43
let score43 = document.getElementById("q43Score");

let points43 = 0;

document.getElementById("q43Btn").addEventListener("click", function() {

    points43++;

    score43.innerHTML = points43;

    if (points43 >= 20) {
        score43.style.color = "gold";
    }

});


// Q44
let teamA44 = document.getElementById("q44A");
let teamB44 = document.getElementById("q44B");

let scoreA44 = 0;
let scoreB44 = 0;

document.getElementById("q44BtnA").addEventListener("click", function() {

    scoreA44++;

    teamA44.innerHTML = scoreA44;

    update44();

});

document.getElementById("q44BtnB").addEventListener("click", function() {

    scoreB44++;

    teamB44.innerHTML = scoreB44;

    update44();

});

function update44() {

    if (scoreA44 > scoreB44) {
        teamA44.style.color = "blue";
        teamB44.style.color = "black";
    }
    else if (scoreB44 > scoreA44) {
        teamB44.style.color = "blue";
        teamA44.style.color = "black";
    }
    else {
        teamA44.style.color = "black";
        teamB44.style.color = "black";
    }

}


// Q45
let timer45 = document.getElementById("q45Timer");
let msg45 = document.getElementById("q45Message");

let time45 = 15;

document.getElementById("q45Btn").addEventListener("click", function() {

    if (time45 > 0) {

        time45--;

        timer45.innerHTML = time45;

    }

    if (time45 == 0) {

        msg45.innerHTML = "Finished!";
        msg45.style.color = "red";

    }

});


// Q46
let btn46 = document.getElementById("q46Btn");

let colors46 = ["beige", "mint", "lavender"];

let index46 = 0;

btn46.addEventListener("click", function() {

    document.body.style.backgroundColor = colors46[index46];

    index46++;

    if (index46 == 3) {
        index46 = 0;
    }

    btn46.innerHTML = colors46[index46];

});


// Q47
let heading47 = document.getElementById("q47Heading");
let para47 = document.getElementById("q47Para");
let btn47 = document.getElementById("q47Btn");

let flag47 = 0;

btn47.addEventListener("click", function() {

    if (flag47 == 0) {

        document.body.style.backgroundColor = "cream";
        heading47.style.fontSize = "36px";
        para47.style.fontSize = "24px";

        btn47.innerHTML = "Exit Reading Mode";

        flag47 = 1;

    }
    else {

        document.body.style.backgroundColor = "white";
        heading47.style.fontSize = "24px";
        para47.style.fontSize = "16px";

        btn47.innerHTML = "Reading Mode";

        flag47 = 0;

    }

});


// Q48
let btn48 = document.getElementById("q48Btn");

let flag48 = 0;

btn48.addEventListener("click", function() {

    if (flag48 == 0) {

        document.body.style.backgroundColor = "black";
        document.body.style.color = "yellow";

        btn48.innerHTML = "Normal View";

        flag48 = 1;

    }
    else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        btn48.innerHTML = "High Contrast View";

        flag48 = 0;

    }

});


// Q49
let heading49 = document.getElementById("q49Heading");
let btn49 = document.getElementById("q49Btn");

let flag49 = 0;

btn49.addEventListener("click", function() {

    if (flag49 == 0) {

        document.body.style.backgroundColor = "lightgray";
        heading49.style.fontSize = "40px";

        btn49.innerHTML = "Remove Focus";

        flag49 = 1;

    }
    else {

        document.body.style.backgroundColor = "white";
        heading49.style.fontSize = "24px";

        btn49.innerHTML = "Focus Mode";

        flag49 = 0;

    }

});


// Q50
let btn50 = document.getElementById("q50Btn");

let flag50 = 0;

btn50.addEventListener("click", function() {

    if (flag50 == 0) {

        document.body.style.backgroundColor = "lightblue";
        document.body.style.color = "darkblue";

        btn50.innerHTML = "Warm Theme";

        flag50 = 1;

    }
    else {

        document.body.style.backgroundColor = "lightyellow";
        document.body.style.color = "darkorange";

        btn50.innerHTML = "Cool Theme";

        flag50 = 0;

    }

});


// Q51
let quotes51 = [
    "Believe in yourself.",
    "Never give up.",
    "Dream big.",
    "Practice makes perfect.",
    "Work hard and stay focused.",
    "Every day is a new beginning."
];

let quote51 = document.getElementById("q51Quote");

document.getElementById("q51Btn").addEventListener("click", function() {

    let x = Math.floor(Math.random() * quotes51.length);

    quote51.innerHTML = quotes51[x];

});


// Q52
let colors52 = ["red", "blue", "green", "yellow", "purple", "orange"];

let box52 = document.getElementById("q52Box");

document.getElementById("q52Btn").addEventListener("click", function() {

    let x = Math.floor(Math.random() * colors52.length);

    box52.style.backgroundColor = colors52[x];

});


// Q53
let cities53 = ["Delhi", "Mumbai", "Ahmedabad", "Jaipur", "Goa", "Pune"];

let city53 = document.getElementById("q53City");

document.getElementById("q53Btn").addEventListener("click", function() {

    let x = Math.floor(Math.random() * cities53.length);

    city53.innerHTML = "Your next destination: " + cities53[x];

});


// Q54
let animals54 = ["Lion", "Tiger", "Elephant", "Dog", "Cat", "Giraffe"];

let animal54 = document.getElementById("q54Animal");

document.getElementById("q54Btn").addEventListener("click", function() {

    let x = Math.floor(Math.random() * animals54.length);

    animal54.innerHTML = "Your animal: " + animals54[x];

});


// Q55
let quotes55 = [
    {text: "Believe in yourself.", author: "Unknown"},
    {text: "Dream big.", author: "Walt Disney"},
    {text: "Never give up.", author: "Winston Churchill"},
    {text: "Stay hungry, stay foolish.", author: "Steve Jobs"}
];

let quote55 = document.getElementById("q55Quote");
let author55 = document.getElementById("q55Author");

document.getElementById("q55Btn").addEventListener("click", function() {

    let x = Math.floor(Math.random() * quotes55.length);

    quote55.innerHTML = quotes55[x].text;
    author55.innerHTML = "~ " + quotes55[x].author;

});


// Q56
let task56 = document.getElementById("q56Task");
let btn56 = document.getElementById("q56Btn");
let list56 = document.getElementById("q56List");

btn56.addEventListener("click", function() {

    if (task56.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = task56.value + " ";

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(del);

    list56.appendChild(li);

    task56.value = "";

});


// Q57
let item57 = document.getElementById("q57Item");
let btn57 = document.getElementById("q57Btn");
let list57 = document.getElementById("q57List");

btn57.addEventListener("click", function() {

    if (item57.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = item57.value + " ";

    let remove = document.createElement("button");

    remove.innerHTML = "Remove";

    remove.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(remove);

    list57.appendChild(li);

    item57.value = "";

});


// Q58
let goal58 = document.getElementById("q58Goal");
let btn58 = document.getElementById("q58Btn");
let list58 = document.getElementById("q58List");

btn58.addEventListener("click", function() {

    if (goal58.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = goal58.value + " ";

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(del);

    list58.appendChild(li);

    goal58.value = "";

});


// Q59
let note59 = document.getElementById("q59Note");
let btn59 = document.getElementById("q59Btn");
let list59 = document.getElementById("q59List");

btn59.addEventListener("click", function() {

    if (note59.value == "") {
        return;
    }

    let box = document.createElement("div");

    box.style.border = "1px solid black";
    box.style.padding = "15px";
    box.style.margin = "10px";
    box.style.width = "200px";

    box.innerHTML = note59.value + " ";

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        box.remove();
    });

    box.appendChild(del);

    list59.appendChild(box);

    note59.value = "";

});


// Q60
let task60 = document.getElementById("q60Task");
let btn60 = document.getElementById("q60Btn");
let list60 = document.getElementById("q60List");

btn60.addEventListener("click", function() {

    if (task60.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = task60.value + " ";

    let complete = document.createElement("button");

    complete.innerHTML = "Complete";

    complete.addEventListener("click", function() {

        li.style.textDecoration = "line-through";
        li.style.color = "gray";

    });

    li.appendChild(complete);

    list60.appendChild(li);

    task60.value = "";

});


