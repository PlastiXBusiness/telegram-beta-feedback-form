const SHEET_NAME = 'Feedback';

function doOptions() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const spreadsheet = SpreadsheetApp.openById('1OkDvYiZROUQtn_i57Pv585lww4Y9A5kUK-KsUuv3o74');
    const sheet = getOrCreateSheet_(spreadsheet, SHEET_NAME);
    const payload = JSON.parse(e.postData.contents || '{}');

    sheet.appendRow([
      new Date(),
      payload.eventName || '',
      payload.issueTitle || '',
      payload.issueType || '',
      payload.userPrompt || '',
      payload.botResponse || '',
      payload.expectedBehavior || '',
      payload.impactLevel || '',
      payload.consent || '',
      payload.userAgent || ''
    ]);

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({
      ok: false,
      error: error && error.message ? error.message : 'Unexpected error'
    });
  }
}

function getOrCreateSheet_(spreadsheet, name) {
  let sheet = spreadsheet.getSheetByName(name);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
    sheet.appendRow([
      'timestamp',
      'eventName',
      'issueTitle',
      'issueType',
      'userPrompt',
      'botResponse',
      'expectedBehavior',
      'impactLevel',
      'consent',
      'userAgent'
    ]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
