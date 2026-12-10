
function getAnswer() {

    let question = document.getElementById("question").value;

    if (question === "") {
        document.getElementById("answer").innerHTML = "Ask first!";
        return;
    }

    let answers = [
        "Yes!",
        "No!",
        "Maybe",
        "Definitely!",
        "Ask again",
        "Not likely",
        "Absolutely!",
        "Try later",
        "I think so!",
        "No way!"
    ];

    let randomNumber = Math.floor(Math.random() * answers.length);

    document.getElementById("answer").innerHTML = answers[randomNumber];
}
