const inquiryForm = document.querySelector("#inquiry-form");
const currentYear = document.querySelector("#current-year");

if (!(inquiryForm instanceof HTMLFormElement)) {
    throw new Error("The project inquiry form is missing.");
}

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!inquiryForm.reportValidity()) {
        return;
    }

    const formData = new FormData(inquiryForm);
    const message = [
        "Hello, I'd like to discuss a glass and construction project.",
        `Name: ${formData.get("name")}`,
        `Email: ${formData.get("email") || "Not provided"}`,
        `Project type: ${formData.get("project")}`,
        "",
        "Project details:",
        formData.get("details") || "Not provided"
    ].join("\n");
    const whatsappLink = `https://wa.me/237677773152?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
});