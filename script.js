
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = document.querySelectorAll(
        '.card input[type="checkbox"]'
    );
    const status = document.querySelector(".status");

    function updateProgress() {
        const completed = document.querySelectorAll(
            '.card input[type="checkbox"]:checked'
        ).length;

        const total = checkboxes.length;

        if (status) {
            status.textContent =
                `DevOps Practical Project | Lab Progress: ${completed}/${total}`;
        }
    }

    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", updateProgress);
    });

    updateProgress();
});
