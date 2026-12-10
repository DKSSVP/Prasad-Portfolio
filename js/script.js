"use strict";

/* =========================================================
   PORTFOLIO PROJECT DATA
   ========================================================= */

const projects = [
    {
        day: 1,
        title: "Mock API Interfacing",
        category: "APIs & Backend",
        description: "Explored API integration and connected application components through mock API services.",
        technologies: ["Python", "REST API", "JSON"],
        repo: "Day1_mock_api_interfacing"
    },
    {
        day: 2,
        title: "Prompt Engineering",
        category: "AI & GenAI",
        description: "Practiced prompt engineering techniques to improve the quality and consistency of AI responses.",
        technologies: ["Python", "Prompt Engineering", "GenAI"],
        repo: "Day2_Prompt_Engineering"
    },
    {
        day: 3,
        title: "XML Framework",
        category: "APIs & Backend",
        description: "Worked with XML structures and framework-based data handling.",
        technologies: ["Python", "XML"],
        repo: "Day3_xml_framework"
    },
    {
        day: 4,
        title: "JSON Schema Alignment",
        category: "APIs & Backend",
        description: "Worked on JSON schema structures and data alignment for consistent application inputs and outputs.",
        technologies: ["Python", "JSON", "JSON Schema"],
        repo: "Day4-json_schema_alignment"
    },
    {
        day: 5,
        title: "JSON Repair Engine",
        category: "AI & GenAI",
        description: "Developed a JSON repair workflow to handle and correct malformed JSON structures.",
        technologies: ["Python", "JSON", "Validation"],
        repo: "Day5-json_repair_engine"
    },
    {
        day: 6,
        title: "SheetDB API Integration",
        category: "APIs & Backend",
        description: "Integrated SheetDB API to connect application workflows with spreadsheet-based data.",
        technologies: ["Python", "REST API", "SheetDB"],
        repo: "Day6-sheetdb-api-integration"
    },
    {
        day: 7,
        title: "End-to-End Pipeline",
        category: "Automation & Monitoring",
        description: "Worked on an end-to-end processing pipeline connecting multiple application stages.",
        technologies: ["Python", "API", "Pipeline"],
        repo: "Day7-end-to-end-pipeline"
    },
    {
        day: 8,
        title: "Batch Processing Validation",
        category: "Automation & Monitoring",
        description: "Implemented batch-processing workflows with validation and error-handling practices.",
        technologies: ["Python", "Batch Processing", "Validation"],
        repo: "Day8-batch-processing-validation"
    },
    {
        day: 9,
        title: "Telemetry Logger",
        category: "Automation & Monitoring",
        description: "Worked on logging application telemetry information for monitoring and analysis.",
        technologies: ["Python", "Logging", "Telemetry"],
        repo: "Day9-telemetry-logger"
    },
    {
        day: 10,
        title: "Validation & Audit Logging",
        category: "Data & Security",
        description: "Focused on validation workflows and audit logging to improve traceability.",
        technologies: ["Python", "Validation", "Audit Logging"],
        repo: "Day10-validation-audit-logging"
    },
    {
        day: 11,
        title: "ActivityWatch API Discovery",
        category: "Automation & Monitoring",
        description: "Explored ActivityWatch APIs and investigated how application activity data can be accessed.",
        technologies: ["Python", "ActivityWatch", "REST API"],
        repo: "Day11-ActivityWatch-API-Discovery"
    },
    {
        day: 12,
        title: "Developer Focus Timeline Extraction",
        category: "Automation & Monitoring",
        description: "Extracted developer activity information and organized it into a focus timeline.",
        technologies: ["Python", "ActivityWatch", "Data Processing"],
        repo: "Day12-Developer-Focus-Timeline-Extraction"
    },
    {
        day: 13,
        title: "Hourly Focus Metrics Sync",
        category: "Automation & Monitoring",
        description: "Worked on synchronizing hourly developer focus metrics with Firebase.",
        technologies: ["Python", "Firebase", "ActivityWatch"],
        repo: "Day13-Hourly-Focus-Metrics-Sync-to-Firebase"
    },
    {
        day: 14,
        title: "Security Hardening & Credential Audit",
        category: "Data & Security",
        description: "Focused on security hardening practices and credential auditing.",
        technologies: ["Python", "Security", "Credential Audit"],
        repo: "Day14-Security-Hardening-and-Credential-Audit"
    },
    {
        day: 16,
        title: "Audio Preprocessing",
        category: "Speech & Vision",
        description: "Prepared audio inputs for speech-processing workflows.",
        technologies: ["Python", "Audio Processing"],
        repo: "Day16-Audio-Preprocessing"
    },
    {
        day: 17,
        title: "Whisper Transcription",
        category: "Speech & Vision",
        description: "Explored speech-to-text transcription using Whisper.",
        technologies: ["Python", "Whisper", "Speech Recognition"],
        repo: "Day17-Whisper-Transcription"
    },
    {
        day: 18,
        title: "Whisper Anomaly Detection",
        category: "Speech & Vision",
        description: "Worked on identifying unusual patterns in speech-processing outputs.",
        technologies: ["Python", "Whisper", "Anomaly Detection"],
        repo: "Day18-Whisper-Anomaly-Detection"
    },
    {
        day: 19,
        title: "Azure Speech SDK",
        category: "Speech & Vision",
        description: "Explored Azure Speech SDK capabilities for speech-related application development.",
        technologies: ["Python", "Azure Speech SDK", "Speech Recognition"],
        repo: "Day19-Azure-Speech-SDK"
    },
    {
        day: 20,
        title: "Pronunciation Assessment",
        category: "Speech & Vision",
        description: "Built a pronunciation assessment workflow using Groq Whisper for speech evaluation.",
        technologies: ["Python", "Groq Whisper", "Speech Assessment"],
        repo: "Day20_Azure_Pronunciation_Assessment"
    },
    {
        day: 21,
        title: "Unscripted Speaking Evaluation",
        category: "Speech & Vision",
        description: "Evaluated unscripted speaking through speech transcription and performance metrics.",
        technologies: ["Python", "Groq", "Whisper"],
        repo: "Day21_Unscripted_Speaking_Evaluation"
    },
    {
        day: 22,
        title: "OpenCV Vision Processing",
        category: "Speech & Vision",
        description: "Explored computer vision processing using OpenCV.",
        technologies: ["Python", "OpenCV", "Computer Vision"],
        repo: "Day22_OpenCV_Vision_Processing"
    },
    {
        day: 23,
        title: "Facial Landmark & Iris Tracking",
        category: "Speech & Vision",
        description: "Worked on facial landmark detection and iris tracking using computer vision.",
        technologies: ["Python", "MediaPipe", "OpenCV"],
        repo: "Day23_Facial_Landmark_Iris_Tracking"
    },
    {
        day: 24,
        title: "Computer Vision Gaze Analysis",
        category: "Speech & Vision",
        description: "Worked on gaze-related computer vision processing and analysis.",
        technologies: ["Python", "Computer Vision", "OpenCV"],
        repo: "Day24_Computer_Vision_Gaze_Math"
    },
    {
        day: 25,
        title: "Multi-Threaded Execution Loops",
        category: "Automation & Monitoring",
        description: "Explored concurrent execution and multi-threaded application workflows.",
        technologies: ["Python", "Multithreading", "Concurrency"],
        repo: "Day25_Multi_Threaded_Execution_Loops"
    },
    {
        day: 26,
        title: "Centralized Proctor Alert Engine",
        category: "Automation & Monitoring",
        description: "Worked on a centralized alert-processing approach for proctoring events.",
        technologies: ["Python", "Alert Engine", "Automation"],
        repo: "Day26_Centralized_Proctor_Alert_Engine"
    },
    {
        day: 27,
        title: "Firebase Telemetry Sync",
        category: "Automation & Monitoring",
        description: "Worked on synchronizing telemetry information with Firebase.",
        technologies: ["Python", "Firebase", "Telemetry"],
        repo: "Day27_Firebase_Telemetry_Sync"
    },
    {
        day: 28,
        title: "Frontend Telemetry Display",
        category: "APIs & Backend",
        description: "Developed a frontend interface to display telemetry information.",
        technologies: ["HTML", "CSS", "JavaScript"],
        repo: "Day28_Frontend_Telemetry_Display"
    },
    {
        day: 29,
        title: "System Optimizations",
        category: "Automation & Monitoring",
        description: "Focused on improving application performance and system efficiency.",
        technologies: ["Python", "Optimization", "Performance"],
        repo: "Day29_System_Optimizations"
    },
    {
        day: 31,
        title: "LLM Tool Calling Concepts",
        category: "AI & GenAI",
        description: "Exploring how Large Language Models interact with external tools and execute tool-calling workflows.",
        technologies: ["Python", "LLMs", "Tool Calling", "GenAI"],
        repo: null
    },
    {
        day: 32,
        title: "Tool Execution Routing",
        category: "AI & GenAI",
        description: "Worked on tool execution routing concepts for connecting AI workflows with external functions.",
        technologies: ["Python", "OpenRouter", "Tool Routing"],
        repo: "Day32_Tool_Execution_Routing"
    },
    {
        day: 33,
        title: "AssetPilot AI",
        category: "AI & GenAI",
        description: "Worked on an AI-based asset management project.",
        technologies: ["Python", "AI", "Automation"],
        repo: "Day33_AssetPilot_AI"
    },
    {
        day: 34,
        title: "Context.dev Web Scraping",
        category: "Automation & Monitoring",
        description: "Explored web scraping and data extraction workflows using Context.dev.",
        technologies: ["Python", "Context.dev", "Web Scraping"],
        repo: "Day34_Apify_Web_Scraping_Interfacing"
    },
    {
        day: 35,
        title: "Autonomous AI Job Matching Agent",
        category: "AI & GenAI",
        description: "Developed a resume-based job matching concept using AI-driven job discovery and matching workflows.",
        technologies: ["Python", "FastAPI", "OpenRouter"],
        repo: "Day35_Autonomous_AI_Job_Matching_Agent"
    },
    {
        day: 36,
        title: "Resume-Based Job Matching Agent",
        category: "AI & GenAI",
        description: "Worked on matching job opportunities with candidate resumes using AI-based evaluation.",
        technologies: ["Python", "FastAPI", "AI"],
        repo: "Day36_Resume_Based_Job_Matching_Agent"
    },
    {
        day: 37,
        title: "Fail-Safe Safeguards",
        category: "Data & Security",
        description: "Focused on safeguards and fail-safe handling for reliable application workflows.",
        technologies: ["Python", "Security", "Error Handling"],
        repo: "Day37_Fail_Safe_Safeguards"
    },
    {
        day: 38,
        title: "Ticketing REST APIs",
        category: "APIs & Backend",
        description: "Worked on REST API concepts and ticketing system workflows.",
        technologies: ["Python", "FastAPI", "REST API"],
        repo: "Day38_Ticketing_REST_APIs"
    },
    {
        day: 39,
        title: "AI Help Desk Agent",
        category: "AI & GenAI",
        description: "Worked on an AI-based help desk agent concept for assisting with support workflows.",
        technologies: ["Python", "GenAI", "AI Agent"],
        repo: "Day39_AI_Help_Desk_Agent"
    },
    {
        day: 40,
        title: "PII Data Cleansing",
        category: "Data & Security",
        description: "Worked on identifying and cleansing personally identifiable information from text data.",
        technologies: ["Python", "Regex", "PII Detection", "Data Privacy"],
        repo: "Day42_PII_Data_Cleansing"
    }
];


/* =========================================================
   CONFIGURATION
   ========================================================= */

const GITHUB_PROFILE = "https://github.com/DKSSVP";
const INITIAL_PROJECT_COUNT = 6;

let activeCategory = "All";
let showAllProjects = false;


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const projectsGrid = document.getElementById("projectsGrid");
const viewAllButton = document.getElementById("viewAllProjects");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.querySelector(".header");


/* =========================================================
   PROJECT CARD GENERATION
   ========================================================= */

function createProjectCard(project, index) {
    const repositoryUrl = project.repo
        ? `${GITHUB_PROFILE}/${project.repo}`
        : null;

    const technologyTags = project.technologies
        .map(technology => `<span class="tech-tag">${technology}</span>`)
        .join("");

    const repositoryLink = repositoryUrl
        ? `<a href="${repositoryUrl}" target="_blank"
              rel="noopener noreferrer" class="project-link">
              View Repository <span>↗</span>
           </a>`
        : `<span class="project-link project-link-disabled">
              Concept / In Progress
           </span>`;

    return `
        <article class="project-card glass-card reveal"
                 style="--project-index: ${index}">

            <div class="project-card-top">
                <span class="project-day">
                    DAY ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="project-category">
                    ${project.category}
                </span>
            </div>

            <div class="project-card-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>

            <div class="project-technologies">
                ${technologyTags}
            </div>

            <div class="project-card-footer">
                ${repositoryLink}
            </div>

        </article>
    `;
}


/* =========================================================
   PROJECT FILTERS
   ========================================================= */

function createCategoryFilters() {
    const toolbar = document.querySelector(".project-toolbar");

    if (!toolbar) return;

    const oldFilters = document.querySelector(".project-filters");

    if (oldFilters) oldFilters.remove();

    const categories = [
        "All",
        ...new Set(projects.map(project => project.category))
    ];

    const filterContainer = document.createElement("div");
    filterContainer.className = "project-filters";

    filterContainer.innerHTML = categories.map(category => `
        <button type="button"
                class="filter-button ${category === activeCategory ? "active" : ""}"
                data-category="${category}">
            ${category}
        </button>
    `).join("");

    toolbar.insertAdjacentElement("afterend", filterContainer);

    filterContainer.querySelectorAll(".filter-button").forEach(button => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;
            showAllProjects = false;

            filterContainer.querySelectorAll(".filter-button").forEach(item => {
                item.classList.toggle(
                    "active",
                    item.dataset.category === activeCategory
                );
            });

            renderProjects();
        });
    });
}


/* =========================================================
   PROJECT COUNT
   ========================================================= */

function updateProjectCount(count) {
    const countElement = document.querySelector(".project-count");

    if (!countElement) return;

    countElement.innerHTML = `
        <span>${count}</span>
        ${count === 1 ? "Project" : "Projects"} in my GitHub journey
    `;
}


/* =========================================================
   RENDER PROJECTS
   ========================================================= */

function renderProjects() {
    if (!projectsGrid) {
        console.warn("Projects grid element not found.");
        return;
    }

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(project => project.category === activeCategory);

    const visibleProjects = showAllProjects
        ? filteredProjects
        : filteredProjects.slice(0, INITIAL_PROJECT_COUNT);

    projectsGrid.innerHTML = visibleProjects
        .map(project => createProjectCard(
            project,
            projects.indexOf(project)
        ))
        .join("");

    if (viewAllButton) {
        const showButton = filteredProjects.length > INITIAL_PROJECT_COUNT;

        viewAllButton.style.display = showButton ? "inline-flex" : "none";

        viewAllButton.innerHTML = showAllProjects
            ? 'Show Less <span>↑</span>'
            : 'View All Projects <span>↓</span>';
    }

    updateProjectCount(filteredProjects.length);
    observeRevealElements();
}


/* =========================================================
   VIEW ALL / SHOW LESS
   ========================================================= */

if (viewAllButton) {
    viewAllButton.addEventListener("click", () => {
        showAllProjects = !showAllProjects;

        renderProjects();

        if (!showAllProjects) {
            document.getElementById("projects")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(navLinks.classList.contains("active"))
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* =========================================================
   HEADER SCROLL EFFECT
   ========================================================= */

function handleHeaderScroll() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
});

handleHeaderScroll();


/* =========================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================= */

let revealObserver = null;

function observeRevealElements() {
    const elements = document.querySelectorAll(".reveal:not(.revealed)");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element => element.classList.add("revealed"));
        return;
    }

    if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });
    }

    elements.forEach(element => revealObserver.observe(element));
}


/* =========================================================
   ACTIVE NAVIGATION HIGHLIGHT
   ========================================================= */

function initializeActiveNavigation() {
    const navigationItems = document.querySelectorAll(
        ".nav-links .nav-link"
    );

    const sections = document.querySelectorAll("main section[id]");

    if (!navigationItems.length || !sections.length) return;

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            navigationItems.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );
            });
        });
    }, {
        threshold: 0.25
    });

    sections.forEach(section => sectionObserver.observe(section));
}


/* =========================================================
   FOOTER YEAR
   ========================================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   INITIALIZE PORTFOLIO
   ========================================================= */

function initializePortfolio() {
    createCategoryFilters();
    renderProjects();
    observeRevealElements();
    initializeActiveNavigation();

    console.log("Portfolio initialized successfully.");
    console.log("Total projects:", projects.length);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializePortfolio);
} else {
    initializePortfolio();
}