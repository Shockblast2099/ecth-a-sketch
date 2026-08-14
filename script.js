let clicking=false;


const reset_button=document.querySelector(".reset");
reset_button.addEventListener("click", reset_grid);
const container= document.querySelector(".board_container");
container.addEventListener("mousedown", (event)=>{
    clicking=true;
    highlight(event.target, 1);})
container.addEventListener("mouseup", ()=>(clicking=false));
container.addEventListener("mouseleave", ()=>(clicking=false));


set_grid();


function reset_grid(){
    let trash_lines=document.querySelectorAll(".line");

    for(i=0; i<trash_lines.length; i++){
        trash_lines[i].remove();
    }
    set_grid();
}


function set_grid(){
    let valid_input=false;
    let area=0;
    do{
        area=window.prompt("Pixels per dimension");
        if(area>100 || area<1){
            alert("Invalid value, please enter an integer between 1 and 100");
        }else{
            valid_input=true;
        }
    }while(!valid_input)


    for(let i=0;i<area;i++){
        let grid_line=document.createElement("div");
        grid_line.classList.add("line");

        for(let j=0; j<area; j++){
            let grid_cell=document.createElement("div");
            grid_cell.classList.add("tile");
            grid_cell.addEventListener("mouseover", (event) =>  highlight(event.target, 1));
            grid_cell.addEventListener("click", (event) =>  highlight(event.target, 2));
            grid_cell.addEventListener("mouseout", (event) =>  {highlight(event.target, 0)});
            grid_line.appendChild(grid_cell);
        }
        container.appendChild(grid_line);
}

}

function highlight(tile, on){

    if(on>=1){
        tile.classList.add("hovered");
        if(clicking==true){
            tile.classList.add("painted");
        }
        if(on==2){
            tile.style.backgroundColor= `rgb(${Math.random()*255} ${Math.random()*255} ${Math.random()*255})`
        }
    }
    if(on==0 && clicking==false){
        tile.classList.toggle("hovered");
    }
}