# Lexora

Lexora is an AI writing assistant I built to help with common writing tasks. It can summarize text, improve writing, change tone, draft emails, and translate text. The AI Assistant also lets users find saved documents and past AI operations by asking in natural language. Users can save results as documents and come back to their previous work in History.

I built this project to learn how AI features fit into a full-stack app, from validating a request to saving the result for a signed-in user.

## Features

- **Summarize:** create concise, balanced, or detailed summaries in paragraph or bullet point form.
- **Improve writing:** focus on clarity and flow, grammar, conciseness, or professional polish.
- **Change tone:** rewrite text in a professional, friendly, confident, academic, or empathetic tone.
- **Generate email:** draft an email by choosing its purpose, tone, and whether it should include a subject.
- **Translate:** translate between English, Hindi, Spanish, and French.
- **Documents:** save generated results, search and filter documents, edit them, and delete them.
- **History:** review past AI requests, compare the original text with the result, copy either side, and save a result as a document.
- **AI Assistant:** ask for saved documents or past AI operations using natural language. It can search documents and History by keywords, operation type, and date range, show matching results in the conversation, and retrieve the full content of a specific document or history record.
- **Accounts:** sign up with email and password or Google, verify an email address, reset or change a password, and request account deletion.
- **Appearance:** choose dark, light, or system theme.

## Tech stack

- Next.js App Router and TypeScript
- Tailwind CSS and Shadcn UI
- Google Gemini API
- MongoDB and Mongoose
- Better Auth
- Resend for verification, password reset, and account deletion emails

## How it works

1. A signed-in user chooses a writing tool and enters text and options, or asks the AI Assistant to find saved documents or past operations.
2. The app sends the request to `/api/ai/generate`.
3. The API checks the session and validates the input with a Zod schema specific to the selected operation.
4. The server sends the validated request to Gemini and checks the returned title and text.
5. The request and generated result are saved to the user's History. The user can then save the result as a document.

Document actions also check the current session and scope updates and deletions to the signed-in user. Workspace pages are protected by a server-side session check.

## Run locally

You need Node.js, npm, and a MongoDB database.

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and add the variables below.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

```env
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GEMINI_API_KEY=
RESEND_API_KEY=
EMAIL_FROM="Lexora <your-verified-sender@your-domain.com>"
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

- Create a MongoDB database and put its connection string in `MONGODB_URI`.
- Set `BETTER_AUTH_SECRET` to a long, private random value. Keep it out of source control.
- Create a Gemini API key and add it to `GEMINI_API_KEY`.
- Set up Resend and use a sender address verified with Resend for `EMAIL_FROM`.
- Google sign-in requires OAuth credentials. Configure the local app URL and Better Auth callback URL in your Google OAuth settings.

## Project structure

```text
app/          Routes, layouts, loading states, and the AI API route
features/     Feature-specific components, types, and server actions
components/   Shared UI and layout components
models/       Mongoose models for documents and history
lib/          Auth, database, Gemini, email, and shared utilities
```

## Project decisions

- The AI API validates each operation separately, so a tool only accepts its own options.
- Gemini calls happen on the server. The API key is not sent to the browser.
- History and documents are associated with the authenticated user.
- Pages that load database data use server components; interactive forms and filters use client components.
- Email links use a shared Lexora template with both HTML and plain-text content.

## Available scripts

```bash
npm run dev    # Start the local development server
npm run lint   # Run ESLint
npm run build  # Create a production build
npm run start  # Start the production server
```
