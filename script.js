let number1=document.getElementById("num1");
let number2=document.getElementById("num2");
let add=document.getElementById("add");
let sub=document.getElementById("sub");
let mul=document.getElementById("mul");
let div=document.getElementById("div");
let solution=document.getElementById("result");
let clearbtn=document.getElementById("clear");
// let n1=Number(number1.value);
// let n2=Number(number2.value);

// addition.addEventListener("click",function(){
//     // let result=n1+n2;
//     let n1=Number(number1.value);
//     let n2=Number(number2.value);
//     solution.innerText="Result : "+(n1+n2);
// });
// subtract.addEventListener("click",function(){
//     // let result=n1+n2;
//     let n1=Number(number1.value);
//     let n2=Number(number2.value);
//     solution.innerText="Result : "+(n1-n2);
// });
// mul.addEventListener("click",function(){
//     // let result=n1+n2;
//     let n1=Number(number1.value);
//     let n2=Number(number2.value);
//     solution.innerText="Result : "+(n1*n2);
// });
// division.addEventListener("click",function(){
//     // let result=n1+n2;
//     let n1=Number(number1.value);
//     let n2=Number(number2.value);
//     if(n2===0){
//         solution.innerText="Result : "+(n1/n2);
//     }else{
//         solution.innerText="Invalid number entered";
//     }

// });



function calculate(operation){
    let n1= Number(number1.value);
    let n2=Number(number2.value);

    if(number1.value==="" || number2.value===""){
        solution.innerText="Please enter both the numbers";
        alert("Please enter both the numbers");
        solution.style.color="orange";
        return;
    }
    let ans;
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
            solution.innerText="Cannot divide by 0";
            solution.style.color="red";
        }
        ans=n1/n2;
    }
    solution.innerText="Result: "+ans;

    if(ans>0){
        solution.style.color="green";
    }
    else if(ans<0){
        solution.style.color="red";
    }
    else{
        solution.style.color="black";
    }
}

add.addEventListener("click",()=> calculate("add"));
sub.addEventListener("click",()=>calculate("sub"));
mul.addEventListener("click",()=>calculate("mul"));
div.addEventListener("click",()=>calculate("div"));

clearbtn.addEventListener("click",function(){
    number1.value="";
    number2.value="";
    solution.innerText="Result: ";
    solution.style.color="black";
})










