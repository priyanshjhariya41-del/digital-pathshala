
// =========================
//      script.js
// =========================

function checkAnswer(button, correct){

    if(correct){
        alert("✅ Correct Answer!");
        button.style.background = "green";
    }

    else{
        alert("❌ Wrong Answer!");
        button.style.background = "red";
    }

}
