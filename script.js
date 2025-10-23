// Sample image data with different categories
const imageData = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        title: 'Mountain Landscape',
        description: 'Beautiful mountain view with clear blue sky and snow-capped peaks.',
        category: 'nature'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
        title: 'City Skyline',
        description: 'Modern city skyline at sunset with impressive architecture.',
        category: 'city'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
        title: 'Abstract Art',
        description: 'Colorful abstract painting with vibrant colors and flowing shapes.',
        category: 'abstract'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop',
        title: 'Portrait Study',
        description: 'Professional portrait with natural lighting and soft background.',
        category: 'portrait'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop',
        title: 'Forest Path',
        description: 'Serene forest path with dappled sunlight filtering through trees.',
        category: 'nature'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&h=300&fit=crop',
        title: 'Urban Architecture',
        description: 'Modern urban architecture with geometric patterns and clean lines.',
        category: 'city'
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
        title: 'Geometric Abstract',
        description: 'Bold geometric abstract composition with contrasting colors.',
        category: 'abstract'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        title: 'Professional Headshot',
        description: 'Clean professional headshot with neutral background.',
        category: 'portrait'
    },
    {
        id: 9,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        title: 'Ocean Waves',
        description: 'Powerful ocean waves crashing against rocky coastline.',
        category: 'nature'
    },
    {
        id: 10,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
        title: 'Night City',
        description: 'Vibrant city at night with illuminated buildings and street lights.',
        category: 'city'
    },
    {
        id: 11,
        src: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
        title: 'Color Splash',
        description: 'Dynamic color splash with fluid motion and vibrant hues.',
        category: 'abstract'
    },
    {
        id: 12,
        src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop',
        title: 'Artistic Portrait',
        description: 'Creative artistic portrait with unique lighting and composition.',
        category: 'portrait'
    }
];

class ImageGallery {
    constructor() {
        this.currentFilter = 'all';
        this.currentImageIndex = 0;
        this.filteredImages = [...imageData];
        this.init();
    }

    init() {
        this.renderGallery();
        this.bindEvents();
    }

    renderGallery() {
        const gallery = document.getElementById('gallery');
        gallery.innerHTML = '';

        this.filteredImages.forEach((image, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-category', image.category);
            galleryItem.setAttribute('data-index', index);

            galleryItem.innerHTML = `
                <img src="${image.src}" alt="${image.title}" loading="lazy">
                <div class="overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
                <div class="category">${image.category}</div>
                <div class="info">
                    <h3>${image.title}</h3>
                    <p>${image.description}</p>
                </div>
            `;

            // Add click event to open lightbox
            galleryItem.addEventListener('click', () => {
                this.openLightbox(index);
            });

            gallery.appendChild(galleryItem);
        });
    }

    bindEvents() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterImages(e.target.dataset.filter);
                
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Lightbox events
        const lightbox = document.getElementById('lightbox');
        const closeBtn = document.getElementById('close');
        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');

        closeBtn.addEventListener('click', () => this.closeLightbox());
        prevBtn.addEventListener('click', () => this.previousImage());
        nextBtn.addEventListener('click', () => this.nextImage());

        // Close lightbox when clicking outside
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                this.closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeLightbox();
                        break;
                    case 'ArrowLeft':
                        this.previousImage();
                        break;
                    case 'ArrowRight':
                        this.nextImage();
                        break;
                }
            }
        });

        // Touch/swipe support for mobile
        let startX = 0;
        let startY = 0;

        lightbox.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        lightbox.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;

            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;

            // Only trigger if horizontal swipe is more significant than vertical
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    this.nextImage();
                } else {
                    this.previousImage();
                }
            }

            startX = 0;
            startY = 0;
        });
    }

    filterImages(category) {
        this.currentFilter = category;
        
        if (category === 'all') {
            this.filteredImages = [...imageData];
        } else {
            this.filteredImages = imageData.filter(image => image.category === category);
        }

        // Add loading animation
        const gallery = document.getElementById('gallery');
        gallery.innerHTML = '<div class="loading">Loading images...</div>';

        // Simulate loading delay for smooth transition
        setTimeout(() => {
            this.renderGallery();
        }, 300);
    }

    openLightbox(index) {
        this.currentImageIndex = index;
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');

        const currentImage = this.filteredImages[index];
        
        lightboxImg.src = currentImage.src;
        lightboxImg.alt = currentImage.title;
        lightboxTitle.textContent = currentImage.title;
        lightboxDescription.textContent = currentImage.description;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }

    nextImage() {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.filteredImages.length;
        this.updateLightboxImage();
    }

    previousImage() {
        this.currentImageIndex = this.currentImageIndex === 0 
            ? this.filteredImages.length - 1 
            : this.currentImageIndex - 1;
        this.updateLightboxImage();
    }

    updateLightboxImage() {
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');

        const currentImage = this.filteredImages[this.currentImageIndex];
        
        // Add fade effect
        lightboxImg.style.opacity = '0';
        
        setTimeout(() => {
            lightboxImg.src = currentImage.src;
            lightboxImg.alt = currentImage.title;
            lightboxTitle.textContent = currentImage.title;
            lightboxDescription.textContent = currentImage.description;
            lightboxImg.style.opacity = '1';
        }, 150);
    }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
});

// Add smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';

// Add intersection observer for lazy loading
const observerOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1
};

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
}, observerOptions);

// Add loading states and error handling
document.addEventListener('DOMContentLoaded', () => {
    // Add error handling for failed image loads
    document.addEventListener('error', (e) => {
        if (e.target.tagName === 'IMG') {
            // Create a data URL for a simple placeholder instead of external service
            const canvas = document.createElement('canvas');
            canvas.width = 400;
            canvas.height = 300;
            const ctx = canvas.getContext('2d');
            
            // Draw a simple placeholder
            ctx.fillStyle = '#f0f0f0';
            ctx.fillRect(0, 0, 400, 300);
            ctx.fillStyle = '#999';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Image Not Available', 200, 150);
            
            e.target.src = canvas.toDataURL();
            e.target.alt = 'Image not available';
        }
    }, true);
});
