const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");


// =========================
// YES BUTTON
// =========================

yesBtn.addEventListener("click", function () {

    document.querySelector(".card").innerHTML = `
        <div class="heart">💖</div>

        <h1>Yay! 🥰</h1>

        <p class="message">
            I'm so happy you said YES!
        </p>

        <h2>Choose a date 📅❤️</h2>

        <input
            type="date"
            id="datePicker"
            min="${new Date().toISOString().split("T")[0]}"
        >

        <br><br>

        <button id="confirmDate">
            Confirm Date ❤️
        </button>
    `;


    // =========================
    // CONFIRM DATE
    // =========================

    document
        .getElementById("confirmDate")
        .addEventListener("click", async function () {

            const selectedDate =
                document.getElementById("datePicker").value;

            if (!selectedDate) {
                alert("Please select a date first ❤️");
                return;
            }

            // Send selected date to server
            try {

                const response = await fetch("/api/response", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        response: "yes",
                        selected_date: selectedDate,
                        no_attempts: 0
                    })
                });

                const result = await response.json();

                if (!result.success) {
                    alert("Something went wrong. Please try again ❤️");
                    return;
                }

            } catch (error) {

                console.error("Error saving date:", error);

                alert("Could not save the date. Please try again ❤️");

                return;
            }


            // Format date for display
            const date = new Date(selectedDate);

            const formattedDate = date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });


            // Success screen
            document.querySelector(".card").innerHTML = `
                <div class="heart">💖</div>

                <h1>Date Confirmed! 🥰</h1>

                <p class="message">
                    Our date is officially set for:
                </p>

                <h2>${formattedDate} ❤️🌹</h2>

                <p class="message">
                    Can't wait to see you! 💕
                </p>
            `;
        });
});


// =========================
// NO BUTTON - RUN AWAY
// =========================

function runAway() {

    const card = document.querySelector(".card");

    noBtn.style.position = "absolute";

    const padding = 20;

    const maxX = Math.max(
        padding,
        card.clientWidth - noBtn.offsetWidth - padding
    );

    const maxY = Math.max(
        padding,
        card.clientHeight - noBtn.offsetHeight - padding
    );

    const randomX =
        padding + Math.random() * (maxX - padding);

    const randomY =
        padding + Math.random() * (maxY - padding);

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}


// =========================
// LAPTOP / DESKTOP
// =========================

noBtn.addEventListener("mouseenter", runAway);


document.addEventListener("mousemove", function (event) {

    const rect = noBtn.getBoundingClientRect();

    const distance = 80;

    const nearX =
        event.clientX >= rect.left - distance &&
        event.clientX <= rect.right + distance;

    const nearY =
        event.clientY >= rect.top - distance &&
        event.clientY <= rect.bottom + distance;

    if (nearX && nearY) {
        runAway();
    }
});


// =========================
// PHONE / TOUCH
// =========================

document.addEventListener(
    "touchstart",
    function (event) {

        const touch = event.touches[0];

        const rect = noBtn.getBoundingClientRect();

        const distance = 100;

        const nearX =
            touch.clientX >= rect.left - distance &&
            touch.clientX <= rect.right + distance;

        const nearY =
            touch.clientY >= rect.top - distance &&
            touch.clientY <= rect.bottom + distance;

        if (nearX && nearY) {
            event.preventDefault();
            runAway();
        }
    },
    { passive: false }
);


// Extra protection
noBtn.addEventListener("click", function (event) {
    event.preventDefault();
    runAway();
});