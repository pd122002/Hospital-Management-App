import { generateInvoicePDF } from "@/lib/pdfGenerator";
import Billing from "@/models/Billing";
import Patient from "@/models/Patient";
import { connectDB } from "@/lib/db";

export async function GET(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    const invoice = await Billing.findById(id).lean();
    if (!invoice) {
      return new Response(JSON.stringify({ error: "Invoice not found" }), { status: 404 });
    }

    const patient = await Patient.findOne({patientId:invoice.patientId}).lean();

    const pdfBuffer = await generateInvoicePDF(invoice, patient);

    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline; filename=invoice.pdf", // ✅ open in browser print preview
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "PDF Generation failed", details: err.message }), {
      status: 500,
    });
  }
}
