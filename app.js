const countDisplay = document.getElementById("countDisplay");
const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");
const container = document.querySelector(".container")

let count = 0;

function update(){
    if(count >= 10){
     countDisplay.style.color = "green";
     container.style.backgroundColor = "purple"
    }
    else{
        countDisplay.style.color = "black";
        
    }
    if(count === 0){
        decreaseBtn.disabled = true
        container.style.backgroundColor = "red"
    }
    else{
        decreaseBtn.disabled = false

    }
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