document.addEventListener("DOMContentLoaded", () => {

    const addActivityButtons =
    document.querySelectorAll(".add-activity");
    // Open Add Activity form
    addActivityButtons.forEach(button => {
    button.addEventListener("click", () => {

        const existingForm = document.querySelector(".activity-modal");

        if (existingForm) {
            existingForm.remove();
            return;
        }

        const modal = document.createElement("div");

        modal.className = "activity-modal";

        modal.innerHTML = `
            <div class="activity-form">

                <div class="form-header">
                    <h2>Add Activity</h2>
                    <button class="close-form">&times;</button>
                </div>

                <label for="activityType">Activity Type</label>

                <select id="activityType">
                    <option value="transport">Transportation</option>
                    <option value="energy">Energy</option>
                    <option value="water">Water</option>
                    <option value="waste">Waste</option>
                </select>

                <label for="activityValue">Amount</label>

                <input
                    type="number"
                    id="activityValue"
                    placeholder="Enter amount"
                    min="0"
                >

                <button class="save-activity">
                    Save Activity
                </button>

            </div>
        `;

        document.body.appendChild(modal);

        // Close form
        const closeButton = modal.querySelector(".close-form");

        closeButton.addEventListener("click", () => {
            modal.remove();
        });

        // Save activity
        const saveButton = modal.querySelector(".save-activity");

        saveButton.addEventListener("click", () => {

            const activityType =
                modal.querySelector("#activityType").value;

            const activityValue =
                modal.querySelector("#activityValue").value;

            if (activityValue === "" || Number(activityValue) <= 0) {
                alert("Please enter a valid amount.");
                return;
            }

          const conversionFactors = {
    transport: 0.21,
    energy: 0.50,
    water: 0.001,
    waste: 0.10
};

const co2Saved =
    Number(activityValue) * conversionFactors[activityType];

const activity = {
    type: activityType,
    amount: Number(activityValue),
    co2: co2Saved,
    date: new Date().toLocaleDateString()
};

            // Get existing activities
            const activities =
                JSON.parse(localStorage.getItem("ecoActivities")) || [];

            // Add new activity
            activities.push(activity);

            // Save to browser storage
            localStorage.setItem(
                "ecoActivities",
                JSON.stringify(activities)
            );

            // Update activity count
            const activityCount =
                document.querySelector(".stat-card h3");

            activityCount.textContent = activities.length;

// Update CO₂ saved
const totalCO2 = activities.reduce(
    (total, activity) => total + activity.co2,
    0
);

const co2Card = document.querySelectorAll(".stat-card h3")[1];

co2Card.textContent = `${totalCO2.toFixed(2)} kg`;

// Update Water Saved
const totalWater = activities.reduce(
    (total, activity) => {
        if (activity.type === "water") {
            return total + activity.amount;
        }

        return total;
    },
    0
);

const waterCard = document.querySelectorAll(".stat-card h3")[2];

waterCard.textContent = `${totalWater} L`;

// Calculate Eco Score
let ecoScore = 50;

activities.forEach((activity) => {

    if (activity.type === "water") {
        ecoScore += 5;
    }

    if (activity.type === "waste") {
        ecoScore += 5;
    }

    if (activity.type === "energy") {
        ecoScore += 4;
    }

    if (activity.type === "transport") {
        ecoScore += 3;
    }

});

ecoScore = Math.min(ecoScore, 100);

const scoreCard = document.querySelectorAll(".stat-card h3")[3];

scoreCard.textContent = ecoScore;


         // Update recent activities
updateActivitiesList(activities);  

            // Close form
modal.remove();

// Refresh all EcoTrack sections
refreshEcoTrack();

alert("Activity saved successfully!");
        });

    });
    });

    // Convert activity value into readable text
    function formatActivityType(type) {

        const names = {
            transport: "Transportation",
            energy: "Energy",
            water: "Water",
            waste: "Waste"
        };

        return names[type] || "Activity";
    }


   // Load saved activities when page opens
const activities =
    JSON.parse(localStorage.getItem("ecoActivities")) || [];


// Update activity count
const activityCount =
    document.querySelector(".stat-card h3");

activityCount.textContent = activities.length;


// Calculate total CO₂
const totalCO2 = activities.reduce(
    (total, activity) => total + (activity.co2 || 0),
    0
);

const co2Card =
    document.querySelectorAll(".stat-card h3")[1];

co2Card.textContent = `${totalCO2.toFixed(2)} kg`;


// Calculate total water
const totalWater = activities.reduce(
    (total, activity) => {

        if (activity.type === "water") {
            return total + activity.amount;
        }

        return total;
    },
    0
);

const waterCard =
    document.querySelectorAll(".stat-card h3")[2];

waterCard.textContent = `${totalWater} L`;


// Calculate Eco Score
let ecoScore = 50;

activities.forEach((activity) => {

    if (activity.type === "water") {
        ecoScore += 5;
    }

    if (activity.type === "waste") {
        ecoScore += 5;
    }

    if (activity.type === "energy") {
        ecoScore += 4;
    }

    if (activity.type === "transport") {
        ecoScore += 3;
    }

});

ecoScore = Math.min(ecoScore, 100);

const scoreCard =
    document.querySelectorAll(".stat-card h3")[3];

scoreCard.textContent = ecoScore;

updateActivitiesList(activities);

});

// Create Impact Overview chart

const chartCanvas = document.getElementById("impactChart");

if (chartCanvas) {

    const chartActivities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    const labels = chartActivities.map(
        (activity, index) => `Activity ${index + 1}`
    );

    const co2Data = chartActivities.map(
        activity => activity.co2 || 0
    );

    window.impactChart = new Chart(chartCanvas, {
        type: "line",

        data: {
            labels: labels,
            datasets: [{
                label: "CO₂ Saved (kg)",
                data: co2Data,
                borderColor: "#238b68",
                backgroundColor: "rgba(35, 139, 104, 0.10)",
                borderWidth: 3,
                fill: true,
                tension: 0.35,
                pointRadius: 5,
                pointBackgroundColor: "#238b68"
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true
                }
            },

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateActivitiesList(activities) {

    const activitiesList =
        document.querySelector(".activities-list");

    if (!activitiesList) {
        return;
    }

    if (activities.length === 0) {

        activitiesList.innerHTML = `
            <div class="empty-state">
                <span>🌱</span>
                <p>No activities recorded yet.</p>
                <small>Add your first activity to start tracking.</small>
            </div>
        `;

        return;
    }

    activitiesList.innerHTML = "";

    activities.slice().reverse().forEach((activity) => {

        const item = document.createElement("div");

        item.className = "activity-item";

        item.innerHTML = `
            <div class="activity-info">
                <span class="activity-icon">🌱</span>

                <div>
                    <strong>
                        ${formatActivityType(activity.type)}
                    </strong>

                    <small>
                        ${activity.amount} units · ${activity.date}
                    </small>
                </div>
            </div>

            <span class="activity-co2">
                ${(activity.co2 || 0).toFixed(2)} kg CO₂
            </span>
        `;

        activitiesList.appendChild(item);
    });
}

function formatActivityType(type) {

    const names = {
        transport: "Transportation",
        energy: "Energy",
        water: "Water",
        waste: "Waste"
    };

    return names[type] || "Activity";
}

// Page navigation

const dashboardNav =
    document.getElementById("dashboardNav");

const activitiesNav =
    document.getElementById("activitiesNav");

const statisticsNav =
    document.getElementById("statisticsNav");

const goalsNav =
    document.getElementById("goalsNav");

const tipsNav =
    document.getElementById("tipsNav");

const profileNav =
    document.getElementById("profileNav");

const dashboard =
    document.querySelector(".dashboard");

const activitiesPage =
    document.querySelector(".activities-page");

const statisticsPage =
    document.querySelector(".statistics-page");

const goalsPage =
    document.querySelector(".goals-page");

const tipsPage =
    document.querySelector(".tips-page");

const profilePage =
    document.querySelector(".profile-page");

const navItems =
    document.querySelectorAll(".nav-item");


// Dashboard navigation
if (dashboardNav) {

    dashboardNav.addEventListener("click", () => {

        dashboard.style.display = "block";

activitiesPage.classList.remove("active");
statisticsPage.classList.remove("active");
goalsPage.classList.remove("active");
tipsPage.classList.remove("active");
profilePage.classList.remove("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        dashboardNav.classList.add("active");
    });

}


// Activities navigation
if (activitiesNav) {

    activitiesNav.addEventListener("click", () => {

        dashboard.style.display = "none";

activitiesPage.classList.add("active");
statisticsPage.classList.remove("active");
goalsPage.classList.remove("active");
tipsPage.classList.remove("active");
profilePage.classList.remove("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        activitiesNav.classList.add("active");
    });

}

// Statistics navigation

if (statisticsNav) {

    statisticsNav.addEventListener("click", () => {

        dashboard.style.display = "none";

activitiesPage.classList.remove("active");
statisticsPage.classList.add("active");
goalsPage.classList.remove("active");
tipsPage.classList.remove("active");
profilePage.classList.remove("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        statisticsNav.classList.add("active");

    });

}

// Goals navigation

if (goalsNav) {

    goalsNav.addEventListener("click", () => {

        dashboard.style.display = "none";

activitiesPage.classList.remove("active");
statisticsPage.classList.remove("active");
goalsPage.classList.add("active");
tipsPage.classList.remove("active");
profilePage.classList.remove("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        goalsNav.classList.add("active");

    });

}

// Tips navigation

if (tipsNav) {

    tipsNav.addEventListener("click", () => {

        dashboard.style.display = "none";

activitiesPage.classList.remove("active");
statisticsPage.classList.remove("active");
goalsPage.classList.remove("active");
tipsPage.classList.add("active");
profilePage.classList.remove("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        tipsNav.classList.add("active");

    });

}

// Profile navigation

if (profileNav) {

    profileNav.addEventListener("click", () => {

        dashboard.style.display = "none";
        activitiesPage.classList.remove("active");
        statisticsPage.classList.remove("active");
        goalsPage.classList.remove("active");
        tipsPage.classList.remove("active");
        profilePage.classList.add("active");

        navItems.forEach(item => {
            item.classList.remove("active");
        });

        profileNav.classList.add("active");

    });

}

// Update Statistics page

function updateStatistics() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    // Total CO₂
    const totalCO2 = activities.reduce(
        (total, activity) => total + (activity.co2 || 0),
        0
    );

    const statisticsCO2 =
        document.getElementById("statisticsCO2");

    if (statisticsCO2) {
        statisticsCO2.textContent =
            `${totalCO2.toFixed(2)} kg`;
    }


    // Total Water
    const totalWater = activities.reduce(
        (total, activity) => {

            if (activity.type === "water") {
                return total + activity.amount;
            }

            return total;
        },
        0
    );

    const statisticsWater =
        document.getElementById("statisticsWater");

    if (statisticsWater) {
        statisticsWater.textContent =
            `${totalWater} L`;
    }


    // Eco Score
    let ecoScore = 50;

    activities.forEach((activity) => {

        if (activity.type === "water") {
            ecoScore += 5;
        }

        if (activity.type === "waste") {
            ecoScore += 5;
        }

        if (activity.type === "energy") {
            ecoScore += 4;
        }

        if (activity.type === "transport") {
            ecoScore += 3;
        }

    });

    ecoScore = Math.min(ecoScore, 100);

    const statisticsScore =
        document.getElementById("statisticsScore");

    if (statisticsScore) {
        statisticsScore.textContent = ecoScore;
    }
}

updateStatistics();

// Activity Breakdown Chart

const breakdownCanvas =
    document.getElementById("activityBreakdownChart");

if (breakdownCanvas) {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    const activityCounts = {
        transport: 0,
        energy: 0,
        water: 0,
        waste: 0
    };

    activities.forEach((activity) => {

        if (activityCounts.hasOwnProperty(activity.type)) {
            activityCounts[activity.type]++;
        }

    });

    window.breakdownChart = new Chart(breakdownCanvas, {

        type: "doughnut",

        data: {

            labels: [
                "Transportation",
                "Energy",
                "Water",
                "Waste"
            ],

            datasets: [{
                data: [
                    activityCounts.transport,
                    activityCounts.energy,
                    activityCounts.water,
                    activityCounts.waste
                ],

                backgroundColor: [
                    "#238b68",
                    "#58a88a",
                    "#8acbb2",
                    "#b8e5d2"
                ],

                borderWidth: 0
            }]

        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }

    });

}

function updateFullActivitiesList(filterType = "all") {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    const fullList =
        document.querySelector(".full-activities-list");

    const filter =
        document.getElementById("activityFilter");

    if (!fullList) {
        return;
    }

    // Keep selected filter
    if (filter && filter.value !== filterType) {
        filter.value = filterType;
    }

    const filteredActivities =
        filterType === "all"
            ? activities
            : activities.filter(
                activity => activity.type === filterType
            );

    if (filteredActivities.length === 0) {

        fullList.innerHTML = `
            <p class="no-activities">
                No activities found.
            </p>
        `;

        return;
    }

    fullList.innerHTML = "";

    filteredActivities
        .slice()
        .reverse()
        .forEach((activity) => {

            const originalIndex =
                activities.indexOf(activity);

            const item =
                document.createElement("div");

            item.className = "full-activity-item";

            item.innerHTML = `
                <div class="full-activity-info">

                    <span class="activity-icon">
                        🌱
                    </span>

                    <div>
                        <strong>
                            ${formatActivityType(activity.type)}
                        </strong>

                        <small>
                            ${activity.amount} units · ${activity.date}
                        </small>
                    </div>

                </div>

                <div class="full-activity-actions">

                    <span class="full-activity-impact">
                        ${(activity.co2 || 0).toFixed(2)} kg CO₂
                    </span>

                    <button
                        class="edit-activity"
                        data-index="${originalIndex}">
                        ✏️
                    </button>

                    <button
                        class="delete-activity"
                        data-index="${originalIndex}">
                        🗑️
                    </button>

                </div>
            `;

            fullList.appendChild(item);
        });


    // Edit buttons
    fullList
        .querySelectorAll(".edit-activity")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);

                editActivity(index);
            });

        });


    // Delete buttons
    fullList
        .querySelectorAll(".delete-activity")
        .forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);

                deleteActivity(index);
            });

        });

}

const activityFilter =
    document.getElementById("activityFilter");

if (activityFilter) {

    activityFilter.addEventListener("change", () => {

        updateFullActivitiesList(
            activityFilter.value
        );

    });

}

function deleteActivity(index) {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    if (!activities[index]) {
        return;
    }

    const confirmed =
        confirm(
            "Are you sure you want to delete this activity?"
        );

    if (!confirmed) {
        return;
    }

    activities.splice(index, 1);

    localStorage.setItem(
        "ecoActivities",
        JSON.stringify(activities)
    );

    refreshEcoTrack();
}

function editActivity(index) {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    const activity = activities[index];

    if (!activity) {
        return;
    }

    const newType =
        prompt(
            "Enter activity type:\ntransport, energy, water, waste",
            activity.type
        );

    if (!newType) {
        return;
    }

    const validTypes = [
        "transport",
        "energy",
        "water",
        "waste"
    ];

    if (!validTypes.includes(newType.toLowerCase())) {

        alert(
            "Invalid activity type."
        );

        return;
    }

    const newAmount =
        prompt(
            "Enter new amount:",
            activity.amount
        );

    if (
        newAmount === null ||
        Number(newAmount) <= 0
    ) {
        alert("Please enter a valid amount.");
        return;
    }


    const conversionFactors = {
        transport: 0.21,
        energy: 0.50,
        water: 0.001,
        waste: 0.10
    };


    const type =
        newType.toLowerCase();

    const amount =
        Number(newAmount);


    activity.type = type;
    activity.amount = amount;

    activity.co2 =
        amount * conversionFactors[type];


    activities[index] = activity;


    localStorage.setItem(
        "ecoActivities",
        JSON.stringify(activities)
    );


    refreshEcoTrack();

}

updateFullActivitiesList();

// Update Activities summary cards

function updateActivitySummary() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    // Total activities
    const totalElement =
        document.getElementById("activitiesTotal");

    if (totalElement) {
        totalElement.textContent = activities.length;
    }


    // Total CO₂
    const totalCO2 = activities.reduce(
        (total, activity) => total + (activity.co2 || 0),
        0
    );

    const co2Element =
        document.getElementById("activitiesCO2");

    if (co2Element) {
        co2Element.textContent =
            `${totalCO2.toFixed(2)} kg`;
    }


    // Total Water
    const totalWater = activities.reduce(
        (total, activity) => {

            if (activity.type === "water") {
                return total + activity.amount;
            }

            return total;
        },
        0
    );

    const waterElement =
        document.getElementById("activitiesWater");

    if (waterElement) {
        waterElement.textContent =
            `${totalWater} L`;
    }
}

updateActivitySummary();

// Update Goals progress

function updateGoals() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    // Water goal
    const totalWater = activities.reduce(
        (total, activity) => {

            if (activity.type === "water") {
                return total + Number(activity.amount || 0);
            }

            return total;
        },
        0
    );

    const waterCurrent =
        document.getElementById("waterGoalCurrent");

    const waterProgress =
        document.getElementById("waterGoalProgress");

    if (waterCurrent) {
        waterCurrent.textContent = `${totalWater} L`;
    }

    if (waterProgress) {
        const percentage =
            Math.min((totalWater / 100) * 100, 100);

        waterProgress.style.width = `${percentage}%`;
    }


    // Activity goal
    const activityCount = activities.length;

    const activityCurrent =
        document.getElementById("activityGoalCurrent");

    const activityProgress =
        document.getElementById("activityGoalProgress");

    if (activityCurrent) {
        activityCurrent.textContent =
            `${activityCount} activities`;
    }

    if (activityProgress) {
        const percentage =
            Math.min((activityCount / 10) * 100, 100);

        activityProgress.style.width =
            `${percentage}%`;
    }
}

updateGoals();

// Update Profile data

function updateProfile() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];


    // Activities
    const profileActivities =
        document.getElementById("profileActivities");

    if (profileActivities) {
        profileActivities.textContent = activities.length;
    }


    // CO₂
    const totalCO2 = activities.reduce(
        (total, activity) => total + (activity.co2 || 0),
        0
    );

    const profileCO2 =
        document.getElementById("profileCO2");

    if (profileCO2) {
        profileCO2.textContent =
            `${totalCO2.toFixed(2)} kg`;
    }


    // Water
    const totalWater = activities.reduce(
        (total, activity) => {

            if (activity.type === "water") {
                return total + Number(activity.amount || 0);
            }

            return total;
        },
        0
    );

    const profileWater =
        document.getElementById("profileWater");

    if (profileWater) {
        profileWater.textContent =
            `${totalWater} L`;
    }


    // Eco Score
    let ecoScore = 50;

    activities.forEach((activity) => {

        if (activity.type === "water") {
            ecoScore += 5;
        }

        if (activity.type === "waste") {
            ecoScore += 5;
        }

        if (activity.type === "energy") {
            ecoScore += 4;
        }

        if (activity.type === "transport") {
            ecoScore += 3;
        }

    });

    ecoScore = Math.min(ecoScore, 100);


    const profileScore =
        document.getElementById("profileScore");

    if (profileScore) {
        profileScore.textContent = ecoScore;
    }


    // Progress bar
    const profileProgress =
        document.getElementById("profileProgress");

    if (profileProgress) {
        profileProgress.style.width =
            `${ecoScore}%`;
    }

}

updateProfile();

// Refresh all EcoTrack data after an activity changes

function refreshEcoTrack() {

    updateActivitiesList(
        JSON.parse(localStorage.getItem("ecoActivities")) || []
    );

    updateFullActivitiesList();

    updateActivitySummary();

    updateStatistics();

    updateGoals();

    updateProfile();

refreshImpactChart();
refreshBreakdownChart();

}

function refreshImpactChart() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    if (!window.impactChart) {
        return;
    }

    window.impactChart.data.labels =
        activities.map(
            (activity, index) => `Activity ${index + 1}`
        );

    window.impactChart.data.datasets[0].data =
        activities.map(
            activity => activity.co2 || 0
        );

    window.impactChart.update();
}

function refreshBreakdownChart() {

    const activities =
        JSON.parse(localStorage.getItem("ecoActivities")) || [];

    if (!window.breakdownChart) {
        return;
    }

    const activityCounts = {
        transport: 0,
        energy: 0,
        water: 0,
        waste: 0
    };

    activities.forEach((activity) => {

        if (activityCounts.hasOwnProperty(activity.type)) {
            activityCounts[activity.type]++;
        }

    });

    window.breakdownChart.data.datasets[0].data = [
        activityCounts.transport,
        activityCounts.energy,
        activityCounts.water,
        activityCounts.waste
    ];

    window.breakdownChart.update();
}

// Custom Goals

const createGoalBtn =
    document.getElementById("createGoalBtn");

const goalsGrid =
    document.getElementById("goalsGrid");


function loadCustomGoals() {

    if (!goalsGrid) {
        return;
    }

    const customGoals =
        JSON.parse(localStorage.getItem("ecoCustomGoals")) || [];

    customGoals.forEach((goal, index) => {
        addGoalCard(goal, index);
    });
}


function addGoalCard(goal, index) {

    const card =
        document.createElement("div");

    card.className = "panel goal-card custom-goal";

    card.innerHTML = `
        <div class="goal-card-header">

            <span class="goal-icon">
                🎯
            </span>

            <div>
                <h3>${goal.name}</h3>
                <p>Custom environmental goal</p>
            </div>

        </div>

        <div class="goal-progress">

            <div class="progress-bar">
                <div
                    class="progress-fill"
                    style="width: 0%">
                </div>
            </div>

            <div class="goal-progress-text">
                <span>0</span>
                <span>${goal.target}</span>
            </div>

        </div>
    `;

    goalsGrid.appendChild(card);
}


if (createGoalBtn) {

    createGoalBtn.addEventListener("click", () => {

        const name =
            prompt("Enter your goal name:");

        if (!name) {
            return;
        }

        const target =
            prompt("Enter your target:");

        if (
            target === null ||
            Number(target) <= 0
        ) {
            alert("Please enter a valid target.");
            return;
        }

        const customGoals =
            JSON.parse(
                localStorage.getItem("ecoCustomGoals")
            ) || [];

        const goal = {
            name: name,
            target: Number(target)
        };

        customGoals.push(goal);

        localStorage.setItem(
            "ecoCustomGoals",
            JSON.stringify(customGoals)
        );

        addGoalCard(
            goal,
            customGoals.length - 1
        );

    });

}

loadCustomGoals();