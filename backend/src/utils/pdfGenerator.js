const PDFDocument = require('pdfkit');

const generateTicketPDF = (booking) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A5', margin: 40 });
    const chunks = [];

    doc.on('data', chunk => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Header
    doc.fontSize(20).font('Helvetica-Bold').text('FLIGHT TICKET', { align: 'center' });
    doc.moveDown();

    // PNR
    doc.fontSize(14).font('Helvetica-Bold').text('PNR: ', { continued: true });
    doc.font('Helvetica').text(booking.pnr);
    doc.moveDown();

    // Divider
    doc.moveTo(40, doc.y).lineTo(360, doc.y).stroke();
    doc.moveDown();

    // Flight Details
    doc.fontSize(12).font('Helvetica-Bold').text('Flight Details');
    doc.font('Helvetica');
    doc.text(`Airline: ${booking.airline}`);
    doc.text(`Route: ${booking.route}`);
    doc.text(`Date: ${new Date(booking.bookingDate).toLocaleDateString('en-IN')}`);
    doc.moveDown();

    // Passenger Details
    doc.font('Helvetica-Bold').text('Passenger Details');
    doc.font('Helvetica');
    doc.text(`Name: ${booking.passengerName}`);
    doc.text(`Email: ${booking.passengerEmail}`);
    doc.text(`Phone: ${booking.passengerPhone}`);
    doc.moveDown();

    // Price Details
    doc.font('Helvetica-Bold').text('Payment Details');
    doc.font('Helvetica');
    doc.text(`Base Price: ₹${booking.basePrice}`);
    if (booking.surgePercent > 0) {
      doc.text(`Surge (${booking.surgePercent}%): ₹${Math.round(booking.basePrice * booking.surgePercent / 100)}`);
    }
    doc.font('Helvetica-Bold').text(`Total Paid: ₹${booking.pricePaid}`);
    doc.moveDown();

    // Footer
    doc.fontSize(10).font('Helvetica').text('Thank you for booking with FlightBook!', { align: 'center' });

    doc.end();
  });
};

module.exports = { generateTicketPDF };
