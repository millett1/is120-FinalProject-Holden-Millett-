let lastUpdated = new Date("2026-04-21");

let now = new Date();
let diffTime = now - lastUpdated;
let diffDays = Math.floor(diffTime/ (1000 * 60 * 60 * 24));


if (diffDays < 1.1) {
    diffDays = 'Updated today'
} else if (diffDays < 2){
    diffDays = 'Updated Yesterday'
} else {
    diffDays = `Updated ${diffDays} days ago`;

}

document.querySelector("#last_updated").textContent = diffDays

