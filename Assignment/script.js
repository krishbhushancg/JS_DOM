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
    {text: "Never give up.",author: "Winston Churchill"},
    {text: "Dream big and work hard.",author: "raman"},
    {text: "Practice makes perfect.",author: "helen keller"}
];

let q = document.getElementById("quote");
let a1 = document.getElementById("author");
let btn = document.getElementById("btn9");

btn.addEventListener("click", function () {

    let x = Math.floor(Math.random() * quotes.length);

    q.innerHTML = quotes[x].text;
    a1.innerHTML = quotes[x].author;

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