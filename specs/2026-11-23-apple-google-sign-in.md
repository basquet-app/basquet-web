# Sign in with Apple and Google (web + iOS)

## Goal
People can sign in to Basquet with Apple or Google, next to the email code, on the web app and the iOS app. They get the same account as an email user: a Basquet user row, an embedded wallet on Base, the trading key, and gifts that work.

## Context
- **Web** (`basquet-web`, `@privy-io/react-auth` 3.51):
  - `AuthProvider` sets `loginMethods: ["email"]` and a dark theme.
  - Sign-in is our own headless screen, not Privy's modal: `SignInGate` → `SignInCard` → `EmailStep` / `CodeStep`, with `useEmailSignIn`. It is used on `/sign-in` and in the app-wide sign-in modal (`SignInModalProvider`).
  - When `authenticated` turns true, `useEmailSignIn` refreshes the token cookie and goes to `next`.
  - `useEnsureWallet` (in `PrivyBridge`) creates the wallet for anyone signed in without one. It doesn't care how they signed in.
  - The trading key is added on Turn on trading. Again, the login method doesn't matter.
- **iOS** (`basquet-mobile`, `@privy-io/expo` 0.78, Expo 58):
  - `src/app/sign-in.tsx` uses `useLoginWithEmail`, imported through `src/lib/privy.ts`. That file swaps in stubs in guest-only dev builds.
  - `AuthBridge` runs `ensureWallet` and then `enableTrading` once per Privy user id. Both depend only on the user id, so an Apple or Google user gets them too.
  - The app scheme is `basquet`.
  - `expo-web-browser` is already installed. `expo-apple-authentication` is not.
  - Privy's `useLoginWithOAuth` uses the **native** Sign in with Apple sheet on iOS by default (`expo-apple-authentication`). Google opens in a browser sheet.
- **Backend** (`basquet-backend`):
  - Auth checks Privy's access token (`privyVerifier`), then `upsertByPrivyId`. That's the same for every login method, so the account, wallet sync (`/me/wallet/sync`) and trading-key sync already work.
  - **The gap:** `pickEmail` in `modules/auth/privy-email.ts` only reads linked accounts with `type === "email"`.
    - A Google user's address sits on a `google_oauth` account (`email`). An Apple user's sits on an `apple_oauth` account (`email`).
    - So today those users would have `users.email = null`. Gifts sent to their address would never show up for them, and they couldn't claim them (`wrong_email`).
  - A null email is already handled safely everywhere: `syncEmail` writes null, `verifiedEmailOrNull` and `claimGift`'s match both cope. Nothing crashes. Email gifts just don't match.

## Scope
**In:**
1. Web: "Continue with Apple" and "Continue with Google" on the sign-in card and in the sign-in modal.
2. iOS: the same two buttons on the sign-in screen, in the app's design system. Apple uses the native sheet.
3. Backend: the user's email comes from Google or Apple when there is no email account.
4. Web and app settings show the Google or Apple address, and say how you signed in, where they now assume an email code.

**Out:**
- Linking Apple or Google to an existing account from Settings. Privy supports it, but it's a separate piece of work.
- Android.
- Prefilling the display name from Apple's first-login name.
- Other providers (X stays as a link only).

## Approach
### Backend (small)
- `pickEmail(accounts)`: use the `email` account if there is one. If not, use the `google_oauth` account's `email`, then the `apple_oauth` account's `email`. Normalize the result as today.
- Apple "Hide my email" addresses (`…@privaterelay.appleid.com`) are kept as they are. They are real, forwarding addresses that belong to one account.
- Unit tests in `privy-email.test.ts`:
  - email only
  - Google only
  - Apple with a relay address
  - Apple with no email
  - email and Google together (email wins)

### Web
- `AuthProvider`: `loginMethods: ["email", "google", "apple"]`.
- **New `OAuthButtons.tsx`** (in `features/auth`):
  - Two block buttons, Apple and Google, each with its mark, using the existing `Button`. The secondary or tertiary variant keeps lime for Continue.
  - An "or" divider sits between them and the email field.
  - Shown in `EmailStep` above the email field, so both the page and the modal get it.
  - Switched off with the rest of the card when Privy isn't configured.
- **New `useOAuthSignIn.ts`**:
  - Wraps `useLoginWithOAuth().initOAuth({ provider })`.
  - Privy leaves the page and comes back to the same URL, so `?next=` survives.
  - Before leaving it saves the modal's `next` in `sessionStorage`.
  - Shows a plain error if the provider is cancelled or fails.
- **Finishing the redirect:**
  - The OAuth return is completed by Privy when `useLoginWithOAuth` is mounted.
  - The return may land on any page, because the modal can open anywhere. So the hook is also mounted once in `PrivyBridge`.
  - Its `onComplete` refreshes the session cookie, tracks `signed_in` with the method, and goes to the saved `next`.
- Icons: Apple and Google marks as small inline SVG components in `components/brand/`. The Google mark keeps its brand colors. The Apple mark is single-color ink, per both brands' button rules.
- CSP: the OAuth round trip is a top-level navigation, which CSP doesn't block. If Privy turns out to use a popup or frame in testing, add only the hosts it needs to `security-headers.ts`.
- Settings:
  - `useAuth().email` falls back to `user.google?.email`, then `user.apple?.email`.
  - The email field hint and "Signed in with an email code" in Security name the actual method.

### iOS
- Install `expo-apple-authentication` (Expo 58 version) and add its config plugin. Set `ios.usesAppleSignIn: true` in `app.json`, which adds the Sign in with Apple entitlement.
- `src/lib/privy.ts`: export `useLoginWithOAuth`, with a no-op stub for guest-only builds, like the others.
- **New `src/features/auth/OAuthButtons.tsx`:**
  - An Apple button. Apple's guidelines want its own button look, so use `AppleAuthenticationButton` (white or black, pill radius to match our buttons). If that clashes with the design system, use our `Button` with the Apple mark, which Apple also allows.
  - A Google button: our tertiary glass `Button` with the Google mark.
  - An "or" divider.
  - Only shown on the email step, above the email field.
- **New `useOAuthSignIn.ts`:**
  - Calls `login({ provider })`. For Google it passes `redirectUri: "/sign-in"`, which comes back on `basquet:///sign-in`.
  - When it resolves with a user it tracks `signed_in`. `AuthBridge` then does the wallet and trading key, as with email.
  - Cancelling the Apple sheet or closing the browser is silent: no error.
  - Real failures go through `signInErrorMessage`, with a new rule: "Couldn't sign in with Apple/Google. Try again or use email."
- `useAccountEmail` (`services/session.ts`) falls back to the `google_oauth`, then `apple_oauth`, email. Settings rows that say "email code" name the method.
- Files stay under 150 lines. `sign-in.tsx` only gains the `<OAuthButtons />` line.

## Edge cases
- **Hide my email:** the relay address is stored as the user's email. Gifts sent to it work. A gift sent to the person's real address won't match, and the claim screen already says "sent to a different email". That's acceptable for now and covered by the existing message.
- **Apple with no email** (the person chose not to share; rare, and only on later logins without a stored email): `users.email` stays null. Everything works except email gifts. Gifts by handle and gift links work.
- **Same person, different method:** someone who signed up with an email code and later taps Google with the same address. Privy may create a **second** Privy user, which means a second Basquet account and an empty wallet, unless Privy links them. Check in testing (see Open questions). If Privy makes a second user, the backend's `syncEmail` moves the email to the newest account. That would take email gifts away from the old account, so we need to decide what to do.
- **Deleted account:** `sessionEnded` still applies, whatever the method.
- **Geo block:** unchanged. The location gate runs before auth.
- **Cancelled OAuth on web:** Privy returns with an error in the URL. We show "Sign-in was cancelled" on the card instead of a blank state.
- **Guest-only dev builds:** the buttons hide, as the email form does today (`MissingConfig`).
- **App Review 4.8:** Apple is shown with equal prominence and above Google on iOS.

## Acceptance
- On web (`localhost:3000`), on `/sign-in` and in the modal: Apple and Google each sign in a new user and land on `next`. `/me` returns the user with the Google or Apple email, a wallet is created, and Turn on trading works.
- On the iOS simulator with the local backend: Apple (native sheet) and Google (browser sheet) each sign in. The wallet is created and trading switches on automatically (`walletDelegated: true`), and Home loads as that user.
- An email gift sent to a Google user's Gmail address shows in their received gifts and can be claimed.
- Email-code sign-in is unchanged on both.
- Backend, web and mobile pass tests, typecheck and lint, and web passes `next build`.

## Test plan
- **Backend:** unit tests for `pickEmail` (the cases above). Run the existing gift and me route tests.
- **Web:**
  - Unit test for the `next` save and restore.
  - In the in-app browser against the local backend: Google and Apple from `/sign-in?next=/portfolio` and from the modal on a basket page.
  - Check the cookie, `/me`, and the wallet in Privy.
  - Check at 375 and 1280 widths.
  - The real OAuth consent screens need the user's own Google or Apple sign-in. I'll stop at the provider page and hand over; I won't type credentials.
- **iOS:**
  - Jest test for `OAuthButtons` (renders both, calls `login` with the right provider, a cancel shows no error).
  - Rebuild the **local dev client** (`npx expo run:ios`, not EAS) because a native module is added.
  - In simulator `3830913E…`, with the user signed in to an Apple ID in the simulator: tap Apple and Google, and the user completes the provider step.
  - Native Sign in with Apple in the simulator needs the entitlement and a signed-in Apple ID. If the simulator refuses, test Apple with `isLegacyAppleIosBehaviorEnabled` (web flow) just to prove the account path. The native sheet then gets proven on a TestFlight build.

## Rollout
**Steps for you (I can't do these):**
1. **Privy dashboard → Login methods:** turn on **Google** and **Apple**. For production, Privy asks for your own OAuth credentials:
   - **Google:** in Google Cloud Console, create an OAuth client ID (Web application). Set the authorized redirect URI to the one Privy shows (for the custom auth domain, `https://privy.basquet.trade/api/v1/oauth/callback`; copy it from Privy). Paste the client ID and secret into Privy.
   - **Apple:** see step 2, then paste the Services ID, Team ID, Key ID and the `.p8` key into Privy.
2. **Apple Developer:**
   - In App ID `app.basquet.mobile`, turn on the **Sign in with Apple** capability. Regenerate the provisioning profile (EAS does this on the next build if it manages credentials).
   - Create a **Services ID** (for example `app.basquet.web`) with Sign in with Apple. Set the domain to `privy.basquet.trade` and the return URL to the one Privy shows.
   - Create a **Key** with Sign in with Apple and download the `.p8`.
   - For Hide my email to forward our gift emails: under **Sign in with Apple for Email Communication**, register the Resend sending domain and from-address.
3. **Privy dashboard → Allowed origins / redirect URLs:** keep `http://localhost:3000` and `https://app.basquet.trade`. Add the app's `basquet://` scheme under allowed app URL schemes if Privy lists it (Expo Google login).
4. **Ship order:**
   1. Backend `pickEmail` first, deployed. It's harmless on its own.
   2. Then web, on deploy.
   3. Then iOS. It needs a **new EAS iOS build** (native module and entitlement), so it waits for your go-ahead given the November build budget. Ship it as 1.0.1 or with the next build after 1.0 review. Adding Google to iOS requires Apple in the same build (4.8), and this does both together.

## Open questions
1. **Merging accounts:** if someone has an email-code account and signs in with Google using the same address, does Privy log them into the existing user or make a new one? I'll check in testing. If it makes a new one, do you want Google and Apple to be **login only for existing emails** for now, or to accept the second account?
2. **Apple button style on iOS:** Apple's own black/white button (safest for review), or our glass button with the Apple mark (matches the design system and is allowed)? I'd use Apple's white pill.
3. **iOS release:** fold this into the next EAS build after 1.0 is approved, or hold until after Dec 5?
