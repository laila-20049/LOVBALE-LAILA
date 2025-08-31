// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get references to elements
    const projectsBtn = document.getElementById('projectsBtn');
    const nameElement = document.getElementById('name');
    const subtitleElement = document.getElementById('subtitle');
    
    // Add click event listener to the projects button
    projectsBtn.addEventListener('click', function() {
        // Log the click
        console.log('Projects button clicked!');
        
        // Add visual feedback
        this.style.transform = 'translateY(-1px) scale(0.98)';
        
        // Reset the button style after a short delay
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // You can add navigation logic here
        // For example: window.location.href = '#projects';
        // Or show a modal, redirect to another page, etc.
        // For now, let's show an alert as feedback
        showNotification('Projects section coming soon!');
    });
    
    // Add hover effects for interactive elements
    nameElement.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });

        nameElement.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Add subtle parallax effect on mouse move
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        const moveX = (mouseX - 0.5) * 20;
        const moveY = (mouseY - 0.5) * 20;
        
        nameElement.style.transform = `translate(${moveX * 0.5}px, ${moveY * 0.5}px)`;
        subtitleElement.style.transform = `translate(${moveX * 0.3}px, ${moveY * 0.3}px)`;
    });
    
    // Function to show notification
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            backdrop-filter: blur(10px);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: Arial, sans-serif;
            font-size: 14px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target === projectsBtn) {
            projectsBtn.click();
        }
    });
    
    // Add touch support for mobile
    projectsBtn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        this.style.transform = 'translateY(-1px) scale(0.98)';
    });
    
    projectsBtn.addEventListener('touchend', function(e) {
        e.preventDefault();
        this.style.transform = '';
        this.click();
    });
    
    console.log('Personal intro page loaded successfully!');
});