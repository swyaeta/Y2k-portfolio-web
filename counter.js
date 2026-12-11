
const counter = document.getElementById("counter");

async function updateCounter() {
    if (!counter) return;

    try {
        const response = await fetch(
            "https://abacus.jasoncameron.dev/hit/myportfolio/visitors3" // everytime i increase the number it starts from the start//
        );
        if (!response.ok) {
            throw new Error("Counter error");
        }
        const data = await response.json();
        counter.textContent = data.value;
    } catch (error) {
        console.log("Counter failed:", error);
        counter.textContent = "Unavailable";
    }
}
updateCounter();
