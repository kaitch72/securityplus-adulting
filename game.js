// ========================================
// PLAYER FINANCIAL DATA
// ========================================

let player = {

    // Starting money
    checking: 500,
    savings: 300,

    // Credit
    creditLimit: 0,
    creditBalance: 0,
    creditScore: null,

    // Debt
    debt: 0,

    // Financial wellness
    wellness: 75
};


// ========================================
// UPDATE EVERYTHING ON THE PHONE
// ========================================

function updatePhone() {

    // --------------------------------
    // CHECKING
    // --------------------------------

    document.getElementById("checking-balance").innerText =
        "$" + player.checking.toFixed(2);


    // --------------------------------
    // SAVINGS
    // --------------------------------

    document.getElementById("savings-balance").innerText =
        "$" + player.savings.toFixed(2);


    // --------------------------------
    // CREDIT CARD
    // --------------------------------

    document.getElementById("credit-balance").innerText =
        "$" + player.creditBalance.toFixed(2);


    // --------------------------------
    // AVAILABLE CREDIT
    // --------------------------------

    if (player.creditLimit > 0) {

        let availableCredit =
            player.creditLimit -
            player.creditBalance;

        document.getElementById("available-credit").innerText =
            "$" + availableCredit.toFixed(2);

    } else {

        document.getElementById("available-credit").innerText =
            "—";
    }


    // --------------------------------
    // DEBT
    // --------------------------------

    document.getElementById("debt-balance").innerText =
        "$" + player.debt.toFixed(2);


    // --------------------------------
    // CREDIT SCORE
    // --------------------------------

    if (player.creditScore !== null) {

        document.getElementById("credit-score").innerText =
            player.creditScore;

    } else {

        document.getElementById("credit-score").innerText =
            "—";
    }


    // --------------------------------
    // FINANCIAL WELLNESS SCORE
    // --------------------------------

    document.getElementById("wellness-score").innerText =
        player.wellness;


    // --------------------------------
    // FINANCIAL WELLNESS BAR
    // --------------------------------

    document.getElementById("wellness-fill").style.width =
        player.wellness + "%";


    // --------------------------------
    // FINANCIAL WELLNESS LABEL
    // --------------------------------

    let wellnessLabel =
        document.getElementById("wellness-label");

    if (player.wellness >= 85) {

        wellnessLabel.innerText =
            "Excellent";

    } else if (player.wellness >= 70) {

        wellnessLabel.innerText =
            "Doing Well";

    } else if (player.wellness >= 50) {

        wellnessLabel.innerText =
            "Needs Attention";

    } else {

        wellnessLabel.innerText =
            "At Risk";
    }


    // --------------------------------
    // COLLEGE SAVINGS GOAL
    // --------------------------------

    let progress =
        Math.min(
            (player.savings / 5000) * 100,
            100
        );

    document.getElementById("goal-progress").style.width =
        progress + "%";


    document.getElementById("goal-text").innerText =
        "$" +
        player.savings.toFixed(0) +
        " / $5,000";
}


// ========================================
// CHAPTER 1
// FIRST PAYCHECK
// ========================================

function makeChoice() {

    /*
        MVP PATH:

        Player receives $500
        ↓
        Saves $300
    */


    player.checking -= 300;

    player.savings += 300;


    // Financial wellness improves
    player.wellness += 10;


    updatePhone();


    // Update the story

    document.getElementById("event-text").innerText =
        "Great choice! You moved $300 into savings. Now you have money set aside for something important in the future.";


    // Hide the choices

    document.getElementById("choices").style.display =
        "none";


    // Show continue

    let nextButton =
        document.getElementById("next-button");

    nextButton.classList.remove("hidden");

    nextButton.innerText =
        "Continue →";

    nextButton.onclick =
        phoneChapter;
}


// ========================================
// CHAPTER 1
// PHONE PURCHASE
// ========================================

function phoneChapter() {

    document.getElementById("chapter").innerText =
        "CHAPTER 1";


    document.getElementById("title").innerText =
        "A Big Purchase";


    document.getElementById("description").innerText =
        "Your phone broke! You need a new one.";


    document.getElementById("event-title").innerText =
        "📱 Choose Your Phone";


    document.getElementById("event-text").innerText =
        "You've been saving your money. Now you need to decide how much to spend on a replacement phone.";


    let choices =
        document.getElementById("choices");


    choices.innerHTML = `

        <button onclick="buyPhone()">
            📱 Buy a $200 phone
        </button>

        <button class="disabled-choice" disabled>
            📱 Buy a $600 phone
        </button>

        <button class="disabled-choice" disabled>
            ⏳ Keep your current phone
        </button>

    `;


    choices.style.display =
        "flex";


    document.getElementById("next-button")
        .classList.add("hidden");
}


// ========================================
// BUY $200 PHONE
// ========================================

function buyPhone() {

    /*
        Player uses checking money.

        This does NOT hurt wellness.

        We don't want to teach:

        "Spending money = bad"

        This is a necessary purchase
        made within the player's budget.
    */


    player.checking -= 200;


    updatePhone();


    document.getElementById("event-text").innerText =
        "You bought the $200 phone. You got what you needed without spending all of your savings.";


    document.getElementById("choices").style.display =
        "none";


    let nextButton =
        document.getElementById("next-button");


    nextButton.classList.remove("hidden");


    nextButton.innerText =
        "Continue →";


    nextButton.onclick =
        creditChapter;
}


// ========================================
// CHAPTER 2
// FIRST CREDIT CARD
// ========================================

function creditChapter() {

    document.getElementById("chapter").innerText =
        "CHAPTER 2";


    document.getElementById("title").innerText =
        "You're 18!";


    document.getElementById("description").innerText =
        "You're starting to make bigger financial decisions.";


    document.getElementById("event-title").innerText =
        "💳 Your First Credit Card";


    document.getElementById("event-text").innerText =
        "You qualify for a credit card with a $1,000 limit. How will you use it?";


    // Give player their first card

    player.creditLimit = 1000;


    updatePhone();


    let choices =
        document.getElementById("choices");


    choices.innerHTML = `

        <button onclick="skipCredit()">
            💰 Don't use it yet
        </button>

        <button class="disabled-choice" disabled>
            🎮 Buy something for $100
        </button>

        <button class="disabled-choice" disabled>
            🛍️ Make a $700 purchase
        </button>

    `;


    choices.style.display =
        "flex";


    document.getElementById("next-button")
        .classList.add("hidden");
}


// ========================================
// DON'T USE CREDIT
// ========================================

function skipCredit() {

    /*
        Player chooses not to use
        the credit card yet.
    */

    player.creditBalance = 0;

    player.creditScore = 700;


    // Small wellness boost

    player.wellness += 5;


    updatePhone();


    document.getElementById("event-text").innerText =
        "You decided not to use the card yet. You still have your full $1,000 credit limit available.";


    document.getElementById("choices").style.display =
        "none";


    let nextButton =
        document.getElementById("next-button");


    nextButton.classList.remove("hidden");


    nextButton.innerText =
        "Continue to College →";


    nextButton.onclick =
        collegeChapter;
}


// ========================================
// CHAPTER 3
// COLLEGE
// ========================================

function collegeChapter() {

    document.getElementById("chapter").innerText =
        "CHAPTER 3";


    document.getElementById("title").innerText =
        "College Is Coming 🎓";


    document.getElementById("description").innerText =
        "You've been accepted! Now you need to figure out how to pay for it.";


    document.getElementById("event-title").innerText =
        "🎓 Paying for College";


    document.getElementById("event-text").innerText =
        "College costs $10,000. How will you handle the cost?";


    let choices =
        document.getElementById("choices");


    choices.innerHTML = `

        <button class="disabled-choice" disabled>
            💰 Use your savings
        </button>

        <button onclick="workForCollege()">
            💼 Work part-time
        </button>

        <button class="disabled-choice" disabled>
            🎓 Take a student loan
        </button>

    `;


    choices.style.display =
        "flex";


    document.getElementById("next-button")
        .classList.add("hidden");
}


// ========================================
// WORK PART-TIME
// ========================================

function workForCollege() {

    /*
        Player works and earns $1,000.

        This adds money to checking
        and improves financial wellness.
    */

    player.checking += 1000;

    player.wellness += 5;


    updatePhone();


    document.getElementById("event-text").innerText =
        "You worked part-time and earned $1,000 toward college expenses. You avoided taking on additional debt.";


    document.getElementById("choices").style.display =
        "none";


    let nextButton =
        document.getElementById("next-button");


    nextButton.classList.remove("hidden");


    nextButton.innerText =
        "See Your Financial Future →";


    nextButton.onclick =
        finalScreen;
}


// ========================================
// FINAL SCREEN
// ========================================

function finalScreen() {

    document.getElementById("chapter").innerText =
        "YOUR FINANCIAL FUTURE";


    document.getElementById("title").innerText =
        "You Made It! 🎓";


    document.getElementById("description").innerText =
        "Your choices shaped your financial starting point for adulthood.";


    document.getElementById("event-title").innerText =
        "Your Financial Snapshot";


    document.getElementById("event-text").innerHTML = `

        <strong>Financial Wellness:</strong>
        ${player.wellness} / 100

        <br><br>

        <strong>💵 Checking</strong><br>
        $${player.checking.toFixed(2)}

        <br><br>

        <strong>🏦 Savings</strong><br>
        $${player.savings.toFixed(2)}

        <br><br>

        <strong>💳 Credit Card</strong><br>
        $${player.creditBalance.toFixed(2)}

        <br><br>

        <strong>🎓 Debt</strong><br>
        $${player.debt.toFixed(2)}

        <br><br>

        <strong>⭐ Credit Score</strong><br>
        ${player.creditScore}

    `;


    document.getElementById("choices").style.display =
        "none";


    document.getElementById("next-button")
        .classList.add("hidden");


    updatePhone();
}


// ========================================
// START GAME
// ========================================

updatePhone();