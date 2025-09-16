

// get reference to input value and button //
const mainContainer = document.querySelector(".main-container");
const numberInput = document.querySelector(".input-field");
const button = document.querySelector(".input-btn");

button.addEventListener("click", (e) => {
    e.preventDefault();
    const columns = parseInt(numberInput.value);
    numberInput.value = "";
    mainContainer.innerHTML="";
    
    mainContainer.style.setProperty("--columns", columns);
    
    
    for (let i = 0; i < columns*columns; i++) {
        const divGrid = document.createElement("div");
        divGrid.classList.add("div-grid");
        divGrid.dataset.brightness = 1.0;
        mainContainer.appendChild(divGrid);
    }
})

mainContainer.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("div-grid")) {
        let currentBrightness = parseFloat(e.target.dataset.brightness);
        currentBrightness = Math.max(0, currentBrightness - 0.1);
        e.target.dataset.brightness = currentBrightness;
        e.target.classList.add('darken');
        e.target.style.filter = `brightness(${currentBrightness})`;
    }
})

