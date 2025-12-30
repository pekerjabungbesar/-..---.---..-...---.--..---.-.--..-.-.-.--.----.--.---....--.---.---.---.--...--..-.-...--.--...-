// Select all the pupils
const pupils = document.querySelectorAll(".eye .pupil");

// Add an event listener for mouse movement on the whole window
window.addEventListener("mousemove", (e) => {
    // Loop through each pupil
    pupils.forEach((pupil) => {
        // Get the position of the eye relative to the viewport
        const rect = pupil.parentElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate the distance from the center of the eye to the cursor
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        // Calculate the angle using Math.atan2() (in radians)
        const angle = Math.atan2(mouseY, mouseX);

        // Limit the pupil's movement within the eye
        const maxMoveDistance = (rect.width / 2) - (pupil.offsetWidth / 2);
        // Use a scaling factor to control how far the pupil moves
        const distance = Math.min(Math.hypot(mouseX, mouseY), maxMoveDistance);

        // Calculate the final X and Y positions using sine and cosine
        const finalX = Math.cos(angle) * distance;
        const finalY = Math.sin(angle) * distance;

        // Apply the new position using transform (translate3d is often smoother)
        pupil.style.transform = `translate3d(${finalX}px, ${finalY}px, 0)`;
    });
});
