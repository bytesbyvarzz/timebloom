
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Countdown Clock</title>

    <link rel="stylesheet"
    href="{{ url_for('static', filename='style.css') }}">
</head>

<body>

    <div class="container">

        <h1>✨ Something Special is Coming! ✨</h1>

        <p class="subtitle">
            Every second brings us closer!
        </p>

        <h3>January 1, 2027</h3>

        <div class="countdown">

            <div class="box days">
                <span id="days">00</span>
                <p>Days</p>
            </div>

            <div class="box hours">
                <span id="hours">00</span>
                <p>Hours</p>
            </div>

            <div class="box minutes">
                <span id="minutes">00</span>
                <p>Minutes</p>
            </div>

            <div class="box seconds">
                <span id="seconds">00</span>
                <p>Seconds</p>
            </div>

        </div>

        <h2 id="message">Let the countdown begin! 💗</h2>

        <footer>Made with love 🌸</footer>

    </div>

    <script src="{{ url_for('static', filename='script.js') }}"></script>

</body>
</html>
<body>

<section class="birthday-card">
    <div class="birthday-decor">🎀 ✨ 🌷 ✨ 🎀</div>

    <h1>Happy Birthday</h1>

    <h2>TIMU ♡</h2>

    <p>May your special day bloom with happiness,</p>
    <p>love, laughter and beautiful memories.</p>

    <div class="birthday-cake">🎂</div>

    <span class="birthday-wish">
        Made with love, just for you ♡
    </span>
</section>
</body>
</html>
