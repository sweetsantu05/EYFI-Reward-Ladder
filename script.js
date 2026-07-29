lucide.createIcons();

const milestones = [
    {
        title: "Scout",
        icon: "🌱",
        registrations: "Selected",
        rewards: ["Private Community", "Starter Kit"],
        state: "completed",
        statusLabel: "Unlocked"
    },
    {
        title: "Campus Ambassador",
        icon: "🏅",
        registrations: "25 Registrations",
        rewards: ["Official Title", "Swag Drop", "Prize Challenge"],
        state: "current",
        statusLabel: "Next focus"
    },
    {
        title: "Exclusive Merch",
        icon: "🎁",
        registrations: "50 Registrations",
        rewards: ["Campus Event Grant", "Exclusive Merchandise"],
        state: "locked",
        statusLabel: "Soon"
    },
    {
        title: "Mentorship",
        icon: "🎓",
        registrations: "75 Registrations",
        rewards: ["Mentorship Access", "Event Grants"],
        state: "locked",
        statusLabel: "Aspire"
    },
    {
        title: "Paid Internship",
        icon: "💼",
        registrations: "100 Registrations",
        rewards: ["Internship Opportunity", "Ambassador Events"],
        state: "locked",
        statusLabel: "Momentum"
    },
    {
        title: "Founding Team",
        icon: "👑",
        registrations: "200 Registrations",
        rewards: ["Founding Team Consideration"],
        state: "ultimate",
        statusLabel: "Legendary"
    }
];

const container = document.getElementById("journeyContainer");
const progressFill = document.querySelector(".progress-fill");
const progressBar = document.querySelector(".progress-bar");
const progressValue = document.querySelector(".progress-value");

milestones.forEach((item) => {
    const card = document.createElement("article");
    card.className = `journey-card ${item.state}`;
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
        <div class="journey-icon">${item.icon}</div>
        <div class="journey-content">
            <span class="card-pill">${item.statusLabel}</span>
            <span class="milestone">${item.registrations}</span>
            <h3>${item.title}</h3>
            <ul>
                ${item.rewards.map((reward) => `<li>${reward}</li>`).join("")}
            </ul>
        </div>
    `;

    container.appendChild(card);
});

window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        if (progressFill) {
            progressFill.style.width = "84%";
        }

        if (progressBar) {
            progressBar.setAttribute("aria-valuenow", "42");
        }

        if (progressValue) {
            progressValue.textContent = "42 / 50";
        }
    });
});