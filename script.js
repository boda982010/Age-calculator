console.log("java script is connected by html");
let birthyearInput=document.getElementById("birthyear");
let Button=document.getElementById("calculateBtn");
let result=document.getElementById("result");

Button.addEventListener("click", function(){
    let birthyear=birthyearInput.value;
    if(birthyear === ""){
        result.textContent = "Please enter your birthyear"
        return;
    }
    let age = 2026 - birthyear
    result.textContent = "your age is" +   age ;
})