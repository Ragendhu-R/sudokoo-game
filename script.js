
const puzzle = [

[5,3,0,0,7,0,0,0,0],
[6,0,0,1,9,5,0,0,0],
[0,9,8,0,0,0,0,6,0],
[8,0,0,0,6,0,0,0,3],
[4,0,0,8,0,3,0,0,1],
[7,0,0,0,2,0,0,0,6],
[0,6,0,0,0,0,2,8,0],
[0,0,0,4,1,9,0,0,5],
[0,0,0,0,8,0,0,7,9]

];


/* TIMER */

let time = 0;
let timerInterval;

function startTimer(){

    clearInterval(timerInterval);

    time = 0;

    timerInterval = setInterval(function(){

        time++;

        document.getElementById("timer").innerText =
        "Time: " + time + "s";

    },1000);

}


/* CREATE GRID */

function createGrid(){

    const grid = document.getElementById("grid");

    grid.innerHTML = "";

    for(let row=0; row<9; row++){

        for(let col=0; col<9; col++){

            const input = document.createElement("input");

            input.type="text";

            input.maxLength="1";

            input.classList.add("cell");

            input.dataset.row=row;

            input.dataset.col=col;

            if(puzzle[row][col] != 0){

                input.value = puzzle[row][col];

                input.disabled = true;

                input.classList.add("prefilled");

            }

            input.addEventListener("input", validateInput);

            grid.appendChild(input);

        }

    }

}


/* VALIDATION */

function validateInput(){

    let value = this.value;

    if(value < 1 || value > 9){

        this.value="";
        return;

    }

    let row = this.dataset.row;
    let col = this.dataset.col;

    if(!isValid(row,col,value)){

        alert("Invalid move!");

        this.value="";
    }

}


function isValid(row,col,value){

    const cells = document.querySelectorAll(".cell");

    for(let cell of cells){

        if(cell.value == value){

            let r = cell.dataset.row;
            let c = cell.dataset.col;

            if((r==row && c!=col) ||

               (c==col && r!=row) ||

               (Math.floor(r/3)==Math.floor(row/3) &&

                Math.floor(c/3)==Math.floor(col/3) &&

                (r!=row || c!=col)))

                return false;

        }

    }

    return true;

}


/* CHECK SOLUTION */

function checkSolution(){

    const cells = document.querySelectorAll(".cell");

    for(let cell of cells){

        if(cell.value == ""){

            alert("Incomplete Sudoku!");

            return;

        }

    }

    document.getElementById("message").innerText =
    "Congratulations! You solved Sudoku in " + time + " seconds!";

    clearInterval(timerInterval);

}


/* RESET */

function resetGame(){

    createGrid();

    document.getElementById("message").innerText="";

    startTimer();

}


/* NEW GAME */

function newGame(){

    resetGame();

}


/* START GAME */

createGrid();

startTimer();
