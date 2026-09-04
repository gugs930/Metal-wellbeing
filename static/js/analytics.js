// ===============================
// Stress Slider
// ===============================

const stressSlider = document.getElementById("stress");
const stressValue = document.getElementById("stressValue");

stressSlider.addEventListener("input", function () {
    stressValue.textContent = this.value;
});




// ===============================
// Calculate Wellness Score
// ===============================

document.getElementById("calculateBtn").addEventListener("click", function () {

    alert("Button Clicked!");

    let score = 0;

    

    // Mood

    const mood = document.getElementById("mood").value;

    if(mood==="Happy") score+=30;
    else if(mood==="Good") score+=25;
    else if(mood==="Calm") score+=20;
    else if(mood==="Stressed") score+=10;
    else if(mood==="Sad") score+=5;

    // Sleep

    const sleep = parseInt(document.getElementById("sleep").value);

    if(sleep>=7 && sleep<=9)
        score+=20;
    else if(sleep==6)
        score+=15;
    else if(sleep==5)
        score+=10;
    else
        score+=5;

    // Water

    const water = parseInt(document.getElementById("water").value )|| 0;

    if(water>=8)
        score+=15;
    else if(water>=6)
        score+=10;
    else if(water>=4)
        score+=5;
    else
        score+=2;

    // Exercise

    const exercise = document.getElementById("exercise").value;

    if(exercise==="Yes")
        score+=15;

    // Diet

    const diet = document.getElementById("diet").value;

    if(diet==="Good")
        score+=10;
    else if(diet==="Average")
        score+=5;
    else
        score+=2;

    // Stress

    const stress = parseInt(document.getElementById("stress").value);

    if(stress<=3)
        score+=10;
    else if(stress<=6)
        score+=7;
    else if(stress<=8)
        score+=4;
    else
        score+=1;

    // Energy

    const energy = document.getElementById("energy").value;

    if(energy==="High")
        score+=10;
    else if(energy==="Medium")
        score+=7;
    else
        score+=3;

    // Percentage

    let percentage = Math.round((score/110)*100);

    // Display Score

    document.getElementById("score").innerHTML = percentage + "%";

    // ==========================
    // Mood Chart
});