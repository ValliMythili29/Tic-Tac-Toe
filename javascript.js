let boxes=document.querySelectorAll(".box");
let rb=document.querySelector("#reset");
let ngb=document.querySelector("#ng");
let msgc=document.querySelector(".mc");
let msg=document.querySelector("#msg");
let turno=true;
const win=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame=()=>{
     turno=true;
     enableBoxes();
     msgc.classList.add("hide");
    }

boxes.forEach((box)=>{
  box.addEventListener("click",()=>{
console.log("Button was clicked");
if(turno){
    box.innerText="O";
turno=false;
}else{
box.innerText="X";
turno=true;
}
box.disabled=true;
  check();
  });
});


const disableBoxes=()=>{
    for(let i of boxes){
        i.disabled=true;
    }
}

const enableBoxes=()=>{
    for(let i of boxes){
        i.disabled=false;
        i.innerText="";
    }
}

const showWinner= (w)=>{
   msg.innerText=`CONGRATULATIONS ,Winner is ${w}`;
    msgc.classList.remove("hide");
   disableBoxes();
}

const check=()=>
{
    for(p of win){
        let pos1Val=boxes[p[0]].innerText;
        let pos2Val=boxes[p[1]].innerText;
        let pos3Val=boxes[p[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
        if (pos1Val===pos2Val && pos2Val===pos3Val){
            console.log("Winner",pos1Val);
            showWinner(pos1Val);
        }
        }
    }
}
ngb.addEventListener("click",resetGame);
rb.addEventListener("click",resetGame);
