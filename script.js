const currentNumber=document.getElementById("currentNumber");
const reset=document.getElementById("Resets");
const generateNumber=document.getElementById("Generates");

function GenerateRandomNumber(){
    randomIndex=Math.floor(Math.random()*100);
    currentNumber.textContent=randomIndex;
}
function Reset(){
    randomIndex=0;
    currentNumber.textContent=randomIndex;

}
reset.addEventListener("click",Reset);
generateNumber.addEventListener("click",GenerateRandomNumber)