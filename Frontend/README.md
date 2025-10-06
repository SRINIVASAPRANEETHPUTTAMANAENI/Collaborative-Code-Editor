# CodeCollab - Collaborative Coding Platform

A real-time collaborative coding platform built with React, featuring AI assistance, voice chat, and seamless team synchronization.

## Features

- **Real-time Collaboration**: Code together with your team in real-time
- **AI Code Analysis**: Get intelligent insights and explanations for your code
- **Voice & Video Chat**: Built-in communication tools for team collaboration
- **Multi-language Support**: Support for JavaScript, Python, Java, and C++
- **Live Cursors**: See where your teammates are working
- **Code Execution**: Run code directly in the browser
- **AI Comment Generation**: Automatically generate comments for your code

## Tech Stack

- **Frontend**: React 18 with JavaScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Code Editor**: Monaco Editor (VS Code's editor)
- **Icons**: Lucide React
- **Real-time**: Socket.io (ready for backend integration)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd collabrative/project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Homepage.jsx          # Landing page with room creation/joining
│   ├── Editor.jsx            # Main editor component
│   └── editor/
│       ├── TopBar.jsx        # Editor toolbar with controls
│       ├── CodeEditor.jsx    # Monaco editor integration
│       ├── RightPanel.jsx    # Output and AI analysis panel
│       └── VoiceVideoControls.jsx # Voice/video chat controls
├── App.jsx                   # Main application component
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## Usage

1. **Create a Room**: Click "Generate Room" to create a new collaborative session
2. **Join a Room**: Enter an existing room ID and password to join
3. **Code Together**: Start coding with your team in real-time
4. **Use AI Features**: 
   - Select code and click "Analyze (AI)" for insights
   - Click "Generate Comments (AI)" to add comments
5. **Run Code**: Click "Run" to execute your code
6. **Communicate**: Use voice and video controls for team communication

## Future Enhancements

- Backend integration with Socket.io for real-time collaboration
- WebRTC implementation for voice/video chat
- User authentication and room management
- File upload and sharing
- More programming language support
- Advanced AI features (code completion, refactoring suggestions)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. 