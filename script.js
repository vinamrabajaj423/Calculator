const number1=document.getElementById("num1");
const number2=document.getElementById("num2");
const add=document.getElementById("add");
const sub=document.getElementById("sub");
const mul=document.getElementById("mul");
const div=document.getElementById("div");
const solution=document.getElementById("result");
const clearbtn=document.getElementById("clear");

function calculate(operation){
    const n1= Number(number1.value);
    const n2=Number(number2.value);
    let ans;

    //Checks the input should not be empty
    if(number1.value==="" || number2.value===""){
        solution.innerText="Please enter both the numbers";
        solution.classList.add("error-text")
        return;
    }
    if(operation==="add"){
        ans=n1+n2;
    }
    else if(operation==="sub"){
        ans=n1-n2;
    }
    else if (operation==="mul"){
        ans=n1*n2;
    }
    else if(operation==="div"){
        if(n2===0){
            ans="Cannot divide by 0";
            solution.classList.add("error-text")
        }else{
        ans=n1/n2;
        }
    }
    solution.innerText="Result: "+ans;
}

add.addEventListener("click",()=> calculate("add"));
sub.addEventListener("click",()=>calculate("sub"));
mul.addEventListener("click",()=>calculate("mul"));
div.addEventListener("click",()=>calculate("div"));

clearbtn.addEventListener("click",function(){
    number1.value="";
    number2.value="";
    solution.innerText="Result: ";
})