let home = document.getElementById("score_home")
let guest = document.getElementById("score_guest")

let score_home = 0;
let score_guest = 0;

function addOneHome(){
    score_home += 1
    return home.textContent = score_home
}

function addTwoHome(){
    score_home += 2
    return home.textContent = score_home
}


function addThreeHome(){
    score_home += 3
    return home.textContent = score_home
}

function addOneGuest(){
    score_guest += 1
    return guest.textContent = score_guest
}

function addTwoGuest(){
    score_guest += 2
    return guest.textContent = score_guest
}


function addThreeGuest(){
    score_guest += 3
    return guest.textContent = score_guest
}






