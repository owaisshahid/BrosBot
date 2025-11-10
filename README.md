# BrosBot - AI-Powered Chat & Lead Generation Platform

This is a [Next.js](https://nextjs.org) project that combines an AI chatbot with an intelligent business lead finder agent.

## Features

### 🤖 BrosBot Chat
- AI-powered conversational chatbot using GPT-4.1-mini
- Real-time streaming responses
- Chat history with localStorage persistence
- Beautiful gradient UI with animations
- Mobile-responsive design

### 🎯 Lead Finder Agent
- AI-powered business lead generation
- Customizable search criteria
- Structured lead information including:
  - Company name and industry
  - Contact person and email patterns
  - Website and relevance scores
- CSV export functionality
- Search history tracking
- Beautiful emerald-themed UI

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Access to Puter.js AI API (included in the project)

### Installation

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Usage

#### Using BrosBot Chat
1. Click on "🤖 BrosBot Chat" in the navigation
2. Type your message in the input field
3. Press Enter or click "Send 🚀"
4. View chat history in the sidebar
5. Start new chats or clear history as needed

#### Using Lead Finder Agent
1. Click on "🎯 Lead Finder" in the navigation
2. Describe your ideal business lead in the text area
   - Example: "I need leads for SaaS companies in healthcare with 50-200 employees"
3. Click "🚀 Find Leads"
4. Review the AI-generated leads
5. Export to CSV for your CRM

## Project Structure

```
/src
  /app
    - page.tsx          # Main page with navigation
    - layout.tsx        # Root layout
    - globals.css       # Global styles
  /components
    - Chatbot.tsx       # BrosBot chat component
    - LeadFinderAgent.tsx # Lead finder agent component
```

## Technologies Used

- **Next.js 15.5** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Puter.js AI** - AI capabilities
- **React Markdown** - Markdown rendering
- **remark-gfm** - GitHub Flavored Markdown support

## Configuration

The application uses Puter.js AI with the following configuration:
- Model: `gpt-4.1-mini`
- Streaming: Enabled
- localStorage for chat history persistence

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Puter.js Documentation](https://puter.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Deployment

The easiest way to deploy this app is using [Vercel](https://vercel.com):

```bash
# Build for production
npm run build

# Start production server
npm start
```

Or deploy directly to Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
