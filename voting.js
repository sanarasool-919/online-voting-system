// ============================
// VERIFY VOTER
// ============================

function verifyVoter() {

    let cnic = document.getElementById("cnic").value;

    if (cnic.length !== 13 || isNaN(cnic)) {
        alert("CNIC must be 13 digits!");
        return false;
    }

    localStorage.setItem("currentVoter", cnic);

    window.location.href = "select-year.html";
    return false;
}


// ============================
// VOTE FUNCTION
// ============================

function vote(year, candidate) {

    let cnic = localStorage.getItem("currentVoter");

    if (!cnic) {
        alert("Please login first!");
        window.location.href = "voter-login.html";
        return;
    }

    let votes = JSON.parse(localStorage.getItem("votes")) || {};

    // Initialize year if not exists
    if (!votes[year]) {
        votes[year] = {
            votedCNICs: []
        };
    }

    // Check if CNIC already voted in this year
    if (votes[year].votedCNICs.includes(cnic)) {
        alert("You already voted in this year!");
        return;
    }

    // Add CNIC to voted list
    votes[year].votedCNICs.push(cnic);

    // Initialize candidate if not exists
    if (!votes[year][candidate]) {
        votes[year][candidate] = 0;
    }

    // Increase vote
    votes[year][candidate]++;

    localStorage.setItem("votes", JSON.stringify(votes));

    alert("Vote successfully casted!");

    window.location.href = "select-year.html";
}


// ============================
// SHOW RESULT
// ============================

function showResult(year) {

    let votes = JSON.parse(localStorage.getItem("votes")) || {};
    let resultDiv = document.getElementById("resultDisplay");
    resultDiv.innerHTML = "";

    if (!votes[year]) {
        resultDiv.innerHTML = "<p style='text-align:center;'>No votes yet.</p>";
        return;
    }

    let maxVotes = 0;
    let winner = "";
    let totalVotes = 0;

    // calculate total votes (ignore votedCNICs)
    for (let candidate in votes[year]) {
        if (candidate !== "votedCNICs") {
            totalVotes += votes[year][candidate];
        }
    }

    for (let candidate in votes[year]) {

        if (candidate === "votedCNICs") continue;

        let voteCount = votes[year][candidate];
        let percentage = ((voteCount / totalVotes) * 100).toFixed(1);

        let card = document.createElement("div");
        card.style.marginBottom = "20px";

        let text = document.createElement("p");
        text.innerHTML = "<strong>" + candidate + "</strong> : " 
                        + voteCount + " votes (" + percentage + "%)";
        card.appendChild(text);

        let bar = document.createElement("div");
        bar.style.width = "100%";
        bar.style.height = "25px";
        bar.style.background = "#ddd";
        bar.style.borderRadius = "20px";

        let fill = document.createElement("div");
        fill.style.width = percentage + "%";
        fill.style.height = "100%";
        fill.style.background = "#790e94";
        fill.style.borderRadius = "20px";
        fill.style.transition = "0.5s";

        bar.appendChild(fill);
        card.appendChild(bar);

        resultDiv.appendChild(card);

        if (voteCount > maxVotes) {
            maxVotes = voteCount;
            winner = candidate;
        }
    }

    let win = document.createElement("h2");
    win.innerText = "Winner: " + winner;
    win.style.textAlign = "center";
    win.style.marginTop = "30px";
    win.style.color = "#8d16b1";

    resultDiv.appendChild(win);
}