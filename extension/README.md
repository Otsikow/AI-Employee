# AI Employee Browser Extension

A beautiful, modern browser extension that brings your AI Employee assistant directly to your browser. Access intelligent AI assistance from anywhere with a single click.

## ✨ Features

- 🎨 **Premium Dark Theme** - Stunning gradient design with smooth animations
- 💬 **Real-time Chat** - Instant communication with your AI assistant
- 💾 **Conversation History** - Automatically saves your chat history
- 🚀 **Quick Suggestions** - Pre-built prompts for common tasks
- ⚡ **Fast & Responsive** - Optimized for performance
- 🔒 **Privacy-Focused** - All data stored locally

## 🚀 Installation

### Chrome/Edge/Brave

1. **Open Extension Management Page**
   - Chrome: Navigate to `chrome://extensions/`
   - Edge: Navigate to `edge://extensions/`
   - Brave: Navigate to `brave://extensions/`

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Navigate to the `extension` folder in your project
   - Select the folder and click "Open"

4. **Pin the Extension** (Optional)
   - Click the puzzle icon in your browser toolbar
   - Find "AI Employee Assistant"
   - Click the pin icon to keep it visible

### Firefox

1. **Open Debugging Page**
   - Navigate to `about:debugging#/runtime/this-firefox`

2. **Load Temporary Add-on**
   - Click "Load Temporary Add-on"
   - Navigate to the `extension` folder
   - Select the `manifest.json` file

Note: In Firefox, the extension will be removed when you restart the browser. For permanent installation, you'll need to sign it through Mozilla.

## 🔧 Configuration

### Setting up the API Endpoint

By default, the extension connects to `http://localhost:3000/api/chat`. 

To change this:
1. Open `extension/popup.js`
2. Modify the `API_ENDPOINT` constant at the top of the file
3. Reload the extension

### Creating the API Endpoint

Make sure your Next.js application has a chat API endpoint at `/api/chat` that accepts POST requests with the following format:

```typescript
// Request
{
  "messages": [
    { "role": "user", "content": "Hello!" },
    { "role": "assistant", "content": "Hi there!" }
  ]
}

// Response
{
  "message": "AI response here"
}
```

## 🎯 Usage

1. **Click the Extension Icon** in your browser toolbar
2. **Type your message** in the input field or click a suggestion chip
3. **Press Enter** or click the send button
4. **View the AI response** in the chat interface

### Keyboard Shortcuts

- `Enter` - Send message
- `Shift + Enter` - New line in message

### Features

- **Clear Chat** - Remove all conversation history
- **Settings** - Configure your preferences (coming soon)
- **Auto-save** - Conversations are automatically saved

## 🎨 Customization

### Changing Colors

Edit `extension/popup.css` and modify the CSS variables in the `:root` section:

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --bg-primary: #0f0f1e;
  /* ... more variables */
}
```

### Adding New Suggestion Chips

Edit `extension/popup.html` and add new buttons in the suggestions section:

```html
<button class="suggestion-chip" data-prompt="Your prompt here">
  <svg class="chip-icon" viewBox="0 0 24 24" fill="none">
    <!-- Your icon SVG -->
  </svg>
  Your Label
</button>
```

## 🛠️ Development

### File Structure

```
extension/
├── manifest.json       # Extension configuration
├── popup.html         # Main UI structure
├── popup.css          # Styling and animations
├── popup.js           # Functionality and API calls
├── icons/             # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # This file
```

### Making Changes

1. Edit the files in the `extension` folder
2. Go to your browser's extension page
3. Click the refresh icon on the AI Employee Assistant extension
4. Test your changes

## 🐛 Troubleshooting

### Extension not connecting to API

- Make sure your Next.js dev server is running (`npm run dev`)
- Check that the API endpoint is correct in `popup.js`
- Open browser DevTools (F12) and check the Console for errors

### Extension not loading

- Ensure all files are in the `extension` folder
- Check that `manifest.json` is valid JSON
- Make sure all icon files exist in the `icons` folder

### Chat history not saving

- Check browser console for storage errors
- Ensure the extension has storage permissions in `manifest.json`

## 📝 License

This extension is part of the AI Employee project.

## 🤝 Contributing

Feel free to customize and enhance this extension for your needs!

---

**Made with ❤️ for the AI Employee project**
