// Get the popup element
let popup = document.getElementById("myPopup");
let closeBtn = document.getElementById("closePopup");

// Check if user has closed the popup before
if (localStorage.getItem("popupClosed") === "true") {
    popup.style.display = "none";
}

// Close the popup goners
closeBtn.onclick = function() {
    popup.style.display = "none";
    localStorage.setItem("popupClosed", "true");
}