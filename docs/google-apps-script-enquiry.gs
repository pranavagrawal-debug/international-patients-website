/**
 * Enquiry receiver for the True Artis website (Google Sheets + Google Drive).
 * Every enquiry becomes a row in the sheet; photos are saved in a Drive folder
 * and linked from the row.
 *
 * Setup (5 minutes):
 *  1. Create a Google Sheet, e.g. "International enquiries".
 *  2. In the sheet: Extensions → Apps Script. Paste this whole file, then Save.
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy, allow access, and copy the Web app URL.
 *  4. In Vercel → Project → Settings → Environment Variables, add
 *       LEAD_WEBHOOK_URL = <the Web app URL>
 *     then redeploy.
 *  Photos go into a Drive folder called "Website enquiry photos" (created automatically, private to you).
 */
var FOLDER_NAME = 'Website enquiry photos';

function doPost(e) {
  var lead = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received', 'Name', 'Phone / WhatsApp', 'Email', 'Country', 'Treatment', 'Language',
                     'Requirements', 'Photos', 'Source', 'Page', 'Gender', 'Heard about True Artis']);
  }

  var links = [];
  if (lead.photos && lead.photos.length) {
    var it = DriveApp.getFoldersByName(FOLDER_NAME);
    var root = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
    var folder = root.createFolder(new Date().toISOString().slice(0, 10) + ' – ' + (lead.name || 'Patient') + ' – ' + (lead.phone || ''));
    lead.photos.forEach(function (p) {
      var blob = Utilities.newBlob(Utilities.base64Decode(p.base64), p.mime, p.filename);
      links.push(folder.createFile(blob).getUrl());
    });
    links.unshift(folder.getUrl());
  }

  sheet.appendRow([new Date(), lead.name, "'" + (lead.phone || ''), lead.email, lead.country, lead.treatment,
                   lead.language, lead.message, links.join('\n'), lead.source, lead.page, lead.gender, lead.heard_from]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
