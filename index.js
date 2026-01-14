const label = document.getElementById("countLabel");
const increase = document.getElementById("increaseButton");
const decrease = document.getElementById("decreaseButton");
const reset = document.getElementById("resetButton");
let count = 0;

increase.onclick = function(){
    count++;
    label.textContent = count;
}

decrease.onclick = function(){
    count--;
    if(count<0){
        alert(`cant go negative bozo`);
        count = 0;
    }
    label.textContent = count;
}

reset.onclick = function(){
    count=0;
    label.textContent = count;
}