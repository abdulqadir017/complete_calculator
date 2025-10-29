let del = document.getElementById("del")
let arro = document.getElementById("arro")
let per = document.getElementById("per")
let divi = document.getElementById("divi")
let mul = document.getElementById("mul")
let add = document.getElementById("add")
let cir = document.getElementById("cir")
let ope = document.getElementById("ope")



const input = document.getElementById('input');
document.getElementById("input").disabled = true;


function sev (btn){
    input.value += btn.value;
}

function delAll(){
input.value="";
}

function backspace(){
    input.value = input.value.slice(0, -1);
}


function operator (op) {
    input.value += op
}


function calculator (){
    input.value = eval(input.value)
}

