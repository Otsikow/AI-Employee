// Configuration
const API_ENDPOINT = 'http://localhost:3000/api/chat';

// DOM Elements
const chatContainer = document.getElementById('chatContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');
const settingsButton = document.getElementById('settingsButton');
const suggestions = document.getElementById('suggestions');

// State
let conversationHistory = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadConversationHistory();
    setupEventListeners();
    autoResizeTextarea();
});

// Event Listeners
function setupEventListeners() {
    // Send message on button click
    sendButton.addEventListener('click', handleSendMessage);

    // Send message on Enter (Shift+Enter for new line)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });

    // Enable/disable send button based on input
    messageInput.addEventListener('input', () => {
        sendButton.disabled = !messageInput.value.trim();
        autoResizeTextarea();
    });

    // Suggestion chips
    document.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.dataset.prompt;
            messageInput.value = prompt;
            sendButton.disabled = false;
            messageInput.focus();
        });
    });

    // Clear chat
    clearButton.addEventListener('click', handleClearChat);

    // Settings (placeholder)
    settingsButton.addEventListener('click', () => {
        alert('Settings coming soon! Configure your API endpoint and preferences.');
    });
}

// Auto-resize textarea
function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 100) + 'px';
}

// Handle sending message
async function handleSendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;

    // Hide suggestions after first message
    if (suggestions) {
        suggestions.style.display = 'none';
    }

    // Add user message to UI
    addMessageToUI('user', message);

    // Clear input
    messageInput.value = '';
    sendButton.disabled = true;
    autoResizeTextarea();

    // Add to conversation history
    conversationHistory.push({ role: 'user', content: message });
    saveConversationHistory();

    // Show loading indicator
    const loadingId = addLoadingIndicator();

    try {
        // Send to API
        const response = await fetch(API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: conversationHistory,
                channel: 'extension', // Identify as browser extension
            }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        // Remove loading indicator
        removeLoadingIndicator(loadingId);

        // Create empty assistant message
        const messageContentElement = addMessageToUI('assistant', '');
        let fullResponse = '';

        // Read the streaming response
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            fullResponse += chunk;
            messageContentElement.textContent = fullResponse;

            // Keep scrolling to bottom
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        // Add to conversation history
        conversationHistory.push({ role: 'assistant', content: fullResponse });
        saveConversationHistory();

    } catch (error) {
        console.error('Error sending message:', error);

        // Remove loading indicator
        removeLoadingIndicator(loadingId);

        // Show error message
        addMessageToUI('assistant', '⚠️ Unable to connect to AI Employee. Make sure the server is running at http://localhost:3000');
    }
}

// Add message to UI
function addMessageToUI(role, content) {
    // Remove welcome message if it exists
    const welcomeMessage = chatContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? '👤' : '🤖';

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);

    chatContainer.appendChild(messageDiv);

    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;

    return messageContent;
}

// Add loading indicator
function addLoadingIndicator() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message assistant';
    loadingDiv.id = 'loading-indicator';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';

    const loadingContent = document.createElement('div');
    loadingContent.className = 'message-content';

    const loadingDots = document.createElement('div');
    loadingDots.className = 'loading-dots';
    loadingDots.innerHTML = '<div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div>';

    loadingContent.appendChild(loadingDots);
    loadingDiv.appendChild(avatar);
    loadingDiv.appendChild(loadingContent);

    chatContainer.appendChild(loadingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    return 'loading-indicator';
}

// Remove loading indicator
function removeLoadingIndicator(id) {
    const loadingDiv = document.getElementById(id);
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Clear chat
function handleClearChat() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        conversationHistory = [];
        saveConversationHistory();

        // Clear UI
        chatContainer.innerHTML = `
      <div class="welcome-message">
        <div class="welcome-icon">👋</div>
        <h2>Hello! How can I assist you today?</h2>
        <p>Ask me anything or choose from the suggestions below</p>
      </div>
    `;

        // Show suggestions again
        if (suggestions) {
            suggestions.style.display = 'flex';
        }
    }
}

// Save conversation history to storage
function saveConversationHistory() {
    chrome.storage.local.set({ conversationHistory });
}

// Load conversation history from storage
function loadConversationHistory() {
    chrome.storage.local.get(['conversationHistory'], (result) => {
        if (result.conversationHistory && result.conversationHistory.length > 0) {
            conversationHistory = result.conversationHistory;

            // Remove welcome message
            const welcomeMessage = chatContainer.querySelector('.welcome-message');
            if (welcomeMessage) {
                welcomeMessage.remove();
            }

            // Hide suggestions
            if (suggestions) {
                suggestions.style.display = 'none';
            }

            // Render conversation history
            conversationHistory.forEach(msg => {
                addMessageToUI(msg.role, msg.content);
            });
        }
    });
}
