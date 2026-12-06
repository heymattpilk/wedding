# Matthew & Eylül — Wedding Website

A complete, single-page wedding website built with plain **HTML, CSS and JavaScript**. There's no framework, no database and no build step, so it can be hosted for free on **GitHub Pages** and edited in any text editor.

It includes everything guests need — welcome, your story, the schedule, venue, travel, accommodation, dress code, gifts, FAQs and an RSVP form — with a responsive menu, accessible design, gentle animations and placeholder content that's easy to find and replace.

> **Important:** a GitHub Pages site and its repository are **public**. Never put guest names, addresses, phone numbers, RSVP answers, passwords or other private information in these files. See [Updating the site safely](#11-updating-the-site-safely-without-exposing-guest-data).

---

## Contents

1. [What's in this folder](#1-whats-in-this-folder)
2. [Preview the site on your computer](#2-preview-the-site-on-your-computer)
3. [Replace the placeholder text](#3-replace-the-placeholder-text)
4. [Replace and optimise the photos](#4-replace-and-optimise-the-photos)
5. [Set up the RSVP form with Formspree](#5-set-up-the-rsvp-form-with-formspree)
6. [Alternatives: Microsoft Forms or Google Forms](#6-alternatives-microsoft-forms-or-google-forms)
7. [Create a GitHub repository](#7-create-a-github-repository)
8. [Turn on GitHub Pages](#8-turn-on-github-pages)
9. [Test the live site](#9-test-the-live-site)
10. [Connect a custom domain later](#10-connect-a-custom-domain-later)
11. [Updating the site safely without exposing guest data](#11-updating-the-site-safely-without-exposing-guest-data)
12. [Accessibility features](#12-accessibility-features)
13. [Design decisions and defaults](#13-design-decisions-and-defaults)
14. [Troubleshooting](#14-troubleshooting)
15. [Testing checklist](#15-testing-checklist)

---

## 1. What's in this folder

```
wedding-website/
├── index.html      All the words, sections, links and the RSVP form
├── styles.css      Colours, fonts, spacing, layout and animations
├── script.js       Mobile menu, RSVP checks and sending, small extras
├── README.md       This guide
└── images/
    ├── hero-placeholder.jpg              Top-of-page photo (landscape)
    ├── welcome-matthew-placeholder.jpg   Welcome section — Matthew
    ├── welcome-eylul-placeholder.jpg     Welcome section — Eylül
    ├── couple-placeholder-1.jpg          Our Story — chapter one
    ├── couple-placeholder-2.jpg          Our Story — chapter two
    ├── couple-placeholder-3.jpg          Our Story — chapter three
    ├── venue-placeholder.jpg             Venue (illustrated placeholder)
    ├── dress-code-placeholder.jpg        Dress Code section
    ├── gifts-placeholder.jpg             Gifts section
    ├── og-image-placeholder.jpg          Picture shown when the link is shared
    ├── favicon.svg                       Browser tab icon (modern browsers)
    ├── favicon.ico                       Browser tab icon (older browsers)
    └── apple-touch-icon.png              Icon when saved to an iPhone home screen
```

**Which file do I edit?**

| I want to change… | Edit |
|---|---|
| Any words, dates, times, links or the order of sections | `index.html` |
| Colours, fonts, spacing or how things look | `styles.css` (the settings are at the top) |
| A photo | the file in `images/` (and its description in `index.html`) |
| How the menu or RSVP form behaves | `script.js` (rarely needed) |

Every file is commented. In `index.html`, each section starts with a large banner comment such as `5. VENUE`, so you can jump straight to it.

---

## 2. Preview the site on your computer

**Quickest:** double-click `index.html` to open it in your browser. Almost everything works this way.

**Recommended:** run a tiny local web server, which behaves more like the real website (and is needed to test sending the RSVP form):

- **With Python** (already installed on most Macs; on Windows, install it from the Microsoft Store or python.org):
  1. Open Terminal (Mac) or PowerShell (Windows).
  2. Go to the folder: `cd path/to/wedding-website`
  3. Start the server: `python -m http.server 8000` (on a Mac you may need `python3`)
  4. Visit <http://localhost:8000> in your browser. Press `Ctrl + C` in the terminal to stop.
- **With Visual Studio Code:** install the free *Live Server* extension, open the folder, right-click `index.html` and choose **Open with Live Server**. The page refreshes every time you save.

**Check for placeholders you've missed:** add `?check` to the address, for example <http://localhost:8000/?check> or `index.html?check`. Every remaining `[PLACEHOLDER]` is highlighted in yellow, and a box in the corner tells you how many are left, how many are hidden in links or page settings, and whether the RSVP form is connected. Press **F12 → Console** to see the full list.

---

## 3. Replace the placeholder text

Everything you need to change is written in **[SQUARE BRACKETS]**. Replace the brackets too.

### How to do it

1. Open `index.html` in a text editor. [Visual Studio Code](https://code.visualstudio.com/) is free and ideal; Notepad (Windows) or TextEdit (Mac, in *Format → Make Plain Text* mode) also work. Don't use Word.
2. Use **Find and Replace** (`Ctrl + H` on Windows, `Cmd + Option + F` on Mac in VS Code) for labels that appear several times — for example, replace every `[WEDDING DATE]` with `Saturday 12 June 2027` in one go.
3. Search for `[` to find anything left, then check with `?check` (see above).
4. Save, refresh the browser and look at the result.

**Tips**

- If your text includes an ampersand, write it as `&amp;` (for example `B&amp;B`). Curly apostrophes (’) and accents (ü) are fine as they are.
- Be careful not to delete the `<` `>` tags around the text, just the words between them.
- Make one small change at a time and keep a copy of the working version.

### The main placeholders

| Placeholder | What to put there | Example | Appears |
|---|---|---|---|
| `[WEDDING DATE]` | The full date | Saturday 12 June 2027 | 8 times |
| `[WEDDING YEAR]` | The year (footer) | 2027 | once |
| `[RSVP DEADLINE]` | Your reply-by date | Friday 30 April 2027 | 5 times |
| `[VENUE NAME]` | The venue's name | Elmwood House | 11 times |
| `[VENUE TOWN]` | Town or city | Bath | 6 times |
| `[VENUE ADDRESS LINE 1]`, `[VENUE ADDRESS LINE 2]`, `[VENUE COUNTY]` | Postal address | Elmwood Lane… | once each |
| `[VENUE POSTCODE]` | Postcode (also used for sat nav) | BA1 2AB | twice |
| `[CONTACT EMAIL]` | The email guests should use (in text **and** in `mailto:` links) | hello@example.com | 18 times |
| `[DATA DELETION DATE …]` | When you'll delete RSVP data | 30 September 2027 | once |
| `[YEAR WE MET]`, `[WHERE YOU MET]`, `[PROPOSAL DATE]`, `[PROPOSAL LOCATION]` | Our Story details | 2019, a friend's birthday | 1–3 times |
| `[1:30 pm]`, `[2:00 pm]`… `[12:00 am]` | Schedule times (realistic UK defaults) | 1:30 pm | once each (`[12:00 am]` twice) |
| `[CEREMONY LOCATION…]`, `[DRINKS RECEPTION LOCATION…]`, `[DINING ROOM NAME]` | Rooms and spaces | the Orangery | once each |
| `[NEAREST CITY]`, `[JOURNEY TIME]`, `[DRIVE TIME]`, `[NEAREST MOTORWAY OR MAIN ROAD]` | Travel details | Bristol, 30 minutes | once each |
| `[PARKING DETAILS…]`, `[OVERNIGHT PARKING…]` | Parking | Free parking for 80 cars | once each |
| `[NEAREST STATION]`, `[DISTANCE FROM STATION]` | Rail | Bath Spa, 10 minutes by taxi | once each |
| `[TAXI COMPANY 1]`, `[TAXI PHONE NUMBER 1]` (and `2`) | Local taxi firms (business numbers only) | 01234 567890 | 1–2 times each |
| `[ACCOMMODATION 1 NAME]`, `…TYPE`, `…BOOKING LINK` (and 2, 3) | Places to stay | The Royal Crescent | 1–2 times each |
| `[X MILES / X MINUTES BY CAR]`, `[£XXX PER NIGHT]`, `[DISCOUNT CODE, OR “NONE”]` | Accommodation details | 2 miles / 5 minutes | 3 times each |
| `[DRESS CODE — …]` | Your dress code | Formal | once |
| `[GIFT LIST PROVIDER]`, `[HONEYMOON DESTINATION]`, `[CHARITY NAME]`, `[CHARITY NUMBER]` and their `…LINK`s | Gift options | | 1–2 times each |
| `[WEDDING HASHTAG]` | Optional hashtag | #MatthewAndEylul | once |
| `[ON-THE-DAY CONTACT…]` | Who guests should ask on the day | our ushers | once |

Longer placeholders such as `[ADD THE STORY OF THE PROPOSAL — …]` describe what to write; replace the whole bracketed sentence with your own words. The welcome message, captions and descriptions are warm draft wording that you're free to keep or rewrite.

### Links and buttons

Some placeholders sit inside a link's address, for example:

```html
<a class="btn btn--primary" href="[VENUE GOOGLE MAPS LINK]" ...>Get directions</a>
```

Replace the whole `[ ... ]` (inside the quotes) with a full web address beginning `https://`:

| Placeholder | Where to get the address |
|---|---|
| `[VENUE GOOGLE MAPS LINK]` | Google Maps → search for the venue → **Share** → **Copy link** |
| `[VENUE WEBSITE LINK]` | The venue's website |
| `[ACCOMMODATION 1 BOOKING LINK]` (2, 3) | Each hotel's booking page |
| `[GIFT LIST LINK]`, `[HONEYMOON FUND LINK]`, `[CHARITY DONATION LINK]` | Your gift list, honeymoon fund or charity page |
| `tel:[TAXI PHONE NUMBER 1]` | Keep `tel:` and use the number without spaces, ideally international format: `tel:+441234567890` |
| `mailto:[CONTACT EMAIL]` | Keep `mailto:` — Find and Replace on `[CONTACT EMAIL]` updates these automatically |

Until a link is filled in, the site shows a polite *“This link hasn’t been added yet”* message instead of a broken page.

### Removing things you don't need

- **A card** (for example *Arranged transport*, or a gift option): delete everything from its opening `<li class="card ...">` to the matching `</li>`.
- **A FAQ:** delete from `<details class="faq">` to the matching `</details>`.
- **A whole section:** delete from the section's banner comment to its closing `</section>`, then delete its link from the menu near the top of the file (for example `<li><a href="#gifts">Gifts</a></li>`).
- **A schedule item:** delete from `<li class="timeline__item reveal">` to the matching `</li>`.

### Page title, description and sharing preview

Near the top of `index.html` you'll find the page `<title>`, the `description` and the Open Graph (`og:`) tags that create the preview card when someone shares your link on WhatsApp, iMessage, Facebook and so on.

After you publish, change the image tag to the **full** web address, because most apps won't follow a short (relative) path:

```html
<meta property="og:image" content="https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/images/og-image-placeholder.jpg">
```

You can also un-comment the `og:url` line and add your address. Apps cache previews, so changes can take a while to show; Facebook's *Sharing Debugger* can refresh it.

### The browser-tab icon (favicon)

`images/favicon.svg`, `favicon.ico` and `apple-touch-icon.png` show a gold ampersand on sage green. To use your own, replace those three files with the same names (an online "favicon generator" can create them from one picture).

---

## 4. Replace and optimise the photos

The site currently uses the eight photos you supplied, already **resized, compressed (all under 300 KB) and stripped of hidden metadata such as location data**. They're saved under the placeholder file names so you can swap them easily — for example, for professional photos later.

| File | Where it appears | Shape shown | Recommended size |
|---|---|---|---|
| `hero-placeholder.jpg` | Top of the page | Square with an arched top (crops the sides of a landscape photo) | 1600 × 1200 px landscape |
| `welcome-matthew-placeholder.jpg` | Welcome — left portrait | Arch (4:5) | 720 × 960 px portrait |
| `welcome-eylul-placeholder.jpg` | Welcome — right portrait | Arch (4:5) | 720 × 960 px portrait |
| `couple-placeholder-1.jpg` | Our Story — How we met | Arch (4:5) | 900 × 1200 px portrait |
| `couple-placeholder-2.jpg` | Our Story — The proposal | Arch (4:5) | 900 × 1200 px portrait |
| `couple-placeholder-3.jpg` | Our Story — Planning our day | Arch (4:5) | 900 × 1200 px portrait |
| `venue-placeholder.jpg` | The Venue | Rounded rectangle (4:3) | 1200 × 900 px landscape |
| `dress-code-placeholder.jpg` | Dress Code | Arch (4:5) | 900 × 1200 px portrait |
| `gifts-placeholder.jpg` | Gifts | Arch (4:5) | 900 × 1200 px portrait |
| `og-image-placeholder.jpg` | Link previews when shared | 1.91:1 | 1200 × 630 px |

The venue image is an original illustrated placeholder that says “Venue photograph coming soon” — replace it with a photo of your venue (ask the venue for permission and a high-resolution image).

### Step by step

1. **Choose the photo** and crop it roughly to the shape in the table.
2. **Resize and compress it.** [Squoosh](https://squoosh.app/) is free and works in your browser without uploading your photos anywhere:
   - Drag the photo in, set *Resize* to the width in the table.
   - Choose **MozJPEG** (quality around 75–80) or **WebP** (quality around 75).
   - Aim for **under about 300 KB** (most photos should be 100–250 KB).
   - Download it. Squoosh also removes hidden metadata.
3. **Rename it** to exactly the same file name as the one you're replacing (lower case, including `.jpg`), and copy it into the `images` folder, replacing the old file.
4. **Update the description (alt text)** in `index.html` — find the file name and change the `alt="..."` text so it describes the new photo for people who can't see it (for example `alt="Matthew and Eylül dancing at their engagement party"`).
5. **If you use WebP**, also change the ending in `index.html` (for example `src="images/couple-placeholder-1.webp"`).
6. **If the shape is different**, update the `width` and `height` numbers on the `<img>` tag to the new pixel size; this stops the page jumping while it loads.

**Cropping faces:** photos are cropped to fill their frames. If someone's head is cut off in the top photo, adjust this line in `styles.css` — the first number moves the crop left (0%) to right (100%), the second top (0%) to bottom (100%):

```css
.frame--hero img {
  object-position: 22% 50%;
}
```

### Privacy and licences for photos

- **Remove location data.** Phone photos can contain GPS coordinates. Squoosh removes it; on Windows use *Properties → Details → Remove Properties and Personal Information*; on a Mac, open the photo in Preview, choose *Tools → Show Inspector*, then the ⓘ tab → *GPS* → *Remove Location Info*.
- **Ask before publishing other people.** The dress-code photo was taken at a wedding and shows other guests in the background. Swap it if you'd rather not publish them. Avoid photos of other people's children.
- **Use photos you have the right to use.** Your own photos are fine. For professional photos, check your photographer's terms. Don't copy images from Google search; stock sites such as Unsplash or Pexels have their own licences — read them first.

If a photo is missing or its name is misspelt, the site shows a soft "Photo coming soon" panel instead of a broken image. Remember that **file names on GitHub Pages are case-sensitive**: `Hero.JPG` is not the same as `hero.jpg`.

---

## 5. Set up the RSVP form with Formspree

**Why an external service?** GitHub Pages only serves files; it can't receive or store form answers. The RSVP form therefore sends each reply to [Formspree](https://formspree.io/), which emails it to you and keeps a copy in your Formspree dashboard. Nothing is stored on the website or in the guest's browser.

The form is already built to work with Formspree. You just need your own form ID.

### Step by step

1. **Create an account** at <https://formspree.io/>. Use the personal email address where you want RSVPs to arrive (not a work account). Turn on two-factor authentication if offered.
2. **Create a new form** (for example "Wedding RSVP") and choose the email address that should receive replies.
3. **Copy the form's endpoint.** It looks like `https://formspree.io/f/abcdwxyz`. The last part (`abcdwxyz`) is your **form ID**.
4. **Paste it into the website.** In `index.html`, search for `YOUR_FORM_ID`. You'll find:

   ```html
   <form class="rsvp-form" id="rsvp-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" ...>
   ```

   Replace **only** `YOUR_FORM_ID` with your ID, so it reads `action="https://formspree.io/f/abcdwxyz"`. Save.
5. **Publish and send a test RSVP** (see [Test the live site](#9-test-the-live-site)). Formspree may ask you to confirm your email address the first time.
6. **Check your Formspree settings:**
   - **reCAPTCHA:** leave it **switched off** for this form. This site sends replies in the background (so guests stay on your page and see your own thank-you message), which means Formspree's separate reCAPTCHA page can't be shown. Spam is still reduced by a hidden “honeypot” field (`_gotcha`) and Formspree's automatic spam filtering.
   - **Restrict to domain** (optional, recommended once you're live): only accept replies from your site's address. Turn it on *after* you've finished testing locally, because replies sent from `localhost` will then be refused.
7. **Delete your test replies** from the Formspree dashboard and your inbox.

### Good to know

- **Plan limits (check current details on Formspree's plans page).** At the time of writing, the free plan is described as being for testing and development, with **50 submissions a month**, and the dashboard only shows submissions from the **last 30 days** (submissions are kept until you delete them). Replies often bunch up before the RSVP deadline: if you might receive more than about 50 in one month, consider Formspree's paid *Personal* plan, or use Microsoft Forms or Google Forms instead (next section). Keep the notification emails, as on the free plan they are your easiest record.
- **What you'll receive:** each field's `name` becomes its label in the email: `invitation_code`, `name`, `email`, `attendance`, `guest_count`, `additional_guests`, `dietary_requirements`, `accessibility_requirements`, `song_request`, `message` and `privacy_acknowledged`. The email subject is set by the hidden `_subject` field. Questions that don't apply (for example dietary needs when someone declines) aren't sent.
- **Without JavaScript**, the form still works: the browser sends it straight to Formspree, which shows its own thank-you page.
- **Deleting data:** your privacy notice promises to delete replies by `[DATA DELETION DATE]`. When that date comes, delete the submissions in Formspree **and** the notification emails in your inbox, plus any spreadsheet you made.

### What the form checks — and what it doesn't

**Client-side validation is not a security control.** The checks in `script.js` (required answers, email format, names of other guests) exist to help guests avoid mistakes and to show clear, accessible error messages. Anyone can switch off or bypass code that runs in their own browser, so these checks can't stop deliberate misuse. Formspree does its own checks and spam filtering on its servers.

**The invitation code is not access control.** The optional *Invitation code* field is simply sent with the reply so you can match it to an invitation. The website deliberately doesn't check codes: anything checked only by browser JavaScript is visible to anyone who opens the page source, so a list of “valid codes” in `script.js` would be public. If you ever need real protection (for example, private details only some guests should see), use a service that checks codes on its own server, or don't put that information on a public website.

### Troubleshooting the form

| Message on the site | What it means |
|---|---|
| “This RSVP form hasn’t been connected to our form service yet” | `YOUR_FORM_ID` is still in `index.html`. |
| “Our form service said: …” | Formspree refused the reply; its message explains why (for example the form isn't confirmed yet, or a field is invalid). |
| “Our form service returned an error (code 404)” | The form ID is wrong — copy it again from Formspree. |
| “We couldn’t reach our form service” | No internet connection, or something (such as a strict ad blocker) blocked the request. |

Every error message also offers guests your email address, so nobody is ever stuck.

---

## 6. Alternatives: Microsoft Forms or Google Forms

Both are free, have no monthly reply limit of the kind Formspree's free plan has, and put the answers straight into a spreadsheet. The trade-off is that guests see the form provider's design inside your page instead of your own styled form.

### Option A — Microsoft Forms

1. Sign in at <https://forms.office.com/> with a **personal** Microsoft account (Outlook.com, Hotmail or Live). Avoid using a work or school account for a personal event: your organisation's policies may not allow it, its administrators may be able to see the data, and its settings may block guests from outside the organisation.
2. Create a form with questions that match this site's form: full name, email, attendance (choice: *Joyfully accept* / *Regretfully decline*), number of invited guests (choice: 1–6), names of other guests, dietary requirements and allergies, accessibility requirements, song request, message, an optional invitation code, and a required privacy acknowledgement. You can use **branching** so that people who decline skip the food, access and music questions.
3. Select **Collect responses**, then under who can respond choose **Anyone can respond**.
4. Copy either the **link** or, using the **Embed** button (`</>`), the embed code.
5. Don't share any “summary” or results link — that would let guests see each other's answers.
6. Read replies on the **Responses** tab (*Open in Excel*). Keep that spreadsheet private.

### Option B — Google Forms

1. Go to <https://forms.google.com/> and create a form with the same questions (use *Go to section based on answer* to skip questions for people who decline).
2. In **Settings**:
   - Leave **Limit to 1 response** off — turning it on forces guests to sign in with a Google account.
   - Keep **View results summary** (under *Presentation*) **off**, otherwise guests can see everyone's answers.
3. Click **Publish**, make sure responders are set to **Anyone with the link**, then publish.
4. Get the link with **Published → Copy responder link** (tick *Shorten URL*), or the embed code from the **More (⋮) menu → Embed HTML → Copy**.
5. Answers appear on the **Responses** tab; *Link to Sheets* creates a private spreadsheet.

### Putting the form on your page

In `index.html`, find the two comments **`RSVP FORM BLOCK START`** and **`RSVP FORM BLOCK END`**. Delete everything between them (the form, the success message and the error template) and paste this in its place:

```html
<div class="form-embed">
  <iframe src="PASTE-THE-SRC-ADDRESS-FROM-THE-EMBED-CODE-HERE"
          title="RSVP form for Matthew and Eylül's wedding"
          loading="lazy"></iframe>
</div>
<p>
  <a class="btn btn--secondary" href="PASTE-YOUR-FORM-LINK-HERE" target="_blank" rel="noopener noreferrer">
    Open the RSVP form in a new tab<span class="visually-hidden"> (opens in a new tab)</span>
  </a>
</p>
```

- From the provider's embed code, copy **only the address inside `src="..."`** (for Microsoft Forms, keep the `&embed=true` part). This keeps the `title`, which screen readers need, and the site's own styling.
- The embedded form is 1400 px tall. If it's cut off or leaves a big gap, change `height: 1400px;` under `.form-embed iframe` in `styles.css`.
- The link underneath helps people on small phones, or if the embedded form is blocked.
- If you'd rather not embed at all, keep just the button and link straight to the form.

**Then update the privacy wording.** In the privacy notice next to the form, change *Where it goes* to name your new provider (for example “Your reply is stored in Microsoft Forms, a Microsoft service, under our personal account”), update the link to that provider's privacy policy, and update the privacy note in the footer. `script.js` doesn't need changing — it notices that the form has gone.

### Which should I choose?

| | Formspree (built in) | Microsoft Forms | Google Forms |
|---|---|---|---|
| Looks like your site | Yes — fully styled | No — Microsoft's design | No — Google's design |
| Setup effort | Paste one ID | Build questions, paste link | Build questions, paste link |
| Free limits | 50 replies a month (check current plan) | Generous | Generous |
| Where answers go | Email + Formspree dashboard | Microsoft Forms + Excel | Google Forms + Sheets |
| Works without JavaScript | Yes | Yes (embed or link) | Yes (embed or link) |

---

## 7. Create a GitHub repository

A *repository* (repo) is the folder on GitHub that holds your website files.

1. Create a free account at <https://github.com/> and turn on two-factor authentication (*Settings → Password and authentication*).
2. Click **+** (top right) → **New repository**.
3. **Repository name:** something short such as `wedding` — it becomes part of your web address.
4. Choose **Public**. GitHub Pages is free for public repositories on a free account; private repositories need a paid plan. Either way, **the published website is public**, so never upload private information.
5. Leave the options to add a README, .gitignore or licence unticked (you already have a README), then click **Create repository**.

### Upload the files (no coding needed)

1. On the new repository page, click **uploading an existing file**.
2. Drag in `index.html`, `styles.css`, `script.js`, `README.md` **and the whole `images` folder** (drag the folder itself, so the photos stay inside `images/`).
3. Wait for the uploads to finish, write a short message such as “First version of our wedding website”, and click **Commit changes**.
4. Check that you can see `index.html` at the top level of the repository (not inside another folder) and an `images` folder containing the photos.

### Or, if you use Git

```bash
cd path/to/wedding-website
git init
git add .
git commit -m "First version of our wedding website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wedding.git
git push -u origin main
```

[GitHub Desktop](https://desktop.github.com/) is a friendly app that does the same with buttons instead of commands.

---

## 8. Turn on GitHub Pages

1. In your repository, open **Settings**.
2. In the sidebar's *Code and automation* section (sometimes labelled *Code, planning, and automation*), click **Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and the **`/ (root)`** folder, then click **Save**.
5. Wait a minute or two. You can watch progress on the **Actions** tab (a green tick means it's done). The **Pages** settings page then shows your address, which looks like:

   `https://YOUR-USERNAME.github.io/wedding/`

**Why it works in a sub-folder:** a project site lives at `/wedding/` rather than at the top of the domain. Every internal link, image, stylesheet and script in this site uses a *relative* path (for example `images/hero-placeholder.jpg`, never `/images/...`), so it works at any address without changes. Keep it that way when you add things.

Each time you upload or change a file, GitHub Pages republishes automatically within a minute or two.

---

## 9. Test the live site

1. Open your GitHub Pages address on a **phone** and on a **computer**.
2. Add `?check` to the address to confirm no placeholders remain.
3. Tap through every menu link, button and link (directions, venue, hotels, gifts, email).
4. Send a **test RSVP**: try submitting the empty form (you should see a clear list of problems), then complete it and send it. You should see “Thank you…”, receive an email and see the reply in Formspree. Delete the test afterwards.
5. Share the link with yourself on WhatsApp or iMessage to check the preview picture (after setting the full `og:image` address).
6. Run a quick quality check in Chrome or Edge: right-click → **Inspect** → **Lighthouse** → tick *Accessibility* and *Best practices* → **Analyze**. Free tools such as [WAVE](https://wave.webaim.org/) and *Accessibility Insights* are also helpful.
7. Try it with only a keyboard: **Tab** moves forwards, **Shift + Tab** backwards, **Enter** follows links, **Space** ticks boxes. You should always see where you are.

If changes don't appear, wait a couple of minutes and refresh with `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac).

---

## 10. Connect a custom domain later

You can use your own address (such as `www.matthewandeylul.com`) at any time; the site needs no changes because it uses relative paths.

1. **Buy a domain** from a domain registrar.
2. **Verify it with GitHub first (recommended):** click your profile picture → **Settings** → **Pages** → **Add a domain**, and follow the steps. This stops anyone else using your domain with GitHub Pages.
3. **Add it to your repository:** repository **Settings → Pages → Custom domain**, type `www.yourdomain.com` and click **Save**. (GitHub adds a small file called `CNAME` to your repository — leave it there.)
4. **Point the domain at GitHub** in your registrar's DNS settings:

   | Type | Name / host | Value |
   |---|---|---|
   | `CNAME` | `www` | `YOUR-USERNAME.github.io` |
   | `A` | `@` (the bare domain) | `185.199.108.153` |
   | `A` | `@` | `185.199.109.153` |
   | `A` | `@` | `185.199.110.153` |
   | `A` | `@` | `185.199.111.153` |
   | `AAAA` (optional) | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

   Remove any default “parking” records your registrar added, and don't create wildcard (`*`) records.
5. **Wait** — DNS changes can take up to 24 hours.
6. Back in **Settings → Pages**, tick **Enforce HTTPS** once it becomes available.
7. **Update** the full `og:image` (and `og:url`) addresses in `index.html`, and your Formspree *Restrict to domain* setting, to use the new domain.

GitHub's own guide is under *GitHub Docs → Pages → Configuring a custom domain*.

---

## 11. Updating the site safely without exposing guest data

The repository and website are public, and **Git keeps a full history** — deleting a file later doesn't remove earlier copies from that history.

**Never add to this folder or repository:**

- guest lists, addresses or phone numbers;
- RSVP exports, spreadsheets or screenshots of replies;
- dietary, health or accessibility information about anyone;
- passwords, API keys or account recovery codes;
- discount codes the hotel hasn't agreed can be public;
- personal phone numbers (use the contact email and the venue's or businesses' numbers instead).

**Good habits:**

- Keep planning documents in a **separate private folder**, not inside `wedding-website`.
- Leave RSVP answers in Formspree (or Microsoft/Google Forms) and your inbox. If you export them, store the file privately.
- Use strong, unique passwords and **two-factor authentication** for GitHub, Formspree and your email. Consider a dedicated wedding email address.
- Preview changes locally, make small changes, and check the live site after each update.
- Before every upload, glance at what you're adding. If you use Git, you can add a `.gitignore` file containing lines such as `*.csv`, `*.xlsx` and `private/` so spreadsheets are never uploaded by accident.
- **If something private is ever uploaded:** delete it straight away, treat it as exposed (change any password, tell anyone affected if appropriate), and follow GitHub's guide *Removing sensitive data from a repository*.
- The page asks search engines not to list it (`<meta name="robots" content="noindex">`), so mainly people with the link will find it. Remember this is a request, not a lock.
- **After the wedding:** delete RSVP data by the date in your privacy notice. You might turn the site into a thank-you page, or unpublish it (*Settings → Pages*) or delete the repository.

The privacy notice in the RSVP section and the note in the footer describe what you collect, why, who sees it, where it goes and when it's deleted. Keep them accurate if anything changes. (This guide is practical advice, not legal advice.)

---

## 12. Accessibility features

The site follows WCAG 2.2 AA principles:

- **Structure:** proper landmarks (`header`, `nav`, `main`, `footer`), one `h1`, and headings in order, so screen-reader users can jump around easily.
- **Keyboard:** a *Skip to main content* link, a keyboard-friendly menu (Escape closes it and returns focus to the button), native `<details>` FAQs, and a clearly visible focus outline everywhere. The sticky header never hides the item you've moved to.
- **Forms:** every field has a visible label, hints are linked to their fields, required fields are clear, and errors appear both next to each question and in a summary at the top that links to each problem. Errors use words and a red bar, not colour alone.
- **Colour contrast:** all text colours meet at least 4.5:1 against their backgrounds (most are well above).
- **Touch:** buttons, menu links, stand-alone links and form controls are at least 44 px tall; links inside sentences have comfortable line spacing.
- **Images:** every photo has descriptive alt text; decorative icons are hidden from screen readers.
- **Motion:** animations are subtle and switch off completely if the device is set to reduce motion.
- **Resilience:** all content is readable without JavaScript, and Windows high-contrast mode is supported.

**Keep it accessible when you edit:**

- Write alt text that describes what matters in the photo. Don't start with “Image of”.
- Make link text meaningful on its own (“View our gift list”, not “click here”).
- Keep heading levels in order (`h2` for sections, `h3` inside them).
- Don't rely on colour alone to show meaning.

---

## 13. Design decisions and defaults

These choices weren't specified, so sensible defaults were used. Change any of them freely.

| Area | Default | How to change it |
|---|---|---|
| Fonts | **Cormorant Garamond** (headings) and **Jost** (body) from Google Fonts, with fallbacks such as Garamond, Baskerville, Times New Roman, Avenir, Segoe UI and Arial | Edit the Google Fonts `<link>` in `index.html` and `--font-serif` / `--font-sans` in `styles.css` |
| Font privacy | Google Fonts receives visitors' IP addresses when fonts load (the footer says so) | For no third-party requests, delete the three font lines in `index.html`; the fallback fonts take over. Or download the fonts and host them in a `fonts` folder |
| Colours | Ivory `#FBF8F2`, linen `#F3EEE4`, sage `#4D5E46` / dark sage `#2F3B2C`, muted gold `#B39556` (decoration) and `#7A5F28` (text) | Change the variables at the top of `styles.css`, then check contrast with a free contrast checker |
| Layout | One page; full menu from 1200 px wide, a *Menu* button below that; sticky header | Breakpoint `75em` in `styles.css` and `desktopNavQuery` in `script.js` (keep them the same) |
| Photos | Your eight supplied photos used as placeholders; captions and alt text describe what's visible | See [section 4](#4-replace-and-optimise-the-photos) |
| Draft wording | Warm, British-English copy; the welcome note mentions coastal walks, mountain trails and beer gardens, based on your photos | Edit freely in `index.html` |
| Schedule | Typical UK timings in brackets, including *Carriages* at `[12:00 am]` | Replace the bracketed times |
| RSVP | One reply per invitation; 1–6 guests; food, access and music questions only appear for guests who accept; “other guests” box only appears for 2 or more | Add or remove `<option>` lines for the guest count |
| Form wording | Error messages live in `data-error-...` attributes and success messages in `data-message-...` attributes in `index.html` | Edit the text in `index.html` |
| Search engines | `noindex` — the site asks not to appear in search results | Delete the `robots` meta line |
| External links | Open in a new tab, with “(opens in a new tab)” for screen-reader users and a small icon | Remove `target="_blank"` from a link to open it in the same tab |
| Unfinished links | Links still containing `[...]` show a friendly message instead of a broken page | Fill in the link |
| Tracking | No cookies, analytics or browser storage | — |
| Map | A clearly labelled placeholder; instructions for a free Google Maps or OpenStreetMap embed (no API key) are in the comment above it | Follow that comment |
| Browsers | Current Chrome, Edge, Safari and Firefox on phones, tablets and computers | — |

---

## 14. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| The site looks unstyled on GitHub | `styles.css` isn't next to `index.html`, or the name's capitalisation differs. Both must be at the top level of the repository. |
| Photos work on my computer but not online | File-name capitalisation (`Photo.JPG` vs `photo.jpg`) or the file isn't inside `images/`. |
| A 404 page at my GitHub address | Pages isn't switched on yet, `index.html` isn't at the top level, or you need to wait a couple of minutes. |
| My changes don't show | Wait a minute or two, then hard-refresh (`Ctrl + F5` / `Cmd + Shift + R`). |
| The menu doesn't open | `script.js` didn't load — check its name and location, and look for red errors in **F12 → Console**. |
| Fonts look different from the preview | Google Fonts was blocked (for example by a privacy extension); the fallback fonts are being used, which is fine. |
| The RSVP form shows an error | See [Troubleshooting the form](#troubleshooting-the-form). |
| The embedded map or form is cut off | Change the height under `.map-embed iframe` or `.form-embed iframe` in `styles.css`. |

---

## 15. Testing checklist

Run through this before you share the link, and again after any big change.

**Mobile layout**
- [ ] Looks right on a phone (about 375 px wide), a tablet and a laptop/desktop; nothing scrolls sideways.
- [ ] The *Menu* button opens and closes the menu; choosing a link closes it and scrolls to the right section.
- [ ] Text is easy to read without zooming, and buttons are easy to tap.

**Accessibility**
- [ ] You can reach and use everything with the keyboard alone, and can always see where you are.
- [ ] The first Tab shows *Skip to main content*.
- [ ] Every photo has meaningful alt text; headings read in a sensible order.
- [ ] With *Reduce motion* turned on (phone or computer settings), nothing animates.
- [ ] Lighthouse or WAVE reports no serious accessibility problems.

**Form behaviour**
- [ ] Sending an empty form lists every problem at the top and next to each question.
- [ ] A wrongly typed email address is caught.
- [ ] Choosing *Joyfully accept* shows the food, access and song questions; *Regretfully decline* hides them.
- [ ] Choosing 2 or more guests asks for the other guests' names.
- [ ] A real test reply shows “Thank you…”, arrives by email and appears in Formspree. Test replies are then deleted.

**Links**
- [ ] `?check` shows no placeholders left and says the RSVP form is connected.
- [ ] Directions, venue website, hotel, gift, rail and email links all work.

**Images**
- [ ] All photos load quickly and faces aren't cropped awkwardly.
- [ ] Each photo is under about 300 KB, and none contains location data.
- [ ] The link preview picture appears when you share the site.

**Deployment and privacy**
- [ ] GitHub Pages shows a green tick and the site loads at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
- [ ] No guest data, spreadsheets, passwords or private codes are in the repository.
- [ ] The privacy notice names your form provider, who can see the data and your deletion date.

Congratulations, both of you!
