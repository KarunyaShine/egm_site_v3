# ETERNAL GLORY MISSION — WEBSITE PACKAGE (VERSION 3)

## Website contents
- `index.html` — home page, Our Story, Theology/Diploma/Bachelor's programmes, song lyrics, Bible verses, contact and WhatsApp enquiry.
- `bible.html` — interactive Malayalam Bible reader with testament, book, chapter and verse selection, chapter search, font size controls and previous/next navigation.
- `bible-index.json` — book list and testament metadata.
- `bible-books/` — chapter and verse data for all 66 books (extracted from the EGM-supplied Sathyavedapusthakam 1910 PDF).
- `assets/egm-logo.jpg` — EGM logo.
- `assets/sathyavedapusthakam-1910.pdf` — supplied Malayalam Bible PDF, included as a source/reference.
- `script.js` — song lyrics/Bible verse content loader and WhatsApp enquiry logic.
- `style.css` — responsive design and animations.

## Preview
Because the Bible reader loads JSON data files, do not open `index.html` or `bible.html` by double-clicking (file://). Use a local web server such as VS Code Live Server, or upload the complete folder to hosting with HTTPS. Keep the `bible-books` and `assets` folders beside the HTML files.

## Song lyrics and Bible verse publishing
The Google Form and spreadsheet were created by running `createEGMContentForm()` in Google Apps Script.

### One-time connection
1. Open the Google Spreadsheet created by the script.
2. Check that the `Content` tab has these exact headings in row 1: `Type | Title | Body | Reference`.
3. Submit a test song and a test verse using the Form RESPONDER link from the Apps Script execution log. Confirm each submission appears as a new row in `Content`.
4. In Google Sheets, choose File → Share → Publish to web.
5. Select only the `Content` tab and choose CSV format. Publish it.
6. The published CSV URL supplied by EGM has already been entered in `script.js` as `CONTENT_CSV_URL`. If the sheet is republished with a different URL, replace it there.
7. Upload the complete updated website folder, including `script.js`, to hosting.

After this one-time connection, the authorised content manager adds each new song or verse by submitting the Google Form. The website reads the published sheet when a visitor opens/reloads the page.

### Important link and access security
- The URL ending in `/edit` that was shared in chat is the FORM EDIT LINK. It is for the form owner/administrator. Do not place it on the public website and do not share it with visitors.
- Use the FORM RESPONDER LINK shown in Apps Script's Execution log for the person who enters songs/verses.
- Restrict the Form's responder access to the one authorised content manager's Google account, if the form's sharing settings allow it. Keep form editor access limited to the administrator.
- Publishing the `Content` tab as CSV makes its contents publicly readable. Do not store private or personal information in it.
- The form link is deliberately not exposed on the public website. The content manager should bookmark the responder link privately.

## Bible reader notes
- The interactive reader includes all 66 books and the standard chapter counts.
- Verse text was extracted from the supplied Sathyavedapusthakam 1910 PDF. PDF text extraction can preserve line-break or character-spacing artifacts from the source. The reader includes a link to the original PDF so readers can compare the source if needed.
- The Bible PDF is also included in `assets/` for reference and fallback.

## Before going live
- Confirm +91 96059 37922 is WhatsApp-enabled. The site also displays +91 97470 34525 and +91 96458 31197.
- Confirm course names, duration, fees, eligibility, recognition/accreditation and current intake. These have not been invented.
- Confirm the trust registration wording and phone details.
- Replace the sample hero background image with an approved EGM photograph if available.
- Ensure you have permission to publish all song lyrics.
- Test on desktop and mobile and enable HTTPS on hosting.
