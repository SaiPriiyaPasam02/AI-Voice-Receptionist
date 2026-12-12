// Configure OUTPUT_ID in Script Properties before deployment.
// Run setup once from the spreadsheet-bound Apps Script editor.
function setup() {
  const props = PropertiesService.getScriptProperties();
  props.setProperty("SHEET_ID", SpreadsheetApp.getActiveSpreadsheet().getId());
  if (!props.getProperty("WEBHOOK_TOKEN")) {
    props.setProperty("WEBHOOK_TOKEN", Utilities.getUuid() + Utilities.getUuid());
  }
}

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty("WEBHOOK_TOKEN");
  if (!token || e?.parameter?.token !== token) {
    return respond({ success: false, error: "Unauthorized" });
  }

  const lock = LockService.getScriptLock();
  try {
    if (!e?.postData?.contents) {
      return respond({ success: false, error: "Missing request body" });
    }
    const body = JSON.parse(e.postData.contents);
    const msg = body?.message || {};
    if (msg.type !== "end-of-call-report") {
      return respond({ success: true, ignored: true });
    }

    const callId = msg.call?.id;
    if (typeof callId !== "string" || !callId.trim()) {
      return respond({ success: false, error: "Missing or invalid call ID" });
    }

    const outputId = props.getProperty("OUTPUT_ID");
    const sheetId = props.getProperty("SHEET_ID");
    if (!outputId || !sheetId) throw new Error("Missing configuration");
    const data = msg.artifact?.structuredOutputs?.[outputId]?.result || {};
    const sheet = SpreadsheetApp.openById(sheetId).getSheetByName("Appointments");
    if (!sheet) throw new Error("Appointments sheet not found");

    lock.waitLock(10000);
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existing = sheet.getRange(2, 1, lastRow - 1, 1)
        .createTextFinder(callId).matchEntireCell(true).findNext();
      if (existing) return respond({ success: true, duplicate: true });
    }

    const start = msg.startedAt || msg.call?.startedAt;
    const end = msg.endedAt || msg.call?.endedAt;
    const startDate = start ? new Date(start) : null;
    const endDate = end ? new Date(end) : null;
    const validStart = startDate && Number.isFinite(startDate.getTime());
    const validEnd = endDate && Number.isFinite(endDate.getTime());
    const duration = validStart && validEnd
      ? Math.max(0, Math.round((endDate - startDate) / 1000))
      : "";

    // Prevent spreadsheet formula injection.
    const safe = value => {
      if (typeof value !== "string") return value ?? "";
      return /^\s*[=+\-@]/.test(value) ? "'" + value : value;
    };

    sheet.appendRow([
      safe(callId),
      validStart ? startDate : new Date(),
      safe(data.patient_name),
      safe(data.appointment_type),
      safe(data.preferred_date),
      safe(data.preferred_time),
      safe(data.appointment_request_confirmed),
      safe(data.follow_up_required),
      safe(data.call_outcome),
      safe(data.call_summary),
      duration,
      safe(msg.cost)
    ]);
    SpreadsheetApp.flush();
    return respond({ success: true });
  } catch (error) {
    return respond({ success: false, error: "Unable to process call report" });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function respond(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
