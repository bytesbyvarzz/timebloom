
// Target date: January 1, 2027 at midnight IST

const targetDate = new Date(
    "2026-12-28T00:00:00+05:30"
).getTime();

let timer;

function countdown() {

    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        document.getElementById("message").innerHTML =
            "🎉 Happy New Year 2027! 🎉";

        clearInterval(timer);
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML =
        String(hours).padStart(2, "0");
    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2, "0");
}

countdown();
timer = setInterval(countdown, 1000);
