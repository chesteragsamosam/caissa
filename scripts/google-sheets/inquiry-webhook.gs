/**
 * Quote-form webhook for the portfolio site.
 *
 * Paste this into Extensions > Apps Script of the Google Sheet that should
 * collect inquiries, then follow scripts/google-sheets/README.md.
 *
 * The Cloudflare Worker POSTs { secret, inquiry } here. Each inquiry becomes a
 * row in the "Inquiries" tab, and you get an email with the details.
 */

// Set these in Project Settings > Script properties:
//   WEBHOOK_SECRET  the same value as the Worker's SHEETS_WEBHOOK_SECRET
//   NOTIFY_EMAIL    where new-inquiry emails go (optional; defaults to you)
//   SHEET_ID        the sheet to write to. Required if this script was created at
//                   script.google.com instead of from the sheet's Extensions menu.
var SHEET_NAME = 'Inquiries'
var COLUMNS = ['Received', 'Name', 'Email', 'Business', 'Business type', 'Website', 'Interested in', 'Timeline', 'Message', 'Page', 'Status']

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}')
    var props = PropertiesService.getScriptProperties()
    var expected = props.getProperty('WEBHOOK_SECRET')

    if (!expected || body.secret !== expected) {
      return respond({ ok: false, error: 'unauthorized' })
    }

    var q = body.inquiry || {}
    var sheet = getSheet(props.getProperty('SHEET_ID'))
    sheet.appendRow([
      new Date(),
      clean(q.name),
      clean(q.email),
      clean(q.business),
      clean(q.businessType),
      clean(q.website),
      clean(q.interest),
      clean(q.timeline),
      clean(q.message),
      clean(q.page),
      'New',
    ])

    notify(q, props.getProperty('NOTIFY_EMAIL') || Session.getEffectiveUser().getEmail())
    return respond({ ok: true })
  }
  catch (error) {
    return respond({ ok: false, error: String(error) })
  }
}

function getSheet(id) {
  var book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet()
  if (!book) throw new Error('No spreadsheet: set SHEET_ID in Script properties')
  var sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold')
  }
  return sheet
}

/** Stops a submitted value starting with = + - @ from running as a formula. */
function clean(value) {
  var text = String(value == null ? '' : value)
  return /^[=+\-@]/.test(text) ? "'" + text : text
}

function notify(q, to) {
  if (!to) return
  var subject = 'New inquiry: ' + (q.business || q.name || 'website') + (q.interest ? ' (' + q.interest + ')' : '')
  var lines = [
    'Name: ' + (q.name || ''),
    'Email: ' + (q.email || ''),
    'Business: ' + (q.business || '') + (q.businessType ? ' (' + q.businessType + ')' : ''),
    'Website: ' + (q.website || ''),
    'Interested in: ' + (q.interest || ''),
    'Timeline: ' + (q.timeline || ''),
    'Sent from: ' + (q.page || ''),
    '',
    q.message || '',
  ]
  MailApp.sendEmail({ to: to, subject: subject, body: lines.join('\n'), replyTo: q.email || undefined })
}

function respond(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON)
}
