/* =================================
   GET JOURNAL DATA
================================= */

let entries =
    JSON.parse(
        localStorage.getItem("journalEntries")
    ) || [];



/* =================================
   MOOD EMOJIS
================================= */

const moodEmojis = {

    Happy: "😊",

    Calm: "😌",

    Neutral: "😐",

    Sad: "😔",

    Stressed: "😫"

};



/* =================================
   MOOD VALUES
================================= */

const moodValues = {

    Stressed: 1,

    Sad: 2,

    Neutral: 3,

    Calm: 4,

    Happy: 5

};



/* =================================
   CALCULATE MOOD COUNTS
================================= */

function calculateMoodCounts() {

    const counts = {

        Happy: 0,

        Calm: 0,

        Neutral: 0,

        Sad: 0,

        Stressed: 0

    };


    entries.forEach(function(entry) {

        if (
            counts[entry.mood] !== undefined
        ) {

            counts[entry.mood]++;

        }

    });


    return counts;

}



/* =================================
   UPDATE STATISTICS
================================= */

function updateOverview() {

    document.getElementById(
        "total-entries"
    ).textContent = entries.length;


    if (entries.length === 0) {

        document.getElementById(
            "latest-mood"
        ).textContent = "--";

    }

    else {

        document.getElementById(
            "latest-mood"
        ).textContent =
            getMoodEmoji(entries[0].mood);

    }


    const counts =
        calculateMoodCounts();


    const positiveDays =
        counts.Happy +
        counts.Calm;


    document.getElementById(
        "positive-days"
    ).textContent =
        positiveDays;


    document.getElementById(
        "stress-days"
    ).textContent =
        counts.Stressed;

}



/* =================================
   GET MOOD EMOJI
================================= */

function getMoodEmoji(mood) {

    return moodEmojis[mood] || "🙂";

}



/* =================================
   UPDATE MOOD DISTRIBUTION
================================= */

function updateMoodBars() {

    const counts =
        calculateMoodCounts();


    const total =
        entries.length;


    const moods = [

        "Happy",

        "Calm",

        "Neutral",

        "Sad",

        "Stressed"

    ];


    moods.forEach(function(mood) {

        const id =
            mood.toLowerCase();


        document.getElementById(
            id + "-count"
        ).textContent =
            counts[mood];


        let percentage = 0;


        if (total > 0) {

            percentage =
                (counts[mood] / total) * 100;

        }


        document.getElementById(
            id + "-bar"
        ).style.width =
            percentage + "%";

    });

}



/* =================================
   CREATE MOOD CHART
================================= */

function createMoodChart() {

    const canvas =
        document.getElementById(
            "moodChart"
        );


    if (!canvas) {

        return;

    }


    if (entries.length === 0) {

        return;

    }


    const recentEntries =
        entries
            .slice(0, 7)
            .reverse();


    const labels =
        recentEntries.map(
            function(entry) {

                return entry.date
                    .split(",")[0];

            }
        );


    const values =
        recentEntries.map(
            function(entry) {

                return moodValues[
                    entry.mood
                ] || 3;

            }
        );


    new Chart(
        canvas,
        {

            type: "line",


            data: {

                labels: labels,

                datasets: [

                    {

                        label:
                            "Mood Level",

                        data:
                            values,

                        tension:
                            0.4,

                        fill:
                            true,

                        borderWidth:
                            3,

                        pointRadius:
                            5

                    }

                ]

            },


            options: {

                responsive:
                    true,

                maintainAspectRatio:
                    false,


                scales: {

                    y: {

                        min: 1,

                        max: 5,

                        ticks: {

                            stepSize: 1,

                            callback:
                                function(value) {

                                    const labels = {

                                        1: "Stressed",

                                        2: "Sad",

                                        3: "Neutral",

                                        4: "Calm",

                                        5: "Happy"

                                    };


                                    return labels[value];

                                }

                        }

                    }

                },


                plugins: {

                    legend: {

                        display:
                            false

                    }

                }

            }

        }
    );

}



/* =================================
   WELLNESS INSIGHT
================================= */

function generateInsight() {

    const title =
        document.getElementById(
            "insight-title"
        );


    const text =
        document.getElementById(
            "insight-text"
        );


    if (entries.length === 0) {

        title.textContent =
            "Start Your Journey 🌱";


        text.textContent =
            "Add some journal entries to begin tracking your emotional well-being.";

        return;

    }


    const counts =
        calculateMoodCounts();


    const positive =
        counts.Happy +
        counts.Calm;


    const negative =
        counts.Sad +
        counts.Stressed;


    if (positive > negative) {

        title.textContent =
            "You're Doing Well 🌱";


        text.textContent =
            "Your recent entries show more positive or calm moods. Keep taking time to care for yourself and celebrate your small achievements.";

    }


    else if (counts.Stressed >= 2) {

        title.textContent =
            "Take a Breath 💙";


        text.textContent =
            "You've recorded several stressful moments. Consider taking a short break, practicing slow breathing, or talking with someone you trust.";

    }


    else if (counts.Sad >= 2) {

        title.textContent =
            "Be Kind to Yourself ❤️";


        text.textContent =
            "You've experienced some difficult moments recently. Give yourself permission to rest and process your emotions.";

    }


    else {

        title.textContent =
            "Keep Checking In 🌿";


        text.textContent =
            "Regularly recording your emotions can help you understand your mood patterns and become more aware of your well-being.";

    }

}



/* =================================
   RECENT HISTORY
================================= */

function loadHistory() {

    const container =
        document.getElementById(
            "history-container"
        );


    if (!container) {

        return;

    }


    if (entries.length === 0) {

        return;

    }


    container.innerHTML = "";


    const recentEntries =
        entries.slice(0, 7);


    recentEntries.forEach(
        function(entry) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "history-item";


            item.innerHTML = `

                <div class="history-left">

                    <span class="history-emoji">

                        ${getMoodEmoji(entry.mood)}

                    </span>


                    <div>

                        <div class="history-mood">

                            ${escapeHTML(entry.mood)}

                        </div>


                        <div class="history-date">

                            ${escapeHTML(entry.date)}

                        </div>

                    </div>

                </div>

            `;


            container.appendChild(item);

        }
    );

}



/* =================================
   SECURITY
================================= */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}



/* =================================
   MINDFULNESS WHEEL
================================= */

const wheelCanvas =
    document.getElementById(
        "wheelCanvas"
    );


const spinButton =
    document.getElementById(
        "spinButton"
    );


const wheelResult =
    document.getElementById(
        "wheelResult"
    );



if (
    wheelCanvas &&
    spinButton &&
    wheelResult
) {

    const ctx =
        wheelCanvas.getContext(
            "2d"
        );


    const activities = [

        "🫁 Deep Breathing",

        "💧 Drink Water",

        "🧘 Mindful Moment",

        "🎵 Listen to Music",

        "🚶 Take a Short Walk",

        "✍️ Write in Journal",

        "😊 Positive Thought",

        "🌿 Take a Short Break"

    ];


    const wheelColors = [

        "#d8f3ff",

        "#ffe8f2",

        "#e5f7e5",

        "#fff1cc",

        "#e5ddff",

        "#ffdede",

        "#dff7f2",

        "#f0e5ff"

    ];


    let currentRotation = 0;

    let spinning = false;


    const center =
        wheelCanvas.width / 2;


    const radius =
        wheelCanvas.width / 2;


    const sliceAngle =
        (2 * Math.PI) /
        activities.length;



    /* =================================
       DRAW WHEEL
    ================================= */

    function drawWheel() {

        ctx.clearRect(

            0,

            0,

            wheelCanvas.width,

            wheelCanvas.height

        );


        for (
            let i = 0;
            i < activities.length;
            i++
        ) {

            const startAngle =
                i *
                sliceAngle +
                currentRotation;


            const endAngle =
                startAngle +
                sliceAngle;


            /* Draw segment */

            ctx.beginPath();


            ctx.moveTo(
                center,
                center
            );


            ctx.arc(

                center,

                center,

                radius,

                startAngle,

                endAngle

            );


            ctx.closePath();


            ctx.fillStyle =
                wheelColors[i];


            ctx.fill();


            ctx.strokeStyle =
                "rgba(255,255,255,0.9)";


            ctx.lineWidth = 2;


            ctx.stroke();



            /* Text */

            ctx.save();


            ctx.translate(
                center,
                center
            );


            ctx.rotate(
                startAngle +
                sliceAngle / 2
            );


            ctx.textAlign =
                "right";


            ctx.textBaseline =
                "middle";


            ctx.fillStyle =
                "#333";


            ctx.font =
                "bold 12px Poppins";


            let text =
                activities[i];


            if (text.length > 20) {

                text =
                    text.substring(
                        0,
                        20
                    ) + "...";

            }


            ctx.fillText(

                text,

                radius - 15,

                0

            );


            ctx.restore();

        }



        /* =================================
           CENTER CIRCLE
        ================================= */

        ctx.beginPath();


        ctx.arc(

            center,

            center,

            38,

            0,

            2 * Math.PI

        );


        ctx.fillStyle =
            "#ffffff";


        ctx.fill();


        ctx.strokeStyle =
            "#0077ff";


        ctx.lineWidth = 3;


        ctx.stroke();


        ctx.fillStyle =
            "#0077ff";


        ctx.font =
            "bold 13px Poppins";


        ctx.textAlign =
            "center";


        ctx.textBaseline =
            "middle";


        ctx.fillText(

            "SPIN",

            center,

            center

        );

    }



    /* Draw initial wheel */

    drawWheel();



    /* =================================
       SPIN BUTTON
    ================================= */

    spinButton.addEventListener(
        "click",
        function() {

            if (spinning) {

                return;

            }


            spinning = true;


            spinButton.disabled =
                true;


            wheelResult.textContent =
                "Spinning... 🎡";


            const randomIndex =
                Math.floor(

                    Math.random() *
                    activities.length

                );


            const fullSpins =
                5 +
                Math.random() * 3;


            const targetRotation =

                fullSpins *
                2 *
                Math.PI;


            const selectedPosition =

                (
                    activities.length -
                    randomIndex
                ) *
                sliceAngle;


            const startRotation =
                currentRotation;


            const finalRotation =

                startRotation +
                targetRotation +
                selectedPosition;


            const duration =
                4000;


            const startTime =
                performance.now();



            /* =================================
               ANIMATION
            ================================= */

            function animate(currentTime) {

                const elapsed =
                    currentTime -
                    startTime;


                const progress =
                    Math.min(

                        elapsed /
                        duration,

                        1

                    );


                /* Smooth slowing effect */

                const easedProgress =

                    1 -
                    Math.pow(

                        1 - progress,

                        4

                    );


                currentRotation =

                    startRotation +

                    (
                        finalRotation -
                        startRotation
                    ) *
                    easedProgress;


                drawWheel();


                if (progress < 1) {

                    requestAnimationFrame(
                        animate
                    );

                }

                else {

                    spinning =
                        false;


                    spinButton.disabled =
                        false;


                    wheelResult.innerHTML =

                        "🎉 <strong>" +

                        activities[
                            randomIndex
                        ] +

                        "</strong><br>" +

                        "Take a few minutes to enjoy this activity.";

                }

            }


            requestAnimationFrame(
                animate
            );

        }
    );

}



/* =================================
   INITIALIZE PAGE
================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateOverview();

        updateMoodBars();

        createMoodChart();

        generateInsight();

        loadHistory();

    }
);