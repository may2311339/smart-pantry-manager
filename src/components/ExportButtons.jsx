import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExportButtons({ items }) {

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Smart Pantry Manager Report", 14, 20);

    const rows = items.map((item) => [
      item.name,
      item.category || "General",
      item.expiry,
    ]);

    autoTable(doc, {
      head: [["Item", "Category", "Expiry"]],
      body: rows,
      startY: 30,
    });

    doc.save("Pantry_Report.pdf");
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(items);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Pantry Items"
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(file, "Pantry_Report.xlsx");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        margin: "25px 0",
      }}
    >
      <button onClick={exportPDF}>
        📄 Export PDF
      </button>

      <button onClick={exportExcel}>
        📊 Export Excel
      </button>
    </div>
  );
}

export default ExportButtons;