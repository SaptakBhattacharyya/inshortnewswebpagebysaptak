document.addEventListener('DOMContentLoaded', () => {
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sidebarMenu = document.getElementById('sidebar-menu');
    const closeSidebarBtn = document.getElementById('close-sidebar'); 

    let sidebarOverlay = document.getElementById('sidebar-overlay');
    if (!sidebarOverlay) {
        sidebarOverlay = document.createElement('div');
        sidebarOverlay.id = 'sidebar-overlay';
        sidebarOverlay.className = 'sidebar-overlay';
        document.body.appendChild(sidebarOverlay);
    }
    const toggleMenu = (isActive) => {
        if (isActive) {
            sidebarMenu.classList.add('active');
            sidebarOverlay.classList.add('active');
        } else {
            sidebarMenu.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        }
    };
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => toggleMenu(true));
    }
    
    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', () => toggleMenu(false));
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', () => toggleMenu(false));
    }
    const newsContainer = document.getElementById('news-container');
    const apiKey = 'd34b7ecfa46744e4bbe0e7ea878d5ee5';
    const apiUrl = `http://api.mediastack.com/v1/news?access_key=${apiKey}&languages=en&limit=10`;

    async function fetchNews() {
        try {
            const response = await fetch(apiUrl);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            displayNews(data.data);

        } catch (error) {
            console.error('Error fetching news:', error);
            if (newsContainer) {
                newsContainer.innerHTML = '<p class="error-msg">Sorry, something went wrong while fetching the news. Please try again later.</p>';
            }
        } finally {
            console.log('News fetch attempt finished.');
        }
    }

    function displayNews(articles) {
        if (!newsContainer) return; 

        if (!articles || articles.length === 0) {
            newsContainer.innerHTML = '<p>No news articles found.</p>';
            return;
        }
        newsContainer.innerHTML = '';

        articles.forEach(article => {
            const newsCard = document.createElement('div');
            newsCard.className = 'news-card';
            const imageUrl = article.image ? article.image : 'https://via.placeholder.com/300x200?text=No+Image';
            
            const author = article.author || 'Unknown Author';
            const publishedAt = new Date(article.published_at).toLocaleString();
            newsCard.innerHTML = `
                <img src="${imageUrl}" alt="${article.title}" class="news-image" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Error'">
                <div class="news-content-wrapper">
                    <h2 class="news-title">${article.title}</h2>
                    <p class="news-desc">${article.description || 'No description available.'}</p>
                    <div class="news-footer">
                        <span class="news-author">By ${author}</span>
                        <span class="news-date">${publishedAt}</span>
                    </div>
                </div>
            `;

            newsContainer.appendChild(newsCard);
        });
    }
    fetchNews();
});