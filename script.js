function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        // Clear manual display styles so CSS Media Queries can take over
        page.style.display = 'none';
    });

    // Show the selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        
        // Apply display logic based on page ID
        if (pageId === 'home') {
            activePage.style.display = 'flex';
        } else {
            activePage.style.display = 'block';
        }
    }

    // Crucial for mobile: Scrolls to top so user isn't stuck at the bottom 
    // of the screen when a new page loads
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Expand Image logic
function expandImage(imgElement) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("expandedImg");
    if (modal && modalImg) {
        modal.style.display = "flex";
        modalImg.src = imgElement.src;
    }
}

// Close Modal logic
function closeModal() {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.style.display = "none";
    }
}