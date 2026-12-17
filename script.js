
let scores = {
    Red: 0,
    Green: 0,
    Blue: 0,
    Yellow: 0
};

let btn = document.getElementById("btn");
let points = [50, 25, 10, 5];

function displayScores() {
    let output = "";

    for (let team in scores) {
        output += `<p>${team}: ${scores[team]} points</p>`;
    }

    document.getElementById("scores").innerHTML = output;
}

displayScores();


// 1. OPENING CEREMONY
function OpeningCeremony(callback) {
    console.log("Welcome to Sports Day!");

    // Initialize scores
    for (let team in scores) {
        scores[team] = 0;
    }

    displayScores();

    // Log a message every second for 3 seconds
    let count = 1;

    let timer = setInterval(function() {
        console.log("Opening Ceremony... " + count);

        count++;

        if (count > 3) {
            clearInterval(timer);

            console.log("Competition is starting!");
            console.log("Initial Scores:", scores);

            callback(scores);
        }
    }, 1000);
}


// 2. 100M RACE
function Race100M(scores, callback) {
    console.log("100M Race Started!");

    let times = {
        Red: Math.random() * 5 + 10,
        Green: Math.random() * 5 + 10,
        Blue: Math.random() * 5 + 10,
        Yellow: Math.random() * 5 + 10
    };

    console.log("100M Race Times:", times);

    setTimeout(function() {

        let result = Object.entries(times);

        // Fastest time comes first
        result.sort((a, b) => a[1] - b[1]);

        console.log("Race Results:", result);
        console.log("Previous Scores:", {...scores});

        // Award points according to positions
        for (let i = 0; i < result.length; i++) {
            let team = result[i][0];
            scores[team] += points[i];
        }

        console.log("Updated Scores:", scores);
        displayScores();

        callback(scores);

    }, 3000);
}


// 3. LONG JUMP
function LongJump(scores, callback) {
    console.log("Long Jump Started!");

    let teams = ["Red", "Green", "Blue", "Yellow"];

    setTimeout(function() {

        let randomIndex = Math.floor(Math.random() * teams.length);
        let winner = teams[randomIndex];

        console.log("Long Jump Winner:", winner);
        console.log("Previous Scores:", {...scores});

        scores[winner] += points[0];

        console.log("Updated Scores:", scores);
        displayScores();

        callback(scores);

    }, 2000);
}


// 4. HIGH JUMP
function HighJump(scores, callback) {
    console.log("High Jump Started!");

    let winner = prompt(
        "Enter the winning team: Red, Green, Blue, Yellow"
    );

    let team = winner?.trim().toLowerCase();

    let validTeam = Object.keys(scores).find(
        t => t.toLowerCase() === team
    );

    if (validTeam) {
        console.log("High Jump Winner:", validTeam);
        console.log("Previous Scores:", {...scores});

        scores[validTeam] += points[0];

        console.log("Updated Scores:", scores);
        displayScores();

    } else {
        console.log("Invalid input or cancelled. No points awarded.");
        alert("Invalid team or no input. No points awarded.");
    }

    // Continue the callback chain even for invalid input
    callback(scores);
}


// 5. AWARD CEREMONY
function AwardCeremony(scores) {
    console.log("Award Ceremony Started!");

    console.log("Final Scores:", scores);

    let result = Object.entries(scores);

    // Sort highest score first
    result.sort((a, b) => b[1] - a[1]);

    let highestScore = result[0][1];

    // Identify all winners in case of a tie
    let winners = result.filter(
        team => team[1] === highestScore
    );

    let winnerNames = winners.map(team => team[0]);

    console.log("Final Rankings:");

    let output = `
        <h2>🏆 Sports Day Results</h2>
        <h3>Final Rankings</h3>
        <ol>
    `;

    let position = 1;

    for (let i = 0; i < result.length; i++) {

        if (i > 0 && result[i][1] < result[i - 1][1]) {
            position = i + 1;
        }

        console.log(
            position + " Position:",
            result[i][0],
            "-",
            result[i][1],
            "points"
        );

        output += `
            <li>
                ${position}. ${result[i][0]} -
                ${result[i][1]} points
            </li>
        `;
    }

    output += `
        </ol>
        <h2>🏆 Winner: ${winnerNames.join(", ")}</h2>
        <p>Winning Score: ${highestScore} points</p>
    `;

    document.getElementById("results").innerHTML = output;

    console.log("🏆 Winner:", winnerNames.join(", "));
}


// 6. COMPLETE CALLBACK CHAIN
btn.addEventListener("click", function() {

    document.getElementById("results").innerHTML = "";

    btn.disabled = true;

    OpeningCeremony(function(scores) {

        Race100M(scores, function(scores) {

            LongJump(scores, function(scores) {

                HighJump(scores, function(scores) {

                    AwardCeremony(scores);

                    btn.disabled = false;

                });

            });

        });

    });

});
