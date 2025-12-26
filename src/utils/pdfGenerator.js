import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Generates a PDF from a DOM element.
 * @param {HTMLElement} element - The DOM element to render.
 * @returns {Promise<string>} - A promise that resolves to a Blob URL of the generated PDF.
 */
export const generateResumePDF = async (element) => {
    if (!element) {
        throw new Error('Element not found');
    }

    try {
        // High scale for better quality
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            windowWidth: element.scrollWidth,
            windowHeight: element.scrollHeight
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);

        // Watermark removed as per user request for clean output regardless of plan
        /*
        const plan = localStorage.getItem('plan') || 'free';
        if (plan === 'free') {
             // Logic removed
        }
        */

        return pdf.output('bloburl');
    } catch (error) {
        console.error('Error generating PDF:', error);
        throw error;
    }
};
