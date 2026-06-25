/**
 * Growthanalys Core Layout Interaction System
 */
document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Mobile Drawer Toggle Engine
    const menuToggleTrigger = document.getElementById('menuToggleTrigger');
    const mainNavigationMenu = document.getElementById('mainNavigationMenu');

    if (menuToggleTrigger && mainNavigationMenu) {
        menuToggleTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            mainNavigationMenu.classList.toggle('drawer-open');
            
            // Hamburger Animation Effect
            const lines = menuToggleTrigger.querySelectorAll('span');
            if(mainNavigationMenu.classList.contains('drawer-open')) {
                lines[0].style.transform = "rotate(45deg) translate(5px, 5px)";
                lines[1].style.opacity = "0";
                lines[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
            } else {
                lines[0].style.transform = "none";
                lines[1].style.opacity = "1";
                lines[2].style.transform = "none";
            }
        });

        // Close navigation frame on background layout viewport interaction
        document.addEventListener('click', (e) => {
            if (!mainNavigationMenu.contains(e.target) && !menuToggleTrigger.contains(e.target)) {
                mainNavigationMenu.classList.remove('drawer-open');
                const lines = menuToggleTrigger.querySelectorAll('span');
                lines[0].style.transform = "none";
                lines[1].style.opacity = "1";
                lines[2].style.transform = "none";
            }
        });
    }

    // Modern Client Intake Validation Framework
    const uiProjectIntakeForm = document.getElementById('uiProjectIntakeForm');
    if (uiProjectIntakeForm) {
        uiProjectIntakeForm.addEventListener('submit', (event) => {
            let runningValidityToken = true;

            const nameInput = document.getElementById('clientName');
            const emailInput = document.getElementById('clientEmail');
            const serviceSelect = document.getElementById('clientService');

            // Visual Status Validation Markers
            const setInvalidState = (element) => {
                element.style.borderColor = "#ef4444";
                element.style.boxShadow = "0 0 0 4px rgba(239, 68, 68, 0.1)";
            };
            const clearInvalidState = (element) => {
                element.style.borderColor = "";
                element.style.boxShadow = "";
            };

            if (!nameInput.value.trim()) {
                setInvalidState(nameInput);
                runningValidityToken = false;
            } else {
                clearInvalidState(nameInput);
            }

            const activeEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !activeEmailRegex.test(emailInput.value.trim())) {
                setInvalidState(emailInput);
                runningValidityToken = false;
            } else {
                clearInvalidState(emailInput);
            }

            if (!serviceSelect.value) {
                setInvalidState(serviceSelect);
                runningValidityToken = false;
            } else {
                clearInvalidState(serviceSelect);
            }

            if (!runningValidityToken) {
                event.preventDefault();
            } else {
                event.preventDefault();
                alert("Thank you! Your strategic project brief has been successfully submitted to the Growthanalys team.");
                uiProjectIntakeForm.reset();
            }
        });
    }
});