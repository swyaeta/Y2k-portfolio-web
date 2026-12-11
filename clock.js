
console.log("Clock JS is running!");

const clock = document.getElementById("clock");
const check = document.getElementById("check");
const timezone = "Asia/Kathmandu"; //shows my timezone//

function updateClock() {
    if (!clock || !check) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-US", {
        timeZone: timezone
    });

    const hour = Number(now.toLocaleString("en-US", {
        timeZone: timezone,
        hour: "numeric",
        hour12: false
    }));

    if (hour < 9) {
        check.textContent = ":Yes!! I'd love to connect";
    } else if (hour < 18) {
        check.textContent = ":No, I'm prolly at school or practice!";
    } else {
        check.textContent = ":yes, I'm home! ";
    }
}

setInterval(updateClock, 1000);
updateClock();
