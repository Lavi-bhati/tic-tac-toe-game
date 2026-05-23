let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#nw");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

let turn0 = true;

const winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
const disableboxes=()=>{
    for(let box of boxes){
    box.disabled=true;
}
};
const enableboxes =()=>{
      for(let box of boxes){
    box.disabled=false;
    box.innerText="";
}
}
const showwinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
};

const checkWinner = () => {

    let winnerFound = false;

    for(let pattern of winpattern){

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){

            if(pos1 === pos2 && pos2 === pos3){

                winnerFound = true;

                console.log("winner");
                showwinner(pos1);
            }
        }
    }

    // Draw condition
    if(!winnerFound){

        let count = 0;

        boxes.forEach((box) => {
            if(box.innerText != ""){
                count++;
            }
        });

        if(count === 9){
            msg.innerText = "Game is Draw";
            msgcontainer.classList.remove("hide");
        }
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {


        if(turn0){
            box.innerText = "O";
            turn0 = false;
        }
        else{
            box.innerText = "X";
            turn0 = true;
        }

        box.disabled = true;

        checkWinner();
    });
});
const resetgame=()=>{
turn0=true;
enableboxes();
msgcontainer.classList.add("hide");
}
newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);