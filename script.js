
let humanity = 100;
let stability = 100;
let implantation = 0;
let psycho = 0;

let installed = new Set();

const messages = [
    "Neural connection established.",
    "Unknown signal detected.",
    "Memory sector corrupted.",
    "Who are you?",
    "Organic components detected.",
    "Humanity parameter decreasing.",
    "Your body is becoming obsolete.",
    "WARNING: SYSTEM INSTABILITY.",
    "Can you hear me?",
    "There is something inside your head."
];

function log(message) {
    const terminal = document.getElementById("terminal-content");
    const line = document.createElement("p");

    line.textContent = "> " + message;
    terminal.appendChild(line);

    if (terminal.children.length > 30) {
        terminal.removeChild(terminal.firstChild);
    }

    terminal.scrollTop = terminal.scrollHeight;
}

function updateUI() {
    humanity = Math.max(0, humanity);
    stability = Math.max(0, stability);
    psycho = Math.min(100, psycho);
    implantation = Math.min(100, implantation);

    document.getElementById("humanity-value").textContent = humanity + "%";
    document.getElementById("stability-value").textContent = stability + "%";
    document.getElementById("implant-value").textContent = implantation + "%";
    document.getElementById("psycho-value").textContent = psycho + "%";

    document.getElementById("humanity-bar").style.width = humanity + "%";
    document.getElementById("stability-bar").style.width = stability + "%";
    document.getElementById("implant-bar").style.width = implantation + "%";
    document.getElementById("psycho-bar").style.width = psycho + "%";

    updateStage();
}

function updateStage() {
    const stage = document.getElementById("stage");
    const title = document.getElementById("title");
    const description = document.getElementById("description");

    if (psycho < 20) {
        stage.textContent = "STAGE 0 — HUMAN";
        title.textContent = "WELCOME, USER";
        description.textContent = "Your body is still yours.";
    } else if (psycho < 40) {
        stage.textContent = "STAGE 1 — AUGMENTED";
        title.textContent = "ENHANCEMENT ACTIVE";
        description.textContent = "Something feels different.";
    } else if (psycho < 60) {
        stage.textContent = "STAGE 2 — UNSTABLE";
        title.textContent = "SIGNAL LOST";
        description.textContent = "Your memories are changing.";
    } else if (psycho < 80) {
        stage.textContent = "STAGE 3 — CORRUPTED";
        title.textContent = "SYSTEM FAILURE";
        description.textContent = "Reality is becoming unreliable.";
    } else {
        stage.textContent = "STAGE 4 — CYBERPSYCHOSIS";
        title.textContent = "HUMANITY NOT FOUND";
        description.textContent = "You are no longer yourself.";

        document.body.classList.add("mad");
    }

    if (psycho < 100) {
        document.body.classList.remove("mad");
    }

    if (psycho >= 100) {
        document.getElementById("ending").classList.remove("hidden");
    }
}

function installImplant(amount, name) {
    if (installed.has(name)) {
        log("ERROR: " + name + " ALREADY INSTALLED.");
        return;
    }

    installed.add(name);

    implantation = Math.min(100, implantation + amount);
    psycho = Math.min(100, psycho + amount);
    humanity = Math.max(0, humanity - amount);
    stability = Math.max(0, stability - Math.floor(amount * 0.7));

    log("Installing " + name + "...");
    log("Hardware successfully connected.");

    const randomMessage =
        messages[Math.floor(Math.random() * messages.length)];

    setTimeout(() => {
        log(randomMessage);
    }, 500);

    if (psycho >= 40) {
        document.body.classList.add("mad");
    }

    updateUI();
}

document.getElementById("install").addEventListener("click", () => {
    installImplant(10, "STANDARD IMPLANT " + installed.size);
});

document.getElementById("reset").addEventListener("click", resetSystem);

function resetSystem() {
    humanity = 100;
    stability = 100;
    implantation = 0;
    psycho = 0;

    installed.clear();

    document.getElementById("ending").classList.add("hidden");
    document.body.classList.remove("mad");

    document.getElementById("terminal-content").innerHTML =
        "<p>> System rebooted.</p><p>> User restored.</p>";

    log("All systems operational.");

    updateUI();
}

updateUI();
