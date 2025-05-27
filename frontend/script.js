// script.js

// Initialize Prism
Prism.manual = true;

// Initialize Preline
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Preline
    HSStaticMethods.autoInit();
});

// Toggle dark mode
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
});

// Apply saved theme preference
if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
}

// Code editor functionality
const codeInput = document.getElementById('code-input');
const languageSelector = document.getElementById('language-selector');

function updateSyntaxHighlighting() {
    const code = codeInput.textContent;
    const language = languageSelector.value.toLowerCase();
    
    // Update the language class
    codeInput.className = `language-${language}`;
    
    // Apply syntax highlighting
    Prism.highlightElement(codeInput);
}

// Handle language change
languageSelector.addEventListener('change', () => {
    updateSyntaxHighlighting();
});

// Handle code input
codeInput.addEventListener('input', () => {
    // Store the cursor position
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    const start = range.startOffset;
    
    // Update syntax highlighting
    updateSyntaxHighlighting();
    
    // Restore cursor position
    try {
        const newRange = document.createRange();
        newRange.setStart(codeInput.firstChild || codeInput, start);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);
    } catch (e) {
        console.error('Error restoring cursor position:', e);
    }
});

// Handle tab key
codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = codeInput.selectionStart;
        const end = codeInput.selectionEnd;
        
        codeInput.textContent = codeInput.textContent.substring(0, start) + '    ' + codeInput.textContent.substring(end);
        
        // Move cursor after the inserted tab
        const newRange = document.createRange();
        newRange.setStart(codeInput.firstChild || codeInput, start + 4);
        newRange.collapse(true);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(newRange);
        
        updateSyntaxHighlighting();
    }
});

// File upload handling
const uploadBtn = document.querySelector('.upload-btn');
uploadBtn.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.js,.py,.java,.cpp,.txt';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                codeInput.textContent = event.target.result;
                updateSyntaxHighlighting();
            };
            reader.readAsText(file);
        }
    };
    
    input.click();
});

// Sample suggestions data with more detailed information
const sampleSuggestions = [
    {
        id: 1,
        type: 'performance',
        title: 'Inefficient loop detected',
        description: 'The nested loop in this section could be optimized to reduce time complexity from O(n²) to O(n log n) by using a hash map.',
        severity: 'high',
        line: 42,
        code: 'for (let i = 0; i < arr.length; i++) {\n  for (let j = 0; j < arr.length; j++) {\n    // ...\n  }\n}',
        suggestion: 'Consider using a Map or Set to store values for O(1) lookups instead of nested loops.'
    },
    {
        id: 2,
        type: 'security',
        title: 'Potential SQL injection vulnerability',
        description: 'Directly concatenating user input into SQL queries can lead to SQL injection attacks.',
        severity: 'critical',
        line: 87,
        code: 'const query = `SELECT * FROM users WHERE id = ${userId}`;',
        suggestion: 'Use parameterized queries or prepared statements to safely include user input in SQL queries.'
    },
    {
        id: 3,
        type: 'readability',
        title: 'Magic number used',
        description: 'The number 86400 appears without explanation, making the code harder to understand.',
        severity: 'low',
        line: 15,
        code: 'const timeout = 86400;',
        suggestion: 'Define a constant with a descriptive name (e.g., SECONDS_IN_DAY) to replace the magic number.'
    }
];

function getSeverityColor(severity) {
    switch (severity.toLowerCase()) {
        case 'critical':
            return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
        case 'high':
            return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
        case 'medium':
            return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        case 'low':
            return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
        default:
            return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
}

function renderSuggestions(suggestions) {
    const container = document.getElementById('results-container');
    const issueCount = document.getElementById('issue-count');
    
    if (suggestions.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10">
                <i class="fas fa-check-circle text-4xl text-green-500 mb-3" aria-hidden="true"></i>
                <p class="text-gray-500 dark:text-gray-400">No issues found! Your code looks great.</p>
            </div>
        `;
        issueCount.textContent = '0';
        return;
    }

    issueCount.textContent = suggestions.length;
    container.innerHTML = '';

    suggestions.forEach(suggestion => {
        const item = document.createElement('div');
        item.className = 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200';
        item.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-semibold text-gray-800 dark:text-gray-200">${suggestion.title}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">${suggestion.description}</p>
                </div>
                <span class="text-xs font-medium px-2.5 py-0.5 rounded-full ${getSeverityColor(suggestion.severity)}">
                    ${suggestion.severity}
                </span>
            </div>
            <div class="mt-3 bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                <pre class="text-xs text-gray-700 dark:text-gray-300 overflow-x-auto"><code class="language-javascript">${suggestion.code}</code></pre>
            </div>
            <div class="mt-3 flex items-center text-sm text-primary-600 dark:text-primary-400">
                <i class="fas fa-lightbulb mr-2" aria-hidden="true"></i>
                <span>${suggestion.suggestion}</span>
            </div>
            <div class="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Line ${suggestion.line}
            </div>
        `;
        container.appendChild(item);
    });
}

// Analyze button click
const analyzeBtn = document.getElementById('analyze-btn');
analyzeBtn.addEventListener('click', () => {
    const code = codeInput.textContent.trim();

    if (!code) {
        alert('Please enter some code to analyze');
        return;
    }

    const resultsContainer = document.getElementById('results-container');
    resultsContainer.innerHTML = `
        <div class="text-center py-10">
            <div class="animate-spin inline-block w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" role="status" aria-label="Analyzing code"></div>
            <p class="mt-3 text-gray-500 dark:text-gray-400">Analyzing your code...</p>
        </div>
    `;

    // Simulate analysis delay
    setTimeout(() => {
        renderSuggestions(sampleSuggestions);
    }, 1500);
});

// Load sample code on page load
document.addEventListener('DOMContentLoaded', () => {
    const sampleCode = `// Sample vulnerable code
function fetchData(userId) {
    const query = "SELECT * FROM users WHERE id = " + userId;
    return database.query(query);
}`;
    codeInput.textContent = sampleCode;
    updateSyntaxHighlighting();
});
