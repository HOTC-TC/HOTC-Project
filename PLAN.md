# HOTC website: launch plan

As of 2026-11-22. Covers what makes the site run after launch: the contact form, the newsletter, the content the center edits themselves, and the domain. Background is in `context.md`.

**Decisions**
- Google files (Drive folder, both Sheets, the form script) live in Mack's Google account, shared with the center. Ownership transfers to the center before handoff.
- Newsletter: MailerLite.
- Photos: the center pastes Google Drive links into the content Sheet and the site loads them directly.

## Where we left off (2026-11-22)

- **Done:** the Drive folder "HOTC Website" is created and shared with yourrecipe4healing@gmail.com as Editor (checklist 1.1–1.2).
- **Done:** the contact script is deployed and its URL is in `FORM_ENDPOINT` (commit 1331749, pushed).
- **Done (2026-11-28):** the `Photos` subfolder is set to "Anyone with the link can view" (1.3).
- **On the next call with the client:** the center redeploys the contact script from their own account, so form emails come from yourrecipe4healing@gmail.com instead of Mack's Gmail (step 6.2, done early). Then 2.4, the contact form test.
  - **During the call:** the center signs in on their computer, and Mack guides them through Extensions > Apps Script > Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone), including the permissions prompt. Mack puts the new URL in `FORM_ENDPOINT` and pushes, sends a test message from the live site, then checks the email and the `Contact` row.
  - **After it works:** archive Mack's old deployment (Deploy > Manage deployments) so the old URL stops sending from Mack's Gmail.
- **Done (2026-11-29):** the content Sheet "HOTC Website Content" is built in the HOTC Website folder, and all six tabs are published as CSV, with their links in `CONTENT_CSV` (3.1–3.2).
- **Done (2026-11-29):** 3.3 tested on the live site: a Drive photo replaced the home-learn slot, a future event showed, a past event stayed hidden, and the test content was removed. Updates took a few minutes to appear, because Google refreshes the published copy on its own schedule.
- **Done (2026-11-29):** Announcement, Text, Board and Videos tested on the live site and all work. Only single-video YouTube links work (Mack chose not to support playlists).
- **Test content left in the Sheet on purpose** to demo on the client call: an Announcement row ("Test announcment"), the home tagline ("Test-Tagline"), two Board rows (Test Person, Second Tester), a test video, and three Events rows (Test Event, Old Test Event, and "New Year" on 2027-01-01 unless that one is real). **After the call, clear it:** delete those rows, clear the tagline, and leave the example announcement row with Show unticked.
- **Done (2026-11-29):** ownership of the HOTC Website folder and the files in it transferred to yourrecipe4healing@gmail.com, and the center accepted (6.1). All six published content CSV links still load after the transfer.
- **In progress (2026-11-29, stopped mid-call):** the center redeploying the contact script. What we found:
  - The "HOTC Website Inbox" Sheet is **not in the HOTC Website folder**, so it was probably **not transferred** and is probably still only in Mack's Drive. The "Owner" check earlier was probably done on the Content Sheet. **Resume here:** Mack searches his Drive for "Inbox" to find it, then shares it with the center as Editor (or transfers it).
  - Cherie's Chromebook browser was signed in to the wrong Google account, which caused "Sorry, unable to open the file at this time" when she opened Apps Script. Use an Incognito window signed in only as yourrecipe4healing@gmail.com.
  - Her Apps Script dashboard (script.google.com/home) shows only one project: the Content Sheet's `setupContentSheet` script. Don't deploy that one.
  - The current contact form deployment still works (checked: the web app URL responds normally).
  - Remaining steps: open the Inbox Sheet in Incognito as the center > Extensions > Apps Script (code with `NOTIFY_EMAIL`) > Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone) > approve > send Mack the URL for `FORM_ENDPOINT` > push > test from the live site > archive Mack's old deployment.
- **Next step:** on the client call, demo the Sheet, have the center redeploy the contact script, run 2.4, and ask for the blockers for parts 4 and 5 (a domain email and GoDaddy access). Then clean up the test content.
- **Still open:** whether to delete the unused `assets/img/AI-Enhanced-I'Lexsis&Cherie.webp` and `assets/img/Screenshot_20220929-142344_4.webp`.

Walkthroughs go one step at a time: give one step, then wait for Mack to say it's done.

## Client change list (2026-11-30 pass)

Done: Founder's Story replaced with the 11/29 version (photos unchanged: Mack chose to keep the ribbon-cutting photo), click-to-open definitions for Learn/Grow/Engage/Heal on About (home "Learn More" buttons open them), Adult Programming services as description boxes like Youth, Youth page no longer calls the program "Your Recipe for Healing", and a "Your Recipe for Healing" YouTube channel section (Youth page) plus YouTube links in the header, footer and Contact page. Home tagline is now "Learn. Grow. Engage. Heal." (the old one is now the YouTube channel's name).

2026-12-15: Founder's Story photos replaced with two new ones from the client: the Cherie + I'Lexsis selfie in navy HOTC sweatshirts (larger, behind) and I'Lexsis in the "See Me Not My Disability" shirt (front). Layout changed to two tall prints. Also fixed the phone layout, where both photos had been slipping out of place. `ribbon-cutting.jpg` and `cherie-and-ilexsis-enhanced.jpg` are now unused.

Still open:
- **Sponsorship form:** the client sent a `file:///media/fuse/drivefs-…` path, which is a file on their Chromebook, not a link. Ask them to put `HOTC_Updated_Sponsorship_Donation_Form.pdf` in the shared Drive folder, then save it over `assets/docs/HOTC-Sponsorship-Form.pdf`.
- **Facebook / Instagram / YouTube links:** couldn't be checked from the build environment (those sites are blocked there). Click each one on the live site.
- **Heal photo:** still the crop from the program flyer. Replace with a real photo of a diverse family when the client sends one.
- **Pending from client:** short bio (the 11/29 Founder's Story may cover it), board photos, new photos.
- Draft wording to review: Adult service descriptions, core-value definitions.

## Status

| Piece | Code | Waiting on |
|---|---|---|
| Contact form | Done: `apps-script/Code.gs`, `initForms()` in `js/main.js`. Deployed from Mack's account, URL in `FORM_ENDPOINT` | Next client call: the center redeploys it from their account, then the live-site test (2.4) |
| Newsletter | Done: `NEWSLETTER_ENDPOINT` in `js/main.js` | MailerLite account and a sender address on their domain |
| Editable content (photos, text, events, board, announcement, videos) | Done: `js/content.js`, `apps-script/ContentSetup.gs` | Mack builds the Sheet and pastes the published links into `CONTENT_CSV` |
| Domain | Not started | GoDaddy access |
| Client guide | Not started | Everything above |

Until a link is filled in, every piece falls back to what's in the HTML today, so the site is never broken while setup is in progress.

## Mack's setup checklist

### 1. Google Drive folder
1. Create the folder "HOTC Website" with the subfolders `Photos`, `Documents` and `From client`.
2. Share the folder with the center's Google account as Editor.
3. Set `Photos` to "Anyone with the link can view". Direct image links need this. Anything in that folder is effectively public.

### 2. Contact form: "HOTC Website Inbox" (private)
1. Create the Sheet. Extensions > Apps Script, paste `apps-script/Code.gs`.
2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
3. Put the URL in `FORM_ENDPOINT` (`js/main.js`).
4. Test from the live site: the email reaches yourrecipe4healing@gmail.com and a row appears in `Contact`.

Emails send from whichever account deployed the script, with the visitor as reply-to, and the email body says it came from the website. That's Mack's Gmail until the center redeploys it on the next client call.

### 3. Editable content: "HOTC Website Content" (public)
1. Create an empty Sheet. Extensions > Apps Script, paste `apps-script/ContentSetup.gs`, run `setupContentSheet`. It builds every tab, the pre-filled photo slots, checkboxes, date pickers and a "How to use" tab.
2. File > Share > Publish to web. Publish each tab (Photos, Text, Announcement, Events, Board, Videos) as CSV and paste each link into `CONTENT_CSV` (`js/content.js`).
3. Test: paste a Drive photo link into a slot and confirm it shows within about 5 minutes. Add a future event (it appears) and a past one (it's hidden).

What the center can change from the Sheet:

| Tab | Shows on |
|---|---|
| Photos | 16 named spots, including the page-title background. The slot names match `data-slot` on the `<img>` tags |
| Text | Home tagline and the three Founder's Story paragraphs (`data-text` in the HTML) |
| Announcement | Red banner under the header on every page, while Show is ticked |
| Events | Home > Upcoming events. Past events hide on their own |
| Board | About > Board Members (replaces the placeholder) |
| Videos | Home > "See Us in Action". Hidden until there's a video |

Page layout, colors, new pages and any wording not listed above stay with the developer.

**Known risk:** the Drive image URL (`lh3.googleusercontent.com/d/<id>`) isn't an official Google API. If it stops working, photos fall back to the built-in ones, and the fix is one line in `driveImage()` in `js/content.js`.

### 4. Newsletter: MailerLite
1. Create the account. MailerLite won't send from a @gmail.com address, so use **news@heartofthecity989.com** (created by the center, 2026-11-29) as the sender, and add MailerLite's SPF/DKIM records at GoDaddy. Confirm the exact requirement in MailerLite's sender settings.
2. Forms > Embedded forms > "Website sign-up", with double opt-in on. Copy the `<form action="…">` URL into `NEWSLETTER_ENDPOINT`.
3. Use 4790 Gratiot Rd. as the mailing address for the email footer.
4. Check the current free-plan limits on mailerlite.com/pricing before telling the center it's free. Apply for the nonprofit discount only if they need a paid plan.
5. Test: sign up, confirm the opt-in email, and check the subscriber appears.

### 5. Domain
1. Add a `CNAME` file to the repo containing `www.heartofthecity989.com`. **Only do this once DNS is ready**, because it immediately redirects the github.io address.
2. At GoDaddy: A records for `@` to 185.199.108.153, .109.153, .110.153 and .111.153, plus a CNAME for `www` to `mackmusial.github.io`.
3. In the repo's Settings > Pages, enter the custom domain and turn on "Enforce HTTPS".
4. The center then cancels Squarespace. Check nothing else (email, store) depends on it first.

### 6. Handoff
1. Transfer ownership of the Drive folder and both Sheets to the center's account. *(Done 2026-11-29 for the folder and the files in it, accepted by the center. The Inbox Sheet is probably outside the folder and still needs checking.)*
   - Transferring a folder doesn't transfer the files inside it: each file stays owned by whoever uploaded it. Photos the center uploaded are already theirs. Any file Mack uploaded must be transferred too (select them all in Drive and change the owner in one go), or deleting it from Mack's Drive later removes it from the site and that spot falls back to the built-in photo.
   - Gmail-to-Gmail transfers are requests: the center has to accept before ownership moves.
   - What survives the transfer: file IDs, links and sharing settings don't change, so photo links and "Anyone with the link" on `Photos` keep working. The content Sheet's published CSV links should too (publishing belongs to the file), but check this in step 4 below.
2. Signed in as the center, redeploy the contact script, approve the permissions prompt, and put the new URL in `FORM_ENDPOINT`. The script moves with the Sheet, but the old deployment keeps running as Mack and sending from Mack's Gmail until this is done. Planned for the next client call rather than waiting for handoff. Skip this step if it's already done.
3. Write the one-page client guide: changing a photo, adding an event, the announcement banner, sending a newsletter, where form messages go, and who to contact for anything else. Include which photo spots are wide and which are tall: a new photo is cropped to the spot's shape from the center, and a few spots have a crop position tuned to their current photo. Adding or removing spots and fixing a crop are developer changes. Videos: only single-video YouTube links work (Share on one video). Playlist links are ignored.
4. Check, then step back:
   - Open the live site and confirm photos and events from the content Sheet still show.
   - Send a test contact message and confirm the email arrives and a row appears in `Contact`.
   - Remove Mack's access only after both work.

## Instagram (@heartofthecity989)

Linked in the header, the footer and on the Contact page. Checked 2026-11-22:
- The last post is from Oct 23, 2024. Ask the center to start posting again before launch, or hide the icon until they do.
- The bio only mentions individuals with intellectual and developmental disabilities. It should cover Youth (K–15) and Families too.
- The link in bio (www.heartofthecity989.com) shows the old Squarespace site until the domain switch (step 5).
- There are two Facebook pages: the old `heartofthecitydevelopmentcenter` and the new "HOTC: Healing, Hope, & Growth". Ask which one Instagram should connect to.
- No Instagram feed on the site: the simple feed API was shut down in Dec 2024, and the account rarely posts.

## Needed from the center
- [x] Their Google account, to share the folder (yourrecipe4healing@gmail.com, shared 2026-11-22)
- [x] A domain email address for the newsletter (news@heartofthecity989.com, 2026-11-29)
- [ ] GoDaddy access, for the DNS records
- [ ] An updated Instagram bio, and new posts
- [ ] Biography, board photos and names, the Heal family photo, the updated sponsorship form, and new photos (these can go straight into the shared folder)
