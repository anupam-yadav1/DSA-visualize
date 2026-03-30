let arr = [];

// Random array generate
function generateArray() {
    arr = [];
    for (let i = 0; i < 20; i++) {
        arr.push(Math.floor(Math.random() * 20) + 1);
    }
    createBars();
}

// Bars create
function createBars() {
    let container = document.getElementById("array");
    container.innerHTML = "";

    arr.forEach(value => {
        let bar = document.createElement("div");
        bar.style.height = value * 10 + "px";
        bar.classList.add("bar");
        container.appendChild(bar);
    });
}

// Delay function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Bubble Sort
async function bubbleSort() {
    let bars = document.querySelectorAll(".bar");

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {
                // swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                createBars();
                await sleep(200);
            }
        }
    }
}

// Start me ek array dikha do
generateArray();