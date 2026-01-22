function updateResume() {
    document.getElementById("r-name").innerText =
        document.getElementById("name").value || "Your Name";

    document.getElementById("r-contact").innerText =
        document.getElementById("email").value + " | " +
        document.getElementById("phone").value;

    document.getElementById("r-summary").innerText =
        document.getElementById("summary").value;

    document.getElementById("r-skills").innerText =
        document.getElementById("skills").value;

    document.getElementById("r-experience").innerText =
        document.getElementById("experience").value;
}

function printResume() {
    window.print();
}
