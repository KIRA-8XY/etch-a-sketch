const container = document.querySelector('#container')

function generateGrid(size){
    const squareSize = 480 / size;

    for (let i=0; i < size; i++){
        for (let j=0;j< size; j++){
            let visits = 0;
            const square = document.createElement('div');
            square.style.width = `${squareSize}px`;
            square.style.height = `${squareSize}px`;
            square.style.flex = `0 0 ${squareSize}px`;

            container.appendChild(square);

            square.addEventListener('mouseenter', ()=>{
                // square.classList.add('hovered');
                visits++;
                const red = Math.floor(Math.random() * 256);
                const green = Math.floor(Math.random() * 256);
                const blue = Math.floor(Math.random() * 256);
                square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
                square.style.opacity = Math.min(visits / 10, 1);
            })
        }
    }
    
}

generateGrid(16);


const btn = document.querySelector('button');
let howManyDivs;

btn.addEventListener('click', () => {
    const userInput = prompt('How many number of squares per side for the new grid');
    if (userInput === null) return

    const size = Number(userInput)
    if (!Number.isInteger(size) || size < 1 || size > 100){
        alert('Enter a whole number from 1 to 100.');
        return;
    }

    container.replaceChildren();

    generateGrid(size);
})


