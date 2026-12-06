# BukiBots

**Made by Biscuit Production**

BukiBots is a multi-bot AI workspace built with Next.js, React, TypeScript, and the Google Gemini API.

## Included
- Gemini-powered chat through a server-side API route
- Starter bots for general help, gaming, coding, and studying
- Custom bot profiles with separate instructions
- Per-bot chat history
- My Bots, Discover, History, and Settings sections
- Dark/light theme
- Browser speech input and spoken AI responses where supported
- Browser-local persistence for bots, settings, and conversations

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Create a file named `.env.local` in the project root with:
   ```
   GEMINI_API_KEY=your_google_ai_studio_api_key
   ```
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Deploy
Deploy the repository to Vercel. Add `GEMINI_API_KEY` in the Vercel project Environment Variables and redeploy. The key is used only by the server-side API route. Never place it in frontend code or commit it to GitHub.

## Important current limitations
Bots and conversations are stored in the current browser using localStorage. They do not sync between devices. There is no account system or cloud database yet. Custom bot creation currently generates a configurable bot profile locally; Gemini powers its conversations. Social bots can draft content, but external social media posting integrations are not included.

## Stack
- Next.js App Router
- React + TypeScript
- Google Gemini API (server-side)
- Browser localStorage and Web Speech APIs
