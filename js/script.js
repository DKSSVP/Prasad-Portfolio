
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const header = document.querySelector(".header");
    const currentYear = document.getElementById("currentYear");

    /* =====================================
       AUTOMATIC COPYRIGHT YEAR
    ===================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }

    /* =====================================
       HEADER SCROLL EFFECT
    ===================================== */

    const updateHeader = () => {

        if (header) {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 35
            );

        }

    };

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();

    /* =====================================
       SCROLL REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    }

    /* =====================================
       ACTIVE NAVIGATION ON SCROLL
    ===================================== */

    const sections = document.querySelectorAll("main section[id]");

    const navigationItems = document.querySelectorAll(
        ".nav-links .nav-link"
    );

    if (
        "IntersectionObserver" in window &&
        sections.length &&
        navigationItems.length
    ) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    navigationItems.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle(
                            "active",
                            isActive
                        );

                    });

                });

            },
            {
                rootMargin: "-30% 0px -55% 0px"
            }
        );

        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }

    /* =====================================
       PROFILE CARD POINTER INTERACTION
       Desktop only
    ===================================== */

    const profileCard = document.querySelector(".profile-card");

    if (
        profileCard &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        profileCard.addEventListener("mouseenter", () => {

            profileCard.classList.add("is-hovered");

        });

        profileCard.addEventListener("mouseleave", () => {

            profileCard.classList.remove("is-hovered");

        });

    }

    /* =====================================
       INITIALIZATION
    ===================================== */

    console.log(
        "Prasad's professional portfolio initialized successfully."
    );

});
