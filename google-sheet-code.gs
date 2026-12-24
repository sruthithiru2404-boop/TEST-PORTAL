// Google Sheet > Extensions > Apps Script: paste this, then Deploy > New deployment > Web app
var HEAD = ['id','name','sub','score','total','pct','date'];
function sheet_() {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getLastRow() === 0) s.appendRow(HEAD);
  return s;
}
function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1).map(function (r) {
    var o = {}; HEAD.forEach(function (h, i) { o[h] = r[i]; }); return o;
  });
  return ContentService.createTextOutput(JSON.stringify(rows)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var d = JSON.parse(e.postData.contents), s = sheet_();
  var dup = s.getDataRange().getValues().some(function (r) { return String(r[0]) === String(d.id) && r[6] === d.date; });
  if (!dup) s.appendRow(HEAD.map(function (h) { return d[h]; }));
  lock.releaseLock();
  return ContentService.createTextOutput('ok');
}
