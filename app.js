let userscore = 0;
let computerscore = 0;
const choices =document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userscore_span = document.querySelector('#user-score');
const computerscore_span = document.querySelector('#computer-score');
const computerchoice = ()=>{
    const option=['rock','paper','scissors'];
    const randomnumber = Math.floor(Math.random()*3);
    return option[randomnumber];
}
 const showWinner=(userwin, compchoice, userchoice)=>{

    if(userwin===true){
        userscore++;
        userscore_span.innerText=userscore;
        console.log("You win!");
        msg.innerText=`You win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        computerscore++;
        computerscore_span.innerText=computerscore;
        console.log("Computer wins!");
        msg.innerText=`Computer wins! ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userchoice) =>{
    
    const compchoice = computerchoice();
    console.log("computer choice: " + compchoice);
    if(userchoice === compchoice){
        console.log("It's a tie!");
        msg.innerText="It's a tie! play again.";
        msg.style.backgroundColor="yellow";
    }else{
        let userwin=true;
        if(userchoice==="rock"){

           userwin= compchoice==="paper" ? userwin=false : userwin=true;

    }else if(userchoice==="paper"){
         userwin= compchoice==="scissors" ? userwin=false : userwin=true;
    }else{
        userwin= compchoice==="rock" ? userwin=false : userwin=true;
    }

    showWinner(userwin, compchoice, userchoice);
    

    }
}
choices.forEach((choice)=>{
    choice.addEventListener('click',()=>{
        const userchoice = choice.getAttribute('id');
        console.log("user choice: " + userchoice);
        playGame(userchoice);
    });
}); 
