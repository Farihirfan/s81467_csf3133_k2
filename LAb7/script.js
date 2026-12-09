document.addEventListener("DOMContentLoaded", function () {

    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");
        if (slides.length === 0) return;

        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        // Increment index and reset if it exceeds total slides
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        // Display current slide
        slides[slideIndex - 1].style.display = "block";

        // Cycle every 3 seconds
        setTimeout(showSlides, 3000);
    }

    // Initialize slideshow
    showSlides();


    const progressBar = document.getElementById("progress-bar");
    const increaseBtn = document.getElementById("increase-progress");
    const resetBtn = document.getElementById("reset-progress");
    let progress = 0;

    increaseBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressBar.textContent = progress + "%";
        } else {
            alert("Progress is already at 100%!");
        }
    });

    resetBtn.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressBar.textContent = "0%";
    });


    const collapsibles = document.querySelectorAll(".collapsible");

    collapsibles.forEach(function (button) {
        button.addEventListener("click", function () {
            // Select the content div immediately following the clicked button
            const content = this.nextElementSibling;

            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

});