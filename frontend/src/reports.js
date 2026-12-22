import ExcelJS from "exceljs";
export async function download(rows, format) {
  const wb = new ExcelJS.Workbook(),
    sheet = wb.addWorksheet("Report");
  sheet.columns = Object.keys(rows[0]).map((key) => ({
    header: key,
    key,
    width: 24,
  }));
  for (const row of rows)
    sheet.addRow(
      Object.fromEntries(
        Object.entries(row).map(([k, v]) => [
          k,
          typeof v === "string" && /^[=+@-]/.test(v) ? "'" + v : v,
        ]),
      ),
    );
  if (format === "pdf") {
    const response = await fetch("/api/admin/report", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Artmart": "1" },
      body: JSON.stringify({ rows }),
    });
    if (!response.ok) throw Error("Report unavailable");
    return response.blob();
  }
  return new Blob([await wb[format].writeBuffer()]);
}
