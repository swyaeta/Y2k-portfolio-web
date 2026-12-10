
const counter = document.getElementById("counter");
async function updateCounter() {
    try {
        // Check if a visitor number is already saved
        const savedNumber = sessionStorage.getItem("visitorNumber");

        if (savedNumber) {
            counter.textContent = savedNumber;
            return;
        }
        const response = await fetch(
            "https://abacus.jasoncameron.dev/hit/myportfolio/visitors"
        );

        if (!response.ok) {
            throw new Error("API error: " + response.status);
        }
        const data = await response.json();
        counter.textContent = data.value;

        // this saves the visitor number
        sessionStorage.setItem("visitorNumber", data.value);
        sessionStorage.setItem("visited", "true");

    } catch (error) {
        console.error("Counter failed:", error);
        counter.textContent = "Error";
    }
}

updateCounter();
