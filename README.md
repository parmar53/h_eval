# CoTherapy — Technical Evaluation

Thanks for making it this far in the process. This is scoped deliberately small —
we're not expecting a polished, complete product. We want to see how you work,
not how much you can grind out in the time given.

**Time box: 1.5–2 hours total, hard cap.** This is unpaid, so the scope is kept
tight on purpose — please don't over-invest beyond the cap.

**Turnaround:** whenever works in the next 3–4 days.

---

## Setup

1. Create a free Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create two users in Supabase Auth (email/password or magic link, your choice) —
   one to act as a clinician, one to act as a client.
4. Uncomment and fill in the seed insert statements at the bottom of `schema.sql`
   with those two users' real IDs, then run that part.
5. Copy `.env.example` to `.env.local` and fill in your project URL + anon key.
6. `npm install && npm run dev`

This part should take 15–20 minutes. If something in the scaffold itself is
broken, let us know — that's our bug, not a reflection on you.

---

## The task

There's a stub API at `app/api/session-notes/route.ts` that's already wired up
and working. The `clients` and `session_notes` tables exist but aren't related
yet, and there's no RLS on anything.

1. **Add the relationship and RLS policies** so that:
   - A client can only ever *read* their own session notes
   - A clinician can create/edit session notes only for clients assigned to
     them — not all clients
   - This should hold at the database layer even if the application code has
     a bug
2. **Build out the two placeholder views** (`app/clinician/` and `app/client/`):
   a clinician can create a session note, a client can see their own notes list.
3. **Deploy your working branch to Vercel** — a preview deployment is fine,
   doesn't need to be production-grade.

Beyond that, use your judgment on what else the feature needs. We're not
grading against a hidden checklist beyond what's above.

---

## Recording

Please screen-record yourself working on this using Loom (or similar),
thinking out loud as you go — including when and how you use AI coding tools.
We want your actual process, not a cleaned-up final take.

**Please download the auto-generated transcript from Loom and send it to us
as its own file, not just the video link.** We'll be reading code alongside
the transcript, so having it as text matters.

---

## What to send back

1. Your code (a link to the repo, or a zip if that's easier)
2. The Loom link + the downloaded transcript file
3. 2–3 sentences on what you'd do differently with more time

No need to write extensive documentation beyond that — the recording covers
your reasoning.
