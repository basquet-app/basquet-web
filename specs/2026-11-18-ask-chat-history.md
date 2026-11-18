# Save Ask chat history

## Goal
Ask chats are saved to your account, so they're still there after a reload, on another device, and between the web and the app. The web's Chats column lists your saved chats instead of "Your chats from this visit".

## Context
- **Backend:** `POST /ask` (`src/modules/ask/ask.routes.ts`) takes `{ messages: [{ role, content }] }`, up to 20 turns, starting and ending with the user. It adds catalog and portfolio context, calls Claude and returns `{ reply }`. It stores nothing but anonymous `ask.asked` counts (turns and length, never the words). The limit is 6 a minute per user.
- **Web:** `src/features/ask/useChat.ts` keeps chats in React state, which disappears on reload. The Chats rail lists them.
- **App:** `basquet-mobile src/features/ask/useChat.ts` holds one in-memory conversation.
- **Build 20** is live on TestFlight and sends the current body, so the route must keep accepting it.

## Scope
- **In:**
  - Backend storage and routes.
  - Web: saved chats in the rail, opening one, continuing it, starting a new one, deleting one.
- **Out:**
  - **The app's history screen:** it needs the next app build. The backend saves the app's chats from day one, so they appear on the web straight away.
  - Searching chats, sharing chats, editing messages.

## Approach
**Backend**
1. **Migration:** two tables.
   - `ask_chats`: `id` uuid primary key, `user_id` (fk), `title` text (the first question, cut to 80 characters), `created_at`, `updated_at`, and an index on `(user_id, updated_at desc)`.
   - `ask_messages`: `id`, `chat_id` (fk, on delete cascade), `role` (`user` or `assistant`), `content` jsonb (`{ text }` for a question; the cleaned reply exactly as the apps receive it for an answer), `created_at`.
2. **`POST /ask`** keeps its body and gains an optional `chatId`. It returns `{ reply, chatId }`.
   - No `chatId`: create a chat.
   - With one: it must belong to you, or the answer is 404.
   - After the reply, save the last user message and the reply in one transaction.
   - A failed answer saves nothing, so a chat never ends on a question without its answer.
   - Old clients that send no `chatId` keep working; each of their questions starts a saved chat.
3. **New routes:**
   - `GET /ask/chats`: your chats, newest first, 50 per page, with id, title and updatedAt. Returns `{ chats, next }`; pass `next` back as `?before=` for the next page.
   - `GET /ask/chats/:id`: that chat's messages, oldest first, only if it's yours.
   - `DELETE /ask/chats/:id`: deletes your chat and its messages.
4. **Account deletion** (`account/erase.ts`) deletes all your chats.

**Web**
5. `useChat`:
   - Loads the list from `GET /ask/chats`.
   - Opening a chat fetches its messages.
   - Asking sends `chatId` and stores the one that comes back.
   - "New chat" clears the active chat.
   - Questions still send the last turns of the chat, as today.
6. **The Chats rail:**
   - Titles with relative times.
   - A delete option on hover, with a confirm.
   - An empty state that reads "Your chats show up here."
   - Signed-out visitors see the current prompt to sign in.

## Data and API changes
Two tables, three routes, one optional field and one new response field on `POST /ask`. No new environment variables.

## Edge cases and failure modes
- **Someone else's chat:** opening, continuing or deleting it gives a 404, never a 403, so a chat's existence isn't revealed.
- **Double send:** the web disables Send while waiting, as today. Each completed answer saves exactly one pair.
- **A very long chat:** the model still only gets the last 20 turns, but the whole chat stays saved.
- **Storage failing after a reply:** the reply is still shown. That turn just isn't saved, and the error is logged.

## Invariants
- A chat is only ever readable, writable and deletable by its owner.
- Deleting an account deletes its chats.

## Privacy
This starts storing what people ask, which today's anonymous counts never did:
- The privacy policy on the landing site needs one line, for example "Ask conversations are saved to your account until you delete them or your account."
- Analytics events keep counting only, never the words.

## Acceptance criteria
- [ ] Ask on the web, reload, and the chat is in the rail. Opening it shows the whole conversation.
- [ ] A chat asked in the app (build 20 or later) shows up in the web's rail.
- [ ] Deleting a chat removes it everywhere.
- [x] Another user can't open, continue or delete your chat. (Backend tests.)
- [x] Deleting the account removes its chats. (Backend tests.)

## Test plan
- Backend tests:
  - Saving on success, nothing saved on failure.
  - Continuing a chat.
  - Ownership 404s.
  - List order and pages.
  - Delete.
  - Account erase.
  - Old clients without `chatId`.
- Web tests: `useChat` loading, opening and continuing.
- By hand on the web: a few chats, reload, delete.

## Rollout
1. Deploy the backend (the migration runs on deploy). It's compatible with build 20.
2. Then deploy the web.
3. The app's history screen comes in a later build.

## Open questions
1. **How long to keep chats:** until the person deletes them (built this way), or automatically after, say, 90 days?

## Result
Built and deployed Nov 18 2026 (backend and web).
- **Backend** (`basquet-backend`): migration `0043_ask_chats`, `src/db/schema/ask.ts`, `src/modules/ask/ask-chats.ts` (storage) and `ask-chats.routes.ts` (list, open, delete). `POST /ask` takes an optional `chatId`, checks it's yours before calling the model, saves the question and reply together, and returns `{ reply, chatId }`. Account deletion erases chats. 5 new tests; all 325 pass.
- **Web**: the page loads your chats on the server (`src/services/ask.ts`). `useChat` opens, continues, starts and deletes chats. The Chats rail shows relative times and a delete with a confirm (`DeleteChatDialog`). "Your Ask chats" is added to what account deletion removes. All 116 tests pass.
- **Changed from the plan:** `content` is jsonb rather than serialised text, so answers reopen exactly as they came. Pages use a `before` cursor.
- **Retention:** kept until the person deletes them or their account (the recommended option; no choice was made).
- **Still to do:** the privacy policy line on the landing site, the by-hand check after deploy, and the app's history screen in the next build.
