const menuToggle=
document.getElementById("menu-toggle");
const navLinks=
document.getElementById("navLinks");

menuToggle.addEventListener("click", function(){
    navLinks.classList.toggle("show");
    if(navLinks.classList.contains("show")){
        menuToggle.textContent="X";
    }else{
        menuToggle.textContent="☰";
    }
});


const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formNote = document.getElementById("formNote");

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const whatsappNumber = "254758185711";

        const whatsappMessage = `Hello Jawabu Manpower Consultancy,

Name: ${name}
Email: ${email}
Phone: ${phone}
Enquiry: ${subject}
Message: ${message}`;

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        formNote.textContent = "Sending your enquiry...";

        try {
            const response = await fetch("https://formspree.io/f/xkjrajaz", {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                formNote.textContent = "Your enquiry has been emailed to Jawabu. You can also send it through WhatsApp: ";

                const whatsappLink = document.createElement("a");
                whatsappLink.href = whatsappURL;
                whatsappLink.target = "_blank";
                whatsappLink.rel = "noopener";
                whatsappLink.textContent = "Continue to WhatsApp";

                formNote.appendChild(whatsappLink);

                contactForm.reset();

            } else {
                formNote.textContent = "Sorry, your enquiry could not be sent. Please try again.";
            }

        } catch (error) {
            formNote.textContent = "Connection problem. Please check your internet and try again.";
        }
    });
}
const openForm=
document.getElementById("openApplicantForm");
const formContainerForm=
document.getElementById("applicantFormContainer");
const cancelForm=
document.getElementById("cancelApplicant");
const applicantForm=
document.getElementById("applicantForm");
const tableBody=
document.getElementById("adminApplicantTable");
const totalApplicants=
document.getElementById("totalApplicants");

let applicants=
JSON.parse(localStorage.getItem("jawabuApplicants"))||[]

openForm.addEventListener("click", function() {
    formContainerForm.style.display = "block";
});

cancelForm.addEventListener("click", function() {
    formContainer.style.display = "none";
    applicantForm.reset();
});

function displayApplicants() {
    tableBody.innerHTML = "";

    applicants.forEach(function(applicant, index) {
        const row = document.createElement("tr");

        const values = [
            index + 1,
            applicant.name,
            applicant.job,
            applicant.country,
            applicant.progress,
            "Added"
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    totalApplicants.textContent = applicants.length;
}

applicantForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const newApplicant = {
        name: document.getElementById("applicantName").value.trim(),
        job: document.getElementById("applicantJob").value.trim(),
        country: document.getElementById("applicantCountry").value.trim(),
        passport: document.getElementById("passportStatus").value,
        documents: document.getElementById("documentStatus").value,
        permit: document.getElementById("permitStatus").value,
        interview: document.getElementById("interviewStatus").value,
        visa: document.getElementById("visaStatus").value,
        medical: document.getElementById("medicalStatus").value,
        progress: document.getElementById("visaStatus").value
    };

    applicants.push(newApplicant);

    localStorage.setItem(
        "jawabuApplicants",
        JSON.stringify(applicants)
    );

    displayApplicants();

    applicantForm.reset();
    formContainer.style.display = "none";

    alert("Applicant added successfully!");
});


displayApplicants();