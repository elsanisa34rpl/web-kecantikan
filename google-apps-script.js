/**
 * Beauty Guide - Google Apps Script
 * 
 * CARA SETUP:
 * 1. Buka spreadsheet kamu di Google Sheets
 * 2. Ambil ID dari URL: docs.google.com/spreadsheets/d/[INI_ID_NYA]/edit
 * 3. Tempel ID tersebut ke variabel SPREADSHEET_ID di bawah
 * 4. Di Apps Script editor: Deploy > New deployment > Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy URL deployment ke APPS_SCRIPT_URL di script.js
 */

// ⚠️ GANTI dengan ID spreadsheet kamu (bukan URL Apps Script!)
// Contoh ID: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
const SPREADSHEET_ID = '1fo7FJ1qtMM_8Tm1aMy5YqpykDpNgvAhSkMAYTqbsRDs';
const SHEET_NAME = 'Sheet1';

// Menangani GET request — dipakai untuk JSONP dari website
function doGet(e) {
  var callback = e.parameter.callback || 'callback';

  // Kalau ada data (nama & jenis_kulit), simpan ke sheet
  if (e.parameter.nama && e.parameter.jenis_kulit) {
    try {
      var sheet = getOrCreateSheet();
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['No', 'Nama', 'Jenis Kulit', 'Masalah Kulit', 'Waktu Daftar']);
        sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#f9a8d4');
      }
      var no = sheet.getLastRow();
      sheet.appendRow([
        no,
        e.parameter.nama        || '',
        e.parameter.jenis_kulit || '',
        e.parameter.concern     || '-',
        e.parameter.timestamp   || new Date().toISOString()
      ]);
      var result = callback + '(' + JSON.stringify({ status: 'success' }) + ')';
      return ContentService.createTextOutput(result).setMimeType(ContentService.MimeType.JAVASCRIPT);
    } catch (err) {
      var errResult = callback + '(' + JSON.stringify({ status: 'error', message: err.toString() }) + ')';
      return ContentService.createTextOutput(errResult).setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
  }

  // Akses langsung tanpa data — cek status API
  var check = callback + '(' + JSON.stringify({ status: 'ok', message: 'Beauty Guide API aktif ✅' }) + ')';
  return ContentService.createTextOutput(check).setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function doPost(e) {
  try {
    // Baca dari form fields (URLSearchParams)
    const data = e.parameter;

    const sheet = getOrCreateSheet();

    // Buat header jika sheet kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['No', 'Nama', 'Jenis Kulit', 'Masalah Kulit', 'Waktu Daftar']);
      sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#f9a8d4');
    }

    const no = sheet.getLastRow(); // nomor urut otomatis
    sheet.appendRow([
      no,
      data.nama        || '',
      data.jenis_kulit || '',
      data.concern     || '-',
      data.timestamp   || new Date().toISOString()
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Data berhasil disimpan' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  return sheet;
}

// Jalankan fungsi ini dari editor untuk test tanpa buka website
function testDoPost() {
  const mockEvent = {
    postData: {
      contents: JSON.stringify({
        nama: 'Siti Test',
        jenis_kulit: 'berminyak',
        concern: 'jerawat',
        timestamp: new Date().toISOString()
      })
    }
  };
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}
