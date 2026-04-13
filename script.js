function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });

    // Show the selected page
    const activePage = document.getElementById(pageId);
    activePage.classList.add('active');
    
    // Check if it's the home page to use flex layout, otherwise use block
    if(pageId === 'home') {
        activePage.style.display = 'flex';
    } else {
        activePage.style.display = 'block';
    }
}

// Expand Image logic
function expandImage(imgElement) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("expandedImg");
    modal.style.display = "flex";
    modalImg.src = imgElement.src;
}

// Close Modal logic
function closeModal() {
    const modal = document.getElementById("imageModal");
    modal.style.display = "none";
}