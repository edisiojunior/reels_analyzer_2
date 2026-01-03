import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

/**
 * Generates a unique Report ID and Hash for the PDF signature
 */
const generateMetadata = () => {
  const date = new Date();
  const dateStr = date.toLocaleDateString('pt-BR');
  const timeStr = date.toLocaleTimeString('pt-BR');
  const reportId = `REL-${Math.floor(Math.random() * 100000).toString().padStart(6, '0')}`;
  
  // Simple mock hash generation
  const chars = 'ABCDEF0123456789';
  let hash = '0x';
  for (let i = 0; i < 16; i++) {
    hash += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return { dateStr, timeStr, reportId, hash };
};

export const generatePDF = async (elementId: string): Promise<void> => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error("Element not found");
  }

  // Generate metadata
  const { dateStr, timeStr, reportId, hash } = generateMetadata();
  const signatureText = `REEL ANALYZER REPORT  |  ID: ${reportId}  |  GENERATED: ${dateStr} ${timeStr}  |  VERIFICATION: ${hash}`;

  try {
    // 1. Capture the DOM element
    // We use a high scale for better quality
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#000000', // Ensure dark background is captured
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    
    // 2. Setup PDF
    // A4 size: 210mm x 297mm
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // 3. Add pages
    // If the content is taller than one page, we split it
    let page = 1;

    while (heightLeft >= 0) {
      // Add the dashboard image
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      
      // Add the Side Signature
      // We set text color to white/grey to be visible on the dark background
      pdf.setTextColor(150, 150, 150);
      pdf.setFontSize(8);
      
      // Rotate context to write on the side margin
      // 90 degrees rotation
      pdf.text(signatureText, pdfWidth - 10, pdfHeight - 10, {
        angle: 90,
        align: 'left'
      });

      // Add Page Number
      pdf.text(`Page ${page}`, pdfWidth - 15, pdfHeight - 5, { align: 'right' });

      heightLeft -= pdfHeight;
      position -= pdfHeight;

      // If there is more content, add a new page
      if (heightLeft >= 0) {
        pdf.addPage();
        page++;
      }
    }

    // 4. Save
    pdf.save(`ReelAnalyzer_${reportId}.pdf`);

  } catch (error) {
    console.error("PDF Generation failed:", error);
    throw error;
  }
};