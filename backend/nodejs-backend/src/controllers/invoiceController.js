'use strict';

const Payment = require('../models/Payment');

// Helper to calculate Indian GST (18%)
const calculateGST = (amount) => {
    const gstRate = 0.18;
    const gstAmount = amount * gstRate / (1 + gstRate);
    const baseAmount = amount - gstAmount;
    return {
        base_amount: parseFloat(baseAmount.toFixed(2)),
        cgst: parseFloat((gstAmount / 2).toFixed(2)),
        sgst: parseFloat((gstAmount / 2).toFixed(2)),
        total_gst: parseFloat(gstAmount.toFixed(2)),
        total_amount: parseFloat(amount.toFixed(2))
    };
};

// Helper to generate a generic Invoice HTML
const generateInvoiceHtml = (invoiceData, user, payment) => {
    const gst = calculateGST(payment.amount);
    const d = new Date(payment.created_at || Date.now());

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            .company { font-size: 24px; font-weight: bold; color: #800020; }
            .invoice-details { margin: 20px 0; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
            th { background-color: #800020; color: white; }
            .total { font-weight: bold; font-size: 18px; }
            .footer { margin-top: 40px; text-align: center; color: #666; }
        </style>
    </head>
    <body>
        <div class="header">
            <div class="company">🕉️ AI Astrology Platform</div>
            <p>Tamil Astrology & AI Services</p>
            <p>Email: support@ai-astrology.com</p>
        </div>
        
        <div class="invoice-details">
            <h2>TAX INVOICE</h2>
            <p><strong>Invoice Number:</strong> ${invoiceData.invoice_number}</p>
            <p><strong>Invoice Date:</strong> ${d.toISOString().substring(0, 10)}</p>
            <p><strong>Payment ID:</strong> ${payment.gateway_payment_id || payment._id}</p>
        </div>
        
        <div>
            <h3>Bill To:</h3>
            <p><strong>${user.name}</strong></p>
            <p>${user.email}</p>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>Description</th>
                    <th>Payment Status</th>
                    <th>Amount (₹)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Astrology Service Payment</td>
                    <td>${payment.status.toUpperCase()}</td>
                    <td>₹${gst.base_amount}</td>
                </tr>
                <tr>
                    <td colspan="2">CGST (9%)</td>
                    <td>₹${gst.cgst}</td>
                </tr>
                <tr>
                    <td colspan="2">SGST (9%)</td>
                    <td>₹${gst.sgst}</td>
                </tr>
                <tr class="total">
                    <td colspan="2">Total Amount</td>
                    <td>₹${gst.total_amount}</td>
                </tr>
            </tbody>
        </table>
        
        <div class="footer">
            <p>Thank you for your business!</p>
            <p>🕉️ வாழ்க வளமுடன்! (May you prosper!)</p>
            <p style="font-size: 12px; margin-top: 20px;">
                This is a computer-generated invoice and does not require a signature.
            </p>
        </div>
    </body>
    </html>
  `;
};

// GET /api/v1/invoice/:paymentId
exports.getInvoice = async (req, res, next) => {
    try {
        const payment = await Payment.findById(req.params.paymentId).populate('user_id', 'name email');
        if (!payment) return res.status(404).json({ success: false, error: 'Payment not found' });

        // Only allow admins or the user who owns the payment
        if (req.user.role !== 'admin' && payment.user_id._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, error: 'Unauthorized' });
        }

        const d = new Date(payment.created_at || Date.now());
        const yr = d.getFullYear();
        const mo = String(d.getMonth() + 1).padStart(2, '0');
        const seq = payment._id.toString().substring(18, 24).toUpperCase();
        const invNum = `INV-${yr}${mo}-${seq}`;

        const html = generateInvoiceHtml({ invoice_number: invNum }, payment.user_id, payment);

        res.setHeader('Content-Type', 'text/html');
        res.setHeader('Content-Disposition', `attachment; filename=invoice-${invNum}.html`);
        res.send(html);
    } catch (err) { next(err); }
};
