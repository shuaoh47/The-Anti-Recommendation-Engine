document.addEventListener('DOMContentLoaded', () => {
    const diagnoseBtn = document.getElementById('diagnose-btn');
    const inputSection = document.getElementById('input-section');
    const resultsSection = document.getElementById('results-section');
    const resultsContainer = document.getElementById('results-container');
    const avoidInput = document.getElementById('avoid-input');
    const reasonInput = document.getElementById('reason-input');

    // The curated database of Anti-Recommendations (The Hall of Fame of Exceptions)
    const database = [
        {
            keywords: ['math', 'mathematics', 'numbers', 'algebra', 'calculus'],
            data: {
                title: "Moneyball (Film/Book)",
                category: "Math / Statistics",
                bypass: "It applies statistical abstraction directly to human survival, career longevity, and the tangible physicality of winning. The numbers are not pointless; they are the only weapon the underdog has.",
                surprise: "You will find yourself rooting for a spreadsheet column to resolve correctly."
            }
        },
        {
            keywords: ['long book', 'long books', 'big books', 'length', 'pages'],
            data: {
                title: "The Count of Monte Cristo (unabridged)",
                category: "Long Books (1000+ pages)",
                bypass: "Despite the page count, the narrative velocity is extremely high, functioning as a complex, rapid-fire revenge thriller rather than a meandering exposition. Every chapter changes the status quo.",
                surprise: "You will likely feel the book is not long enough."
            }
        },
        {
            keywords: ['serious', 'drama', 'depressing', 'heavy', 'sad', 'serious movie'],
            data: {
                title: "Parasite",
                category: "Serious Movies / Social Commentary",
                bypass: "It structures its serious social commentary as a tense heist film and dark comedy, relying on pacing and shock rather than emotional weight. It does not ask you to weep; it asks you to hold your breath.",
                surprise: "You are entertained by the tragedy before you realize it is one."
            }
        },
        {
            keywords: ['history', 'historical', 'past'],
            data: {
                title: "The Death of Stalin",
                category: "Historical Drama",
                bypass: "It strips away the dry reverence of history and presents it as a chaotic, terrifying farce of incompetent bureaucracy. It is not a museum piece; it is a panic attack.",
                surprise: "You will realize history was just as stupid and accidental as the present."
            }
        },
        {
            keywords: ['fantasy', 'magic', 'dragons', 'wizards'],
            data: {
                title: "Disco Elysium",
                category: "Role Playing Game / Fantasy elements",
                bypass: "It removes the external tropes of elves and swords and internalizes the fantasy into the psyche of a broken detective. The 'magic' is just your own fragmented brain talking to you.",
                surprise: "You will care more about a tie's opinion than a kingdom's fate."
            }
        }
    ];

    // Fallback item if no keywords match
    const fallbackItem = {
        title: "Tetris",
        category: "Abstract Puzzles",
        bypass: "It removes all narrative demand and complex rules, offering a state of pure, reactive flow that bypasses the need for 'meaning' or 'story'.",
        surprise: "You will find peace in the anxiety of falling blocks."
    };

    diagnoseBtn.addEventListener('click', () => {
        const avoids = avoidInput.value.toLowerCase();
        
        let recommendations = [];

        // Simple keyword matching logic to find relevant entries
        database.forEach(entry => {
            const match = entry.keywords.some(keyword => avoids.includes(keyword));
            if (match) {
                recommendations.push(entry.data);
            }
        });

        // Use fallback if nothing matches
        if (recommendations.length === 0) {
            recommendations.push(fallbackItem);
        }

        // Limit to 3 max
        renderResults(recommendations.slice(0, 3));
        
        // Transition UI
        inputSection.style.display = 'none';
        resultsSection.classList.remove('hidden');
        window.scrollTo(0, 0);
    });

    function renderResults(items) {
        resultsContainer.innerHTML = '';
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'recommendation-card';
            card.innerHTML = `
                <div class="rec-category">Category it contradicts: ${item.category}</div>
                <div class="rec-title">${item.title}</div>
                
                <div class="rec-field">
                    <span class="field-label">Why this bypasses the dislike</span>
                    <p class="field-content">${item.bypass}</p>
                </div>

                <div class="rec-field">
                    <span class="field-label">Why this might surprise you</span>
                    <p class="field-content">${item.surprise}</p>
                </div>
            `;
            resultsContainer.appendChild(card);
        });
    }
});
