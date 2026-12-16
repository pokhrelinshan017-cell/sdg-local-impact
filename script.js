// Store and load favourite consultancy keys.
const FAVOURITES_KEY = "khoj-favourites";

const favouritesStatus = document.querySelector("#favourites-status");

const loadFavourites = () => {
    try {
        const stored = localStorage.getItem(FAVOURITES_KEY);

        if (stored === null) {
            return new Set();
        }

        const savedKeys = JSON.parse(stored);

        if (
            !Array.isArray(savedKeys) ||
            !savedKeys.every((key) => typeof key === "string")
        ) {
            throw new Error("Invalid saved favourites.");
        }

        return new Set(savedKeys);
    } catch (error) {
        console.warn("Could not load favourites:", error);

        favouritesStatus.textContent =
            "Saved favourites could not be loaded. You can still browse the consultancies.";

        return new Set();
    }
};

let favourites = loadFavourites();

// Identify a consultancy using its name, address and area.
const getConsultancyKey = ({ name, address, area }) => {
    return JSON.stringify(
        [name, address, area].map((value) => value.trim().toLowerCase())
    );
};

// Update the button's appearance and accessible state.
const updateFavouriteButton = (button, isSaved) => {
    button.textContent = isSaved ? "★ Favourite" : "☆ Favourite";

    button.setAttribute("aria-pressed", String(isSaved));

    button.setAttribute(
        "aria-label",
        `Favourite: ${button.dataset.name}`
    );
};

//Create one line of consultancy information.

const createDetail = (label, value) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = `${label}: ${value}`;
    return paragraph;
};

//create and display consultancy cards.
const displayConsultancies = (consultancies) => {
    const container = document.querySelector(
        "#consultancy-container"
    );

    //Clear proevious cards before displaying the list.
    container.replaceChildren();

    if (consultancies.length === 0) {
        container.textContent = "No consultancy records found.";
        return;
    }

    //create one card for each consultancy.
    consultancies.forEach((consultancy) => {
    const card = document.createElement("article");
    card.className = "consultancy-card";
    card.tabIndex = 0;
    
    const title = document.createElement("h3");
    title.textContent = consultancy.name;

    let chargeText = "Not provided";

    if (Number.isFinite(consultancy.serviceCharge)) {
        chargeText= `Rs. ${consultancy.serviceCharge.toLocaleString("en-IN")}`;
    }
    
    card.append(
        title,
        createDetail("Address", consultancy.address),
        createDetail("Area", consultancy.area),
        createDetail("Study destinations",
        consultancy.studyDestinations.join(", ")
        ),

        createDetail("Application charge", chargeText),
        createDetail("Opening hours", consultancy.openingHours)
    );
    
    const favouriteButton = document.createElement("button");

    favouriteButton.type = "button";
    favouriteButton.className = "favourite-button";
    favouriteButton.dataset.key = getConsultancyKey(consultancy);
    favouriteButton.dataset.name = consultancy.name;

    updateFavouriteButton(
        favouriteButton,
        favourites.has(favouriteButton.dataset.key)
    );

    card.append(favouriteButton);

    container.append(card);
});
};

// Calculate and display a summary of the matching records.
const updateSummary = (consultancies) => {
    const summary = consultancies.reduce(
        (totals, { serviceCharge }) => {
            totals.count += 1;

            if (Number.isFinite(serviceCharge)) {
                totals.totalCharge += serviceCharge;
                totals.knownChargeCount += 1;
            }

            return totals;
        },
        {
            count: 0,
            totalCharge: 0,
            knownChargeCount: 0
        }
    );

    document.querySelector("#summary-count").textContent =
        summary.count;

    let averageText = "Not available";

    if (summary.knownChargeCount > 0) {
        const average =
            summary.totalCharge / summary.knownChargeCount;

        averageText = `Rs. ${average.toLocaleString("en-IN", {
            maximumFractionDigits: 2
        })}`;
    }

    document.querySelector("#summary-average").textContent =
        averageText;
};


// Set up search, area filtering and sorting.

const setupConsultancyFilters = (consultancies) => {
    const searchInput = document.querySelector("#search-input");
    const areaFilter = document.querySelector("#area-filter");
    const sortSelect = document.querySelector("#sort-order");

    const applyFilters = () => {
        const searchText = searchInput.value.trim().toLowerCase();
        const selectedArea = areaFilter.value;
        const selectedSort = sortSelect.value;

        // Find records matching both search and area.
        const filteredConsultancies = consultancies.filter((consultancy) => {
            const searchableText = [
                consultancy.name,
                consultancy.address,
                consultancy.area,
                ...consultancy.studyDestinations
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchText);

            const matchesArea =
                selectedArea === "all" ||
                consultancy.area === selectedArea;

            return matchesSearch && matchesArea;
        });

        // Arrange matching records by application charge.
        if (selectedSort !== "default") {
            filteredConsultancies.sort((a, b) => {
                const aHasCharge = Number.isFinite(a.serviceCharge);
                const bHasCharge = Number.isFinite(b.serviceCharge);

                // Unknown charges stay last. Zero is valid.
                if (!aHasCharge && !bHasCharge) return 0;
                if (!aHasCharge) return 1;
                if (!bHasCharge) return -1;

                if (selectedSort === "charge-asc") {
                    return a.serviceCharge - b.serviceCharge;
                }

                return b.serviceCharge - a.serviceCharge;
            });
        }

        displayConsultancies(filteredConsultancies);
        updateSummary(filteredConsultancies);
    };

    searchInput.addEventListener("input", applyFilters);
    areaFilter.addEventListener("change", applyFilters);
    sortSelect.addEventListener("change", applyFilters);

    setupReportForm(consultancies, applyFilters);

    applyFilters();
};

// Store records added through the form.
const ADDED_CONSULTANCIES_KEY = "khoj-added-consultancies";

const REPORT_AREAS = [
    "Putalisadak",
    "New Baneshwor",
    "Dillibazar",
    "Baghbazar"
];

let addedConsultancies = [];

// Load valid records previously saved in this browser.
const loadAddedConsultancies = () => {
    try {
        const saved = localStorage.getItem(ADDED_CONSULTANCIES_KEY);

        if (saved === null) {
            return [];
        }

        const records = JSON.parse(saved);

        if (!Array.isArray(records)) {
            throw new Error("Saved consultancies must be an array.");
        }

        const validRecords = records.filter((record) =>
            record !== null &&
            typeof record === "object" &&
            ["name", "address", "openingHours"].every((field) =>
                typeof record[field] === "string" &&
                record[field].trim() !== ""
            ) &&
            REPORT_AREAS.includes(record.area) &&
            Array.isArray(record.studyDestinations) &&
            record.studyDestinations.length > 0 &&
            record.studyDestinations.every((destination) =>
                typeof destination === "string" &&
                destination.trim() !== ""
            ) &&
            Number.isFinite(record.serviceCharge) &&
            record.serviceCharge >= 0
        );

        if (validRecords.length !== records.length) {
            document.querySelector("#report-status").textContent =
                "Some saved entries were invalid and could not be loaded.";
        }

        return validRecords;
    } catch (error) {
        console.warn("Could not load saved consultancies:", error);

        document.querySelector("#report-status").textContent =
            "Saved entries could not be loaded. The original list is still available.";

        return [];
    }
};

// Validate the form and save a new consultancy.
const setupReportForm = (consultancies, refreshResults) => {
    const form = document.querySelector("#report-form");
    const status = document.querySelector("#report-status");

    const fields = {
        name: form.querySelector("#report-name"),
        address: form.querySelector("#report-address"),
        area: form.querySelector("#report-area"),
        charge: form.querySelector("#report-charge"),
        destinations: form.querySelector("#report-destinations"),
        hours: form.querySelector("#report-hours")
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        status.textContent = "";

        // Clear errors from the previous submission.
        Object.values(fields).forEach((field) => {
            document.getElementById(`${field.id}-error`).textContent = "";
            field.removeAttribute("aria-invalid");
        });

        let firstInvalidField = null;

        // Show a message beside an invalid field.
        const showError = (field, message) => {
            document.getElementById(`${field.id}-error`).textContent = message;
            field.setAttribute("aria-invalid", "true");

            if (firstInvalidField === null) {
                firstInvalidField = field;
            }
        };

        const chargeValue = fields.charge.value.trim();

        const newRecord = {
            name: fields.name.value.trim(),
            address: fields.address.value.trim(),
            area: fields.area.value,
            studyDestinations: fields.destinations.value
                .split(",")
                .map((destination) => destination.trim())
                .filter((destination) => destination !== ""),
            serviceCharge: Number(chargeValue),
            openingHours: fields.hours.value.trim()
        };

        // Check every required field.
        if (newRecord.name === "") {
            showError(fields.name, "Enter the consultancy name.");
        }

        if (newRecord.address === "") {
            showError(fields.address, "Enter the address.");
        }

        if (!REPORT_AREAS.includes(newRecord.area)) {
            showError(fields.area, "Choose one of the listed areas.");
        }

        if (
            chargeValue === "" ||
            fields.charge.validity.badInput ||
            !Number.isFinite(newRecord.serviceCharge) ||
            newRecord.serviceCharge < 0 ||
            fields.charge.validity.stepMismatch
        ) {
            showError(
                fields.charge,
                "Enter 0 or more, using up to two decimal places."
            );
        }

        if (newRecord.studyDestinations.length === 0) {
            showError(
                fields.destinations,
                "Enter at least one study destination."
            );
        }

        if (newRecord.openingHours === "") {
            showError(fields.hours, "Enter the opening days and hours.");
        }

        // Stop and focus the first field that needs correction.
        if (firstInvalidField !== null) {
            status.textContent = "Please correct the marked fields.";
            firstInvalidField.focus();
            return;
        }

        // Prevent adding the same consultancy at the same location.
        const newKey = getConsultancyKey(newRecord);

        const alreadyExists = consultancies.some((record) =>
            getConsultancyKey(record) === newKey
        );

        if (alreadyExists) {
            showError(
                fields.name,
                "This consultancy already exists at this address and area."
            );

            status.textContent = "This record has already been added.";
            fields.name.focus();
            return;
        }

        const nextAdded = [...addedConsultancies, newRecord];

        // Save first. Update the displayed list only if saving succeeds.
        try {
            localStorage.setItem(
                ADDED_CONSULTANCIES_KEY,
                JSON.stringify(nextAdded)
            );
        } catch (error) {
            console.error("Could not save the consultancy:", error);

            status.textContent =
                "The entry could not be saved in this browser. Your form values have been kept.";

            return;
        }

        addedConsultancies = nextAdded;
        consultancies.push(newRecord);
        form.reset();

        // Show all records so the new entry is not hidden by a filter.
        document.querySelector("#search-input").value = "";
        document.querySelector("#area-filter").value = "all";
        document.querySelector("#sort-order").value = "default";

        refreshResults();

        status.textContent =
            `${newRecord.name} added and saved in this browser. Search, area and sorting have been reset.`;
    });

    // Enable the button after the submit handler is ready.
    document.querySelector("#submit-report").disabled = false;
};

// Load Consultancy Data from data.json.

const loadConsultancies = async () => {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) {
            throw new Error(`Could not fetch data. Status: ${response.status}`);
        }
        const consultancies = await response.json();

        if (!Array.isArray(consultancies)) {
            throw new Error('data.json must contain an array.');
        }

        const savedRecords = loadAddedConsultancies();

// Start with the identities of the original records.

const knownKeys = new Set(
    consultancies.map(getConsultancyKey)
);

// Keep saved records that are not already in the list.

addedConsultancies = savedRecords.filter((record) => {
    const key = getConsultancyKey(record);

    if (knownKeys.has(key)) {
        return false;
    }

    knownKeys.add(key);
    return true;
});

// Combine original data and records added through the form.

const allConsultancies = [
    ...consultancies,
    ...addedConsultancies
];

console.log("Consultancy records:", allConsultancies);
console.log(
    "Total number of consultancies:",
    allConsultancies.length
);

setupConsultancyFilters(allConsultancies);
    }
    catch (error) {
        console.error('Error loading consultancies:', error);

        const container = document.querySelector(
            "#consultancy-container"
        );

        container.textContent =
            "Sorry, consultancy data could not be loaded. Please try again.";
        
        document.querySelector("#summary-count").textContent = 0;

        document.querySelector("#summary-average").textContent = "Not available";
    }   
};

// One listener handles favourite buttons on every card.

const cardContainer = document.querySelector("#consultancy-container");

cardContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".favourite-button");

    if (!button || !cardContainer.contains(button)) {
        return;
    }

    const key = button.dataset.key;
    const nextFavourites = new Set(favourites);

    if (nextFavourites.has(key)) {
        nextFavourites.delete(key);
    } else {
        nextFavourites.add(key);
    }

    try {
        localStorage.setItem(
            FAVOURITES_KEY,
            JSON.stringify([...nextFavourites])
        );

        favourites = nextFavourites;

        const isSaved = favourites.has(key);

        updateFavouriteButton(button, isSaved);

        favouritesStatus.textContent = isSaved
            ? `${button.dataset.name} saved to favourites.`
            : `${button.dataset.name} removed from favourites.`;
    }   catch (error) {
        console.error("Could not save favourites:", error);

        favouritesStatus.textContent =
            "Favourites could not be saved in this browser. Please try again.";
    }
});

//Run function

loadConsultancies();
