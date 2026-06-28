
function check(i){
    if(i==3){
        console.log("reached till 3");
        return;
    }
}
function wrapper(){


    for(let i = 0;i<5;i++){

        console.log(i);
        check(i);



    }
}

wrapper()