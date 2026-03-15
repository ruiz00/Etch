const container = document.querySelector("#container");
const resetBtn = document.querySelector("#reset-btn");


function createGrid(size) {
    
    container.innerHTML = "";


    const squareSize = 640 / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        
    
        square.dataset.opacity = "0"; 

        
        square.addEventListener("mouseenter", () => {
            
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            
            
            let currentOpacity = parseFloat(square.dataset.opacity);
            if (currentOpacity < 1) {
                currentOpacity += 0.1;
                square.dataset.opacity = currentOpacity;
            }

            square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            square.style.opacity = currentOpacity;
        });

        container.appendChild(square);
    }
}


createGrid(16);


resetBtn.addEventListener("click", () => {
    let userSize = prompt("Enter squares per side (Max 100):");
    
    if (userSize === null) return;
    
    userSize = parseInt(userSize);

    if (isNaN(userSize) || userSize < 1 || userSize > 100) {
        alert("Please enter a valid number between 1 and 100.");
    } else {
        createGrid(userSize);
    }
});