function createSnowflakes() {
    const snowflakesContainer = document.getElementById('snowflakes');
    const snowflakeSymbols = ['❄', '❅', '❆'];
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowflake.style.opacity = Math.random();
        snowflakesContainer.appendChild(snowflake);
    }
}

createSnowflakes();

let words = [];

function loadWords() {
    const saved = localStorage.getItem('vocabularyWords');
    if (saved) {
        words = JSON.parse(saved);
    }
}

function saveWords() {
    localStorage.setItem('vocabularyWords', JSON.stringify(words));
}

function updateStats() {
    const today = new Date().toDateString();
    const todayWords = words.filter(w => new Date(w.date).toDateString() === today);
    
    document.getElementById('totalWords').textContent = words.length;
    document.getElementById('todayWords').textContent = todayWords.length;
}

function renderWords(wordsToRender = words) {
    const grid = document.getElementById('wordsGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (wordsToRender.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    
    const icons = ['fa-star', 'fa-crown', 'fa-gem', 'fa-fire', 'fa-heart', 'fa-bolt', 'fa-rocket', 'fa-trophy'];
    
    grid.innerHTML = wordsToRender.map((word, index) => {
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        const wordDate = new Date(word.date);
        const formattedDate = wordDate.toLocaleDateString('uz-UZ');
        
        return `
            <div class="word-card" data-aos="fade-up" data-aos-delay="${index * 50}">
                <div class="word-header">
                    <div class="word-icon">
                        <i class="fas ${randomIcon}"></i>
                    </div>
                </div>
                <div class="word-english">${word.english}</div>
                <div class="word-uzbek"><i class="fas fa-arrow-right"></i> ${word.uzbek}</div>
                <div class="word-meta">
                    <span class="meta-badge">
                        <i class="fas fa-calendar"></i>
                        ${formattedDate}
                    </span>
                    <span class="meta-badge">
                        <i class="fas fa-hashtag"></i>
                        ${words.length - index}
                    </span>
                </div>
                <div class="card-actions">
                    <button class="icon-btn delete-btn" onclick="deleteWord(${index})">
                        <i class="fas fa-trash-alt"></i> O'chirish
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    AOS.refresh();
}

function openModal() {
    document.getElementById('modal').classList.add('active');
    document.getElementById('englishWord').value = '';
    document.getElementById('uzbekWord').value = '';
    document.getElementById('englishWord').focus();
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

function addWord() {
    const english = document.getElementById('englishWord').value.trim();
    const uzbek = document.getElementById('uzbekWord').value.trim();

    if (english && uzbek) {
        words.unshift({ 
            english, 
            uzbek,
            date: new Date().toISOString()
        });
        saveWords();
        renderWords();
        updateStats();
        closeModal();
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
}

function deleteWord(index) {
    if (confirm('Rostdan ham bu so\'zni o\'chirmoqchimisiz?')) {
        words.splice(index, 1);
        saveWords();
        renderWords();
        updateStats();
        
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        if (searchTerm) {
            searchWords();
        }
    }
}

function searchWords() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = words.filter(word => 
        word.english.toLowerCase().includes(searchTerm) || 
        word.uzbek.toLowerCase().includes(searchTerm)
    );
    renderWords(filtered);
}

document.getElementById('searchInput').addEventListener('input', searchWords);

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') {
        closeModal();
    }
});

document.getElementById('englishWord').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('uzbekWord').focus();
    }
});

document.getElementById('uzbekWord').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addWord();
    }
});

loadWords();
renderWords();
updateStats();