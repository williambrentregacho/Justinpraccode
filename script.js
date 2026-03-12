//First prac
let idHave = prompt("Do you have an ID?").toLowerCase();

if(idHave == "yes"){
    document.getElementById("welcome").innerHTML = "Welcome to the event!";
}
else{
    document.getElementById("welcome").innerHTML = "Please show your ID.";
}


//2nd prac
let seniorCheck = prompt("Are you a senior?").toLowerCase();
let studentCheck = prompt("Are you a student").toLowerCase();

if(seniorCheck == "yes" || studentCheck == "yes"){
    document.getElementById("fee").innerHTML = "You get a discounted fare";
}
else{
    document.getElementById("fee").innerHTML = "You will pay the regular fare";
}

//3rd prac
let quizScore = Number(prompt("Input your quiz score (0–100)"));

if(quizScore < 60){
    document.getElementById("grade").innerHTML = "You need to review";
}
else if(quizScore < 75){
    document.getElementById("grade").innerHTML = "You passed";
}
else if(quizScore < 90){
    document.getElementById("grade").innerHTML = "Good job";
}
else{
    document.getElementById("grade").innerHTML = "Excellent";
}

//4th prac
let choice = prompt("Choose your promo").toUpperCase();

switch(choice) {
    case "A":
        document.getElementById("tele").innerHTML = "1GB for 1 day";
        break;
    case "B":
        document.getElementById("tele").innerHTML = "5GB for 7 days";
        break;
    case "C":
        document.getElementById("tele").innerHTML = "10GB for 30 days";
        break;
    default:
        document.getElementById("tele").innerHTML = "Invalid choice";
}

//5th prac
let name = prompt("Do you have a name").toLowerCase();
let vowels = 0;
for(let i = 0; i < name.length; i++){
    if(name[i] == 'a' || name[i] == 'e' ||name[i] == 'i' ||name[i] == 'o' ||name[i] == 'u'){
    vowels++;
    }
}
document.getElementById("vows").innerHTML = "You have " + vowels + " vowels in your name";

//6th prac
let userName = prompt("Input your username")
let isValid = true;
for(let i = 0; i < userName.length; i++){
    if (userName[i] === " "){
        document.getElementById("user").innerHTML = "Username must not contain spaces";
        i = userName.length;
        isValid = false;
    }
    if (userName.length < 6){
        document.getElementById("user").innerHTML = "Username must be at least 6 characters.";
        i = userName.length;
        isValid = false;
    }
}
if(isValid == true){
    document.getElementById("user").innerHTML = "Valid Username";
}

//7th prac
let attempts = 0;
let pass = prompt("Password hint Grade9JS")
while (attempts < 3) {
    if(pass === "Grade9JS"){
        document.getElementById("password").innerHTML = "Login successful.";
    }

    
}


