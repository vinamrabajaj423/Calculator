const number1=document.querySelector("#num1");
const number2=document.querySelector("#num2");
const add=document.querySelector("#add");
const sub=document.querySelector("#sub");
const mul=document.querySelector("#mul");
const div=document.querySelector("#div");
const solution=document.querySelector("#result");
const clearbtn=document.querySelector("#clear");
const errorMsg=document.querySelector("#error")

function calculate(operation){
    clearError()
    const n1= Number(number1.value);
    const n2=Number(number2.value);
    let ans;

    //Checks the input should not be empty
    if(number1.value==="" || number2.value===""){
        showError("Please enter both the numbers")        
        return;
    }
    //Add operation
    if(operation==="add"){
        ans=n1+n2;
    }
    //Subtract Operation
    else if(operation==="sub"){
        ans=n1-n2;
    }
    //Multiply Operation
    else if (operation==="mul"){
        ans=n1*n2;
    }
    //Division Operation
    else if(operation==="div"){
        if(n2===0){
            showError("Cannot divide by 0")
            return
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
    clearError()
})

//Show Error function
function showError(msg){
    console.log("Working")
    console.log(errorMsg)
    errorMsg.classList.remove("hidden")
    errorMsg.textContent=msg
}

//Clear Error Function
function clearError(){
    errorMsg.classList.add("hidden")
}