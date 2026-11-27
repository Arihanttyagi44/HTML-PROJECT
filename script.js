
// Mobile Navigation
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Select Service from Service Cards
function selectService(name) {
    document.getElementById("service").value = name;
    document.getElementById("feedback").scrollIntoView({
        behavior: "smooth"
    });
}

// Issue Tracking
function trackIssue() {
    let id = document.getElementById("issueId").value.trim().toUpperCase();
    let result = document.getElementById("issueResult");

    let issues = {
        "HC-1048": "Food Quality - In Progress",
        "HC-1041": "Water Supply - Resolved",
        "HC-1037": "Wi-Fi Issue - Received"
    };

    result.textContent = issues[id] || "Issue ID not found. Please try again.";
}

// Character Counter
let message = document.getElementById("message");

message.addEventListener("input", function() {
    document.getElementById("counter").textContent =
        message.value.length + " / 500";
});

// Feedback Form
document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let service = document.getElementById("service").value;
    let text = document.getElementById("message").value;
    let anonymous = document.getElementById("anonymous").checked;

    let id = "HC-" + Math.floor(1000 + Math.random() * 9000);

    document.getElementById("success").textContent =
        "Thank you! Your report ID is " + id +
        (anonymous ? ". Submitted anonymously." : ". Feedback submitted successfully.");

    this.reset();
    document.getElementById("counter").textContent = "0 / 500";
});

// FAQ Toggle
function toggleFAQ(button) {
    let answer = button.nextElementSibling;

    answer.style.display =
        answer.style.display === "block" ? "none" : "block";

    button.querySelector("span").textContent =
        answer.style.display === "block" ? "−" : "+";
}
