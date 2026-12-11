
const cat = document.getElementById("cat1");
const catText = document.getElementById("cat2");
const meow = document.getElementById("cat-meow");

let cat1 = 200;
let cat2 = 200;
let mouse1 = 200;
let mouse2 = 200;
let step = 0;
let right = true;
let timer;

// all this jus for my ascii cat//
document.addEventListener("mousemove", function(e) {
    mouse1 = e.clientX;
    mouse2 = e.clientY;
});

function sparkle() {
    const star = document.createElement("span");
    const symbols = ["*", "+", "."];
    const colors = ["hotpink", "gold", "deepskyblue"];

    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    star.style.position = "fixed";
    star.style.left = (right ? cat1 - 5 : cat1 + 140) + "px";
    star.style.top = cat2 + 40 + Math.random() * 20 + "px";
    star.style.color = colors[Math.floor(Math.random() * colors.length)];
    star.style.fontSize = "18px";
    star.style.fontWeight = "bold";
    star.style.pointerEvents = "none";
    star.style.zIndex = "99998";

    document.body.appendChild(star);

    setTimeout(function() {
        star.remove();
    }, 700);
}

function meowCat() {
    if (!meow) return;

    meow.textContent = "meow!";
    meow.classList.add("show");

    clearTimeout(timer);

    timer = setTimeout(function() {
        meow.classList.remove("show");
    }, 1200);
}

if (cat) {
    cat.addEventListener("click", meowCat);
    cat.addEventListener("touchstart", meowCat, { passive: true });
}

if (cat && catText) {
    setInterval(function() {
        const x = mouse1 - cat1;
        const y = mouse2 - cat2;
        const distance = Math.hypot(x, y);
        const moving = distance > 80;

        if (moving) {
            cat1 += (x / distance) * 3;
            cat2 += (y / distance) * 3;
            step = 1 - step;

            if (Math.abs(x) > 5) {
                right = x > 0;
            }

            sparkle();
        }

        const eyes = moving ? "o.o" : "^.^";
        const legs = moving && step ? "\\|    |/" : "/|    |\\";

        if (right) {
            catText.textContent =
                "      /\\_/\\\n" +
                "~~~~~( " + eyes + " )\n" +
                "      > u <\n" +
                " (         )\n" +
                "  " + legs;
        } else {
            catText.textContent =
                " /\\_/\\\n" +
                "( " + eyes + " )~~~~~\n" +
                " > u <\n" +
                "(         )\n" +
                " " + legs;
        }

        cat.style.left = cat1 + "px";
        cat.style.top = cat2 + "px";
    }, 60);
}

// this is for my hyno to spin and had music when pressed//
const hypoBox = document.getElementById("hypo-box");
const smileBtn = document.getElementById("smile-btn");
const hypo = document.getElementById("hypo");
const loading = document.getElementById("loading-txt");

const songs = [
    "assets/soft.mp3",
    "assets/chill.mp3",
    "assets/loud.mp3"
];


let number = 0;
let music = new Audio();
music.loop = true;

function spin() {
    if (!hypo) return;

    const spinning = hypo.classList.toggle("spin");

    if (loading) {
        loading.textContent = spinning ? "Smiling..:D" : "Loading......";
    }

    if (spinning) {
        music.src = songs[number];
        music.load();

        music.play().catch(function(error) {
            console.log("Music error:", error);
        });

        number = (number + 1) % songs.length;

    } else {
        music.pause();
        music.currentTime = 0;
    }
}

if (hypoBox) hypoBox.addEventListener("click", spin);
if (smileBtn) smileBtn.addEventListener("click", spin);

// this is the python i added, that runs on render, it take a while as im on a freee plan//
const sayings = [
    "Checking out my projects?",
    "What would you do if Claude was free?",
    "Where do your projects bug you the most?",
    "Have you checked out my latest project?"
];

let sayingNumber = 0;

async function getSaying() {
    const message = document.getElementById("message");

    if (!message) return;

    try {
        const response = await fetch("https://port1-1-kmbb.onrender.com/sayings");

        if (!response.ok) throw new Error("Error");

        message.textContent = await response.text();

    } catch (error) {
        message.textContent = sayings[sayingNumber];
        sayingNumber = (sayingNumber + 1) % sayings.length;
    }
}

getSaying();

async function getProjects() {
    const track = document.querySelector(".projects-track");

    if (!track) return;

    const username = "swyaeta";

    const skip = [
        "swyaeta",
        "port1",
        "keepsy",
        "pulsenepal",
        "pulse-nepal",
        "2d-snowrun",
        "snow-run",
        "puffer-sticks",
        "vstrings"
    ];

    // first time working with apis :(, dm if u find bugs//
    let repos = [];

    try {
        const saved = localStorage.getItem("swyaeta_repos_v1");

        if (saved) {
            const data = JSON.parse(saved);

            if (Date.now() - data.ts < 15 * 60 * 1000 && Array.isArray(data.data)) {
                repos = data.data;
            }
        }

        if (repos.length === 0) {
            const response = await fetch(
                `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`
            );

            if (!response.ok) throw new Error("Error");

            repos = await response.json();

            localStorage.setItem(
                "swyaeta_repos_v1",
                JSON.stringify({
                    ts: Date.now(),
                    data: repos
                })
            );
        }

    } catch (error) {
        console.log("GitHub projects could not load:(", error);
        return;
    }

    repos.forEach(function(repo) {
        if (!repo || repo.fork || skip.includes(repo.name.toLowerCase())) return;

        const card = document.createElement("div");
        card.className = "pro-card";

        const bar = document.createElement("div");
        bar.className = "top1";

        const title = document.createElement("h3");
        title.textContent = repo.name.replace(/[-_]+/g, " ");

        const desc = document.createElement("div");
        desc.className = "pro-desc";

        const language = repo.language ? " [" + repo.language + "]" : "";

        desc.textContent =
            (repo.description || "A small idea from my mind :P.") +
            language;

        const box = document.createElement("div");
        box.className = "try-btn";

        const link = document.createElement("a");

        let website = repo.homepage ? repo.homepage.trim() : "";

        if (website && !website.startsWith("http")) {
            website = "https://" + website;
        }

        if (!website && repo.has_pages) {
            website = `https://${username}.github.io/${repo.name}/`;
        }

        link.href = website || repo.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = website ? "Try" : "Code";

        box.appendChild(link);

        card.appendChild(bar);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(box);

        track.appendChild(card);
    });
}

getProjects();

const lb = document.getElementById("lightbox");
const img = document.getElementById("lbimg");
const year = document.getElementById("lbyear");
const close = document.getElementById("lbclose");

document.querySelectorAll(".polaroid").forEach(function(card) {
    card.addEventListener("click", function() {
        if (!lb || !img || !year) return;

        img.src = card.querySelector("img").src;
        year.textContent = card.querySelector("h4").textContent;
        lb.classList.add("open");
    });
});

if (close && lb) {
    close.addEventListener("click", function() {
        lb.classList.remove("open");
    });

    lb.addEventListener("click", function(e) {
        if (e.target === lb) {
            lb.classList.remove("open");
        }
    });
}
