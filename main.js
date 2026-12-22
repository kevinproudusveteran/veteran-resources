document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");

    if (toggle && menu) {
        const setOpen = function (open) {
            menu.classList.toggle("active", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        };

        toggle.addEventListener("click", function () {
            setOpen(!menu.classList.contains("active"));
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && menu.classList.contains("active")) {
                setOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener("click", function (event) {
            if (
                menu.classList.contains("active") &&
                !menu.contains(event.target) &&
                !toggle.contains(event.target)
            ) {
                setOpen(false);
            }
        });
    }

    // Keep footer copyright year current
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
});
