/**
 * Heart of the City — contact form backend.
 * Goes in the private "HOTC Website Inbox" sheet. The newsletter does not use this: it posts
 * straight to MailerLite (see NEWSLETTER_ENDPOINT in js/main.js).
 *
 * Setup:
 * 1. Create a Google Sheet named "HOTC Website Inbox" with a tab named "Contact". Keep it private.
 * 2. Extensions > Apps Script, paste this file, save.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *    Approve the permissions prompt (it needs the sheet and permission to send email).
 * 4. Copy the web app URL into FORM_ENDPOINT at the top of js/main.js.
 * 5. Send a test message from the site and check the email and the new row.
 *
 * Handoff: a web app runs as whoever deployed it, and emails are sent from that account.
 * After ownership of this sheet moves to the center, someone signed in as the center must
 * deploy it again (step 3) and the new URL must go into FORM_ENDPOINT.
 * Any change to this file also needs Deploy > Manage deployments > Edit > New version.
 */
const NOTIFY_EMAIL = "yourrecipe4healing@gmail.com";

// Flood limits. Gmail accounts can send about 100 script emails a day, so stop well short of that.
// Past MAX_EMAILS, messages are still saved in the sheet. Past MAX_ROWS, they are dropped until tomorrow.
const MAX_EMAILS = 60;
const MAX_ROWS = 300;

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.form !== "contact" || p.website) return reply("ignored"); // "website" is hidden: only bots fill it

  // Never trust the browser's checks: anyone can post here directly.
  const name = oneLine(p.name, 100) || "(no name)";
  const email = oneLine(p.email, 254);
  const phone = oneLine(p.phone, 40);
  const interest = oneLine(p.interest, 60);
  const message = clean(p.message, 5000);
  if (!message || !/^[^\s@,;<>"]+@[^\s@,;<>"]+$/.test(email)) return reply("ignored");

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let count;
  try {
    count = countToday();
    if (count > MAX_ROWS) return reply("busy");
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName("Contact") || book.insertSheet("Contact");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received", "Name", "Email", "Phone", "Interested in", "Message"]);
    }
    sheet.appendRow([new Date()].concat([name, email, phone, interest, message].map(asText)));
  } finally {
    lock.releaseLock();
  }
  if (count > MAX_EMAILS) return reply("ok");

  const mail = {
    to: NOTIFY_EMAIL,
    subject: "Website message from " + name,
    body: [
      "Someone sent a message through the Contact page on the Heart of the City website.",
      "Reply to this email to answer them directly. Be careful with links from people you don't know.",
      "",
      "Name: " + name,
      "Email: " + email,
      "Phone: " + (phone || "-"),
      "Interested in: " + (interest || "-"),
      "",
      message,
      "",
      "Every message is also saved in the \"HOTC Website Inbox\" Google Sheet.",
      count === MAX_EMAILS ? "\nUnusually many messages today. Any more will only be in the Sheet until tomorrow." : "",
    ].join("\n"),
  };
  // The message is already saved, so an email problem must not lose it.
  try {
    MailApp.sendEmail(Object.assign({ replyTo: email }, mail));
  } catch (err) {
    console.warn("Could not send with reply-to, trying without", err);
    try { MailApp.sendEmail(mail); } catch (err2) { console.error("Email not sent; the message is in the sheet", err2); }
  }
  return reply("ok");
}

const reply = (text) => ContentService.createTextOutput(text);

// Drops invisible control characters (keeps line breaks and tabs) and cuts to a sensible length.
function clean(value, max) {
  return String(value || "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, max);
}
const oneLine = (value, max) => clean(String(value || "").replace(/\s+/g, " "), max);

// SECURITY: without the leading apostrophe, Sheets runs text like =IMPORTXML(...) as a formula, which
// could send other people's messages to a stranger. The apostrophe means "plain text" and isn't shown.
const asText = (value) => "'" + value;

// How many messages have come in today, including this one.
function countToday() {
  const props = PropertiesService.getScriptProperties();
  const today = new Date().toDateString();
  const [day, n] = (props.getProperty("daily") || "").split("|");
  const count = (day === today ? Number(n) : 0) + 1;
  props.setProperty("daily", today + "|" + count);
  return count;
}
