# GPT Realtime WebRTC

![Demo Screenshot](image.png)

A demo/proof-of-concept voice assistant using OpenAI `gpt-realtime` with WebRTC.

## Prerequisites

- Node.js installed on your machine
- OpenAI API key

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd gpt-realtime-webrtc
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file in the root directory and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
5. Run the development server:
   ```
   npm run dev
   ```

## Usage

1. Open your browser and go to `http://localhost:3000`.
2. Press the **Connect** button to start the voice assistant.
3. Use push-to-talk to communicate with the assistant.
4. Toggle voice replies on or off as needed.
5. Press the **Disconnect** button to end the session.

## Features

- Ephemeral token authentication
- Push-to-talk communication
- Voice replies toggle
- Disconnect button

## Notes

- Voice replies consume OpenAI tokens.
- Ephemeral tokens expire quickly for security.

## License

MIT License
