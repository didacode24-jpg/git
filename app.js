const countDisplay = document.getElementById("countDisplay");
const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

function update(){
    if(count >= 10){
     countDisplay.style.color = "green";
    }
    else{
        countDisplay.style.color = "red";
        
    }
    if(count === 0){
        decreaseBtn.disabled = true
    }
    decreaseBtn.disabled = false
}

increaseBtn.addEventListener("click", ()=>{
    count++;
    countDisplay.innerHTML = count;
    update()
})
decreaseBtn.onclick = ()=>{
      count--;
    countDisplay.innerHTML = count;
    update()
}
resetBtn.onclick =()=>{
    count = 0;
    countDisplay.textContent = count;
}