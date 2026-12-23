//q1
let b=document.getElementById("q1")
localStorage.setItem("theme","dark")

let a=localStorage.getItem("theme")
b.innerHTML=a


//q2
let c=document.getElementById("c")

function saveUsername(){
    localStorage.setItem("name","krish")
}

function getUsername(){
    c.innerHTML=localStorage.getItem("name")
}

let btn2=document.getElementById("btn2")

btn2.addEventListener("click",function(){
    saveUsername()
    getUsername()
})

//q3
let q3=document.getElementById("q3")

q3.addEventListener("click",function(){
    localStorage.setItem("num",25)
    localStorage.setItem("bvalue",true)

    d.innerHTML=localStorage.getItem("num")
    e.innerHTML=localStorage.getItem("bvalue")
})

//q4
let q4=document.getElementById("q4")
q4.addEventListener("click",function(){
    localStorage.removeItem("theme")
    f.innerHTML="removed theme key"
})

//q5
let q5=document.getElementById("q5")
q5.addEventListener("click",function(){
    localStorage.clear()
    g.innerHTML="cleared all keys"
})

//q6
//q7
//q8
//q9

// let flag=0;
// let savedTheme=localStorage.getItem("light")
// document.getElementById("q9").addEventListener("click",function(){
//     if (savedTheme=="light"){
//     document.body.style.backgroundColor="black";
//     document.body.style.color="light"
//     q9.innerHTML="light theme"
//     flag=1
//     }

//     else{
//         document.body.style.backgroundColor="white";
//         document.body.style.color="dark"
//         q9.innerHTML="Dark theme"
//         flag=0
//     }
// })


let flag = 0;

// Load saved theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme == "dark") {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    q9.innerHTML = "Light Theme";
    flag = 1;
}

else {
    q9.innerHTML = "Dark Theme";
}

document.getElementById("q9").addEventListener("click", function() {

    if (flag == 0) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        q9.innerHTML = "Light Theme";

        localStorage.setItem("theme", "dark");
        flag = 1;
    }

    else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        q9.innerHTML = "Dark Theme";

        localStorage.setItem("theme", "light");
        flag = 0;
    }

});
