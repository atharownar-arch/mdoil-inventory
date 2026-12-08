/**
 * أثر للخدمات الإعلانية — جرد مواد الدعاية لشركة MD Oil
 * يربط الموقع بجدول Google Sheets: كل تعديل من العميل يُكتب هنا مباشرة.
 * الصق هذا الكود في: Extensions ▸ Apps Script داخل جدول Google الخاص بك.
 */
const SHEET_NAME = 'جرد مواد الدعاية';
const ITEMS = [
  ['letterhead','ورق رسمي'],['envelope','أظرف مراسلات'],['folder','فولدرات'],['brochure','مطوية تعريف بالشركة'],
  ['cards','كروت ورقية'],['rollup','رول أب'],['flags','أعلام شراعية'],['cap','قبعات'],['tshirt','تيشيرتات'],
  ['vest','سديري'],['pens','أقلام'],['notebook','مذكرات حلزونية'],['keychain','ميدالية مفاتيح'],['notebox','ورّاقة'],
  ['calendar','تقويم سنوي'],['mousepad','ماوس باد'],['giftbox','هدايا دعائية للمعارض'],['freshener','معطر سيارة'],
  ['towel','فوطة سيارة'],['mug','كوب قهوة'],['sunshade','مظلة سيارة'],
  ['tissue','علبة مناديل']
];
// الأعمدة: A م | B العنصر | C متوفر/غير متوفر | D العدد | E أقل كمية | F حالة المخزون | G ملاحظات | H آخر تعديل بواسطة | I وقت آخر تعديل | J المفتاح
const HEAD = ['م','العنصر','متوفر / غير متوفر','العدد','أقل كمية','حالة المخزون','ملاحظات','آخر تعديل بواسطة','وقت آخر تعديل','key'];

/** شغّل هذه الدالة مرة واحدة لتجهيز الجدول (أو تُشغَّل تلقائياً أول مرة). */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() > 1) return sh;
  sh.setRightToLeft(true);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#0B4D3B').setFontColor('#ffffff').setHorizontalAlignment('center');
  const rows = ITEMS.map(([k, t], i) => {
    const r = i + 2;
    return [i + 1, t, '', '', '',
      `=IF(AND(C${r}="",D${r}=""),"",IF(OR(C${r}="غير متوفر",N(D${r})=0),"غير متوفر – اطلب",IF(AND(E${r}<>"",D${r}<=E${r}),"منخفض – اطلب","كافٍ")))`,
      '', '', '', k];
  });
  sh.getRange(2, 1, rows.length, HEAD.length).setValues(rows);
  const last = ITEMS.length + 1;
  sh.getRange(`C2:C${last}`).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['متوفر', 'غير متوفر'], true).setAllowInvalid(false).build());
  sh.getRange(`C2:E${last}`).setBackground('#FFF8DC');
  const f = sh.getRange(`F2:F${last}`);
  sh.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('كافٍ').setBackground('#C9F2D9').setFontColor('#0B6B3A').setRanges([f]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('منخفض – اطلب').setBackground('#FFE9A8').setFontColor('#8A5A00').setRanges([f]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('غير متوفر – اطلب').setBackground('#FFD0D0').setFontColor('#A31919').setRanges([f]).build()
  ]);
  sh.getRange(`I2:I${last}`).setNumberFormat('yyyy-mm-dd hh:mm');
  sh.hideColumns(10);
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, 1, 40); sh.setColumnWidths(2, 1, 170); sh.setColumnWidths(3, 6, 120); sh.setColumnWidths(7, 1, 220);
  return sh;
}

function statusFormula_(r) {
  return `=IF(AND(C${r}="",D${r}=""),"",IF(OR(C${r}="غير متوفر",N(D${r})=0),"غير متوفر – اطلب",IF(AND(E${r}<>"",D${r}<=E${r}),"منخفض – اطلب","كافٍ")))`;
}

/** يضيف تلقائياً أي عنصر جديد في القائمة غير موجود في الجدول */
function ensureItems_(sh) {
  const last = sh.getLastRow();
  const keys = last > 1 ? sh.getRange(2, 10, last - 1, 1).getValues().map(r => String(r[0])) : [];
  let r = last;
  ITEMS.forEach(([k, t]) => {
    if (keys.indexOf(k) >= 0) return;
    r++;
    sh.getRange(r, 1, 1, HEAD.length).setValues([[r - 1, t, '', '', '', statusFormula_(r), '', '', '', k]]);
    sh.getRange(r, 3).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['متوفر', 'غير متوفر'], true).setAllowInvalid(false).build());
    sh.getRange(r, 3, 1, 3).setBackground('#FFF8DC');
    sh.getRange(r, 9).setNumberFormat('yyyy-mm-dd hh:mm');
  });
  if (r > last) {
    const f = sh.getRange(2, 6, r - 1, 1);
    sh.setConditionalFormatRules([
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('كافٍ').setBackground('#C9F2D9').setFontColor('#0B6B3A').setRanges([f]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('منخفض – اطلب').setBackground('#FFE9A8').setFontColor('#8A5A00').setRanges([f]).build(),
      SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('غير متوفر – اطلب').setBackground('#FFD0D0').setFontColor('#A31919').setRanges([f]).build()
    ]);
  }
  return sh;
}

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME) || setup();
  return ensureItems_(sh);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function numOrNull_(v) { return (v === '' || v === null || v === undefined || isNaN(Number(v))) ? null : Number(v); }

/** قراءة كل العناصر (يستخدمها الموقع كل بضع ثوانٍ) */
function doGet() {
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  if (n < 1) return json_({ ok: true, items: [] });
  const vals = sh.getRange(2, 1, n, HEAD.length).getValues();
  const items = vals.filter(r => r[9]).map(r => ({
    key: String(r[9]),
    avail: r[2] === 'متوفر' || r[2] === 'غير متوفر' ? r[2] : '',
    qty: numOrNull_(r[3]),
    min: numOrNull_(r[4]),
    note: String(r[6] || ''),
    by: String(r[7] || ''),
    at: r[8] instanceof Date ? r[8].getTime() : 0
  }));
  return json_({ ok: true, items });
}

/** حفظ تعديل عنصر واحد من الموقع */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const sh = sheet_();
    const keys = sh.getRange(2, 10, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(r => String(r[0]));
    const i = keys.indexOf(String(d.key));
    if (i < 0) return json_({ ok: false, error: 'unknown item' });
    const r = i + 2;
    const avail = d.avail === 'متوفر' || d.avail === 'غير متوفر' ? d.avail : '';
    const qty = numOrNull_(d.qty), min = numOrNull_(d.min);
    sh.getRange(r, 3, 1, 3).setValues([[avail, qty === null ? '' : Math.max(0, Math.round(qty)), min === null ? '' : Math.max(0, Math.round(min))]]);
    sh.getRange(r, 7, 1, 3).setValues([[String(d.note || '').slice(0, 500), String(d.by || '').slice(0, 60), new Date()]]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
