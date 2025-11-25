const leftContainer = document.getElementById("left-container");
const leftmainContainer = document.getElementById("left-main-container");
const headerLinksContainer = document.querySelector(".header-links-container");
const headerLinks = Array.from(headerLinksContainer.querySelectorAll("a"));
const chevron_right_btn= document.getElementById("chevron-right-btn");
const chevron_left_btn= document.getElementById("chevron-left-btn");
const main_container= document.getElementById("main-container");
const long_video_links_container = document.querySelector(".long-video-links-container");
const box = document.querySelectorAll(".box");
const body = document.querySelector(".body");

const Menu_icon = document.getElementById("menu-icon").addEventListener("click",()=>{
    leftmainContainer.classList.toggle("show");
    const header_links_container = document.querySelector(".header-links-container");
    header_links_container.classList.toggle("padding-left");
    chevron_left_btn.classList.toggle("chevron-left-btn-padding");
    long_video_links_container.classList.toggle("long-video-links-container-padding")
    box.forEach((box)=>{
        box.classList.toggle("box-padding-left");
    });
   
});


let visibleStartIndex = 0; // Index of the first visible link
const visibleCount = 14; // Number of links to show at a time

// Function to update the visibility of links
function updateVisibleLinks() {
    headerLinks.forEach((link, index) => {
        if (index >= visibleStartIndex && index < visibleStartIndex + visibleCount) {
            link.style.display = "inline-block"; // Show the link
        } else {
            link.style.display = "none"; // Hide the link
        }
    });
}

// Event listener for the right chevron button
chevron_right_btn.addEventListener("click", () => {
    if (visibleStartIndex + visibleCount < headerLinks.length) {
        visibleStartIndex += 3; // Move forward by 2 links
        updateVisibleLinks();
    }
});

// Event listener for the left chevron button
chevron_left_btn.addEventListener("click", () => {
    if (visibleStartIndex > 0) {
        visibleStartIndex -= 3; // Move backward by 2 links
        updateVisibleLinks();
    }
});

// Initialize the visible links
updateVisibleLinks();


// video content-html--starting 

