import PDFDocument from "pdfkit";
import path from "path";

export async function generateInvoicePDF(invoice, patient) {
  return new Promise((resolve, reject) => {
    try {
      // ✅ Load fonts first
      const fontRegular = path.join(process.cwd(), "public", "fonts", "Roboto-Regular.ttf");
      const fontBold = path.join(process.cwd(), "public", "fonts", "Roboto-Bold.ttf");

      const doc = new PDFDocument({
        margin: 50,
        size: "A4",
        font: fontRegular, // ✅ prevent Helvetica fallback
      });

      // Buffers
      let buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => resolve(Buffer.concat(buffers)));

      // Register fonts
      doc.registerFont("Regular", fontRegular);
      doc.registerFont("Bold", fontBold);

      // Use custom font explicitly
      doc.font("Bold").fontSize(20).text("Manglam EyeCare Clinic", { align: "center" });
      doc.moveDown(0.5);
      doc.font("Regular").fontSize(10).text("123 Main Street, Meja, Prayagraj", { align: "center" });
      doc.text("Phone: +91-9876543210 | Email: contact@manglameyecare.com", { align: "center" });
      doc.moveDown(1);
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();

   // ======================
// ======================
// PATIENT DETAILS
// ======================

doc.moveDown(0.8);

const leftX = 50;
const rightX = 380;
const labelWidth = 50; // consistent label column width
const lineHeight = 16;

// Helper function: label + value
function drawField(label, value, x, y) {
  doc.font("Bold").fontSize(10).text(label, x, y, { width: labelWidth, align: "left" });
  doc.font("Regular").fontSize(10).text(value || "-", x + labelWidth + 5, y);
}

// Patient ID & Name (one row, two columns)
let y = doc.y;
drawField("Patient ID:", patient.patientId, leftX, y);
drawField("Name:", `${patient.firstName} ${patient.lastName}`, rightX, y);
y += lineHeight;

// Age & Gender
drawField("Age:", patient.age, leftX, y);
drawField("Gender:", patient.gender, rightX, y);
y += lineHeight;

// Contact & Doctor
drawField("Contact:", patient.contactNumber, leftX, y);
drawField("Doctor:", invoice.doctor, rightX, y);

doc.moveDown(2);



      // ======================
      // ITEMS TABLE
      // ======================
      

      const tableTop = doc.y;
      const itemX = [50, 250, 320, 390, 460]; // column positions

      // Table headers
      doc.font("Bold").fontSize(10);
      doc.text("Description", itemX[0], tableTop);
      doc.text("Qty", itemX[1], tableTop);
      doc.text("Price", itemX[2], tableTop);
      doc.text("Discount", itemX[3], tableTop);
      doc.text("Amount", itemX[4], tableTop);
      doc.moveDown(0.5);
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();

      // Table rows
      let t = doc.y + 5;
      doc.font("Regular").fontSize(10);
      invoice.items.forEach((item, i) => {
        const amount = (item.quantity * item.amount) - (item.discount || 0);
        doc.text(item.description, itemX[0], t);
        doc.text(item.quantity.toString(), itemX[1], t);
        doc.text(`₹${item.amount}`, itemX[2], t);
        doc.text(`₹${item.discount || 0}`, itemX[3], t);
        doc.text(`₹${amount}`, itemX[4], t);
        t += 20;
      });

      doc.moveTo(50, t).lineTo(550, t).stroke();

     // ======================
// ======================
// SUMMARY (aligned)
// ======================
doc.moveDown(1);

// Layout constants
const rightEdge = 520;          // right bound of the page content (same as your lineTo)
const valueBoxWidth = 120;      // fixed width for value column (right-aligned)
const labelX = 380;             // where labels start
const rowH = 16;                // row height
let s = doc.y;                  // start y for the first row

function summaryRow(label, value, options = {}) {
  const { valueBold = false } = options;

  // Label (left side of summary block)
  doc.font("Bold").fontSize(10).text(label, labelX, s);

  // Value (right-aligned to rightEdge within a fixed box)
  doc.font(valueBold ? "Bold" : "Regular")
    .fontSize(10)
    .text(value, rightEdge - valueBoxWidth, s, {
      width: valueBoxWidth,
      align: "right",
    });

  s += rowH; // advance to next row
}

// Compute totals
const subtotal = invoice.items.reduce(
  (sum, i) => sum + (i.quantity * i.amount) - (i.discount || 0),
  0
);
const tax = subtotal * 0.05; // 5% GST (example)
const total = subtotal + tax;

// Draw rows (perfectly aligned)
summaryRow("Subtotal:", `₹${subtotal.toFixed(2)}`);
summaryRow("Tax (5%):", `₹${tax.toFixed(2)}`);
summaryRow("Total:", `₹${total.toFixed(2)}`, { valueBold: true });
summaryRow("Payment Method:", (invoice.paymentMethod || "").toUpperCase());
summaryRow("Status:", invoice.paid ? "PAID" : "UNPAID");

// Ensure doc.y continues below the summary block
doc.y = s + 6;

      // ======================
// ======================
// FOOTER FUNCTION
// ======================
function addFooter(doc) {
  const pageHeight = doc.page.height;
  const bottomMargin = 30; // distance from bottom
  const footerY = pageHeight - bottomMargin;

  doc.font("Regular").fontSize(9).fillColor("black");
  doc.text("Thank you for choosing Manglam EyeCare Clinic.", 0, footerY, {
    align: "center",
    width: doc.page.width
  });
  doc.text("Get well soon!", {
    align: "center",
    width: doc.page.width
  });
}

// ✅ Draw footer at the end (won’t push content down)
addFooter(doc);

// ✅ Repeat footer on every new page
doc.on("pageAdded", () => {
  addFooter(doc);
});


      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}