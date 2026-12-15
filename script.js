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

    container.append(card);
});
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

        console.log('Consultancies records:', consultancies);
        console.log("Total number of consultancies:", consultancies.length);
        
        displayConsultancies(consultancies);
    }
    catch (error) {
        console.error('Error loading consultancies:', error);
    }   
};

//Run function

loadConsultancies();
