# Grace & Treasure mailing list setup

This companion turns a private Google Sheet into the subscriber list and uses
Shelby's Google account to send confirmations and campaigns.

## One-time connection

1. Visit `script.google.com` while signed into Shelby's sending account and
   create a new standalone Apps Script project.
2. Replace the editor contents with `Code.gs` from this folder.
3. Save, then run `setupGraceAndTreasureMailingList` once and approve Google's
   requested permissions.
4. The setup creates a private **Grace & Treasure Mailing List** spreadsheet in
   Shelby's Drive. Open it and set `REPLY_TO`, `POSTAL_ADDRESS`, and `WEBSITE`
   in the **Settings** tab.
5. In Apps Script, choose **Deploy → New deployment → Web app**. Execute as
   yourself and allow anyone to access it. Copy the `/exec` URL.
6. Add that URL to the website's `NEXT_PUBLIC_MAILING_LIST_ENDPOINT` setting,
   then republish the site.
7. Run `installDailyResumeTrigger` once if campaigns should automatically
   continue on later days when Gmail's daily allowance is exhausted.

## Sending a newsletter

Add one row to the **Campaigns** tab:

- **ID:** leave blank; it is generated automatically.
- **Subject:** the email subject.
- **HTML Body:** the message. Basic HTML is supported.
- **Status:** enter `READY` only after the message has been reviewed.

Use `{{first_name}}` for the subscriber's first name. An unsubscribe link and
the physical postal address are added automatically. Choose **Grace & Treasure
Email → Send or resume ready campaign**. The script sends individual messages,
respects the remaining daily Gmail allowance, and records progress.

Test the complete signup, confirmation, campaign, and unsubscribe flow with a
personal test address before sharing the public form.
