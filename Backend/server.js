require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const Stripe = require("stripe");
const nodemailer = require("nodemailer");

if (!process.env.STRIPE_SECRET_KEY) {
  console.error("FATAL: STRIPE_SECRET_KEY is missing from your .env file.");
  process.exit(1);
}

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const app = express();

/* ─── Email (Hostinger SMTP) ────────────────────────────────── */
const SMTP_HOST   = process.env.SMTP_HOST   || "smtp.hostinger.com";
const SMTP_PORT   = Number(process.env.SMTP_PORT || 465);
const SMTP_USER   = process.env.SMTP_USER   || "info@wynxtalks.com";
const SMTP_PASS   = process.env.SMTP_PASS   || "";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "contact@wynxtalks.com";

const mailTransporter = SMTP_PASS
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    })
  : null;

if (!mailTransporter) {
  console.warn("WARNING: SMTP_PASS is missing from .env — email notifications are disabled.");
}

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sendPaymentEmails = async ({ amount, transactionId, billingDetails = {} }) => {
  if (!mailTransporter) return;

  const customerName  = billingDetails.name || "Participant";
  const customerEmail = billingDetails.email;
  const conference    = billingDetails.conference || "WYNx Talks Conference";
  const pkg           = billingDetails.package || "—";
  const mode          = billingDetails.mode || "—";
  const couponCode    = billingDetails.couponCode || null;
  const discount      = billingDetails.discount || 0;
  const paidDate      = new Date().toLocaleString("en-US", { timeZone: "UTC" }) + " UTC";

  const rowsHtml = [
    ["Name", customerName],
    ["Email", customerEmail || "—"],
    ["Phone", billingDetails.phone || "—"],
    ["Company", billingDetails.company || "—"],
    ["Designation", billingDetails.designation || "—"],
    ["Country", billingDetails.country || "—"],
    ["Conference", conference],
    ["Package", pkg],
    ["Mode", mode],
    ...(couponCode ? [["Coupon Applied", `${couponCode} (-$${discount})`]] : []),
    ["Amount Paid", `$${amount} USD`],
    ["Transaction ID", transactionId],
    ["Date", paidDate],
  ]
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#555;font-weight:600;width:40%;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#111;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  const jobs = [];

  if (customerEmail) {
    const customerHtml = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">
        <div style="background:#0a1a14;padding:24px;text-align:center;">
          <h1 style="margin:0;color:#c8922a;font-size:22px;letter-spacing:1px;">WYNx TALKS</h1>
          <p style="margin:6px 0 0;color:#fdf6ee;font-size:14px;">Registration &amp; Payment Confirmation</p>
        </div>
        <div style="padding:24px;background:#ffffff;color:#222;">
          <p style="margin-top:0;">Dear ${escapeHtml(customerName)},</p>
          <p>Thank you for registering with <strong>WYNx Talks</strong>. We have received your payment successfully. Here is your summary:</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">
            ${rowsHtml}
          </table>
          <p style="font-size:13px;color:#555;margin-top:20px;">
            If you have any questions, simply reply to this email or reach us at
            <a href="mailto:${escapeHtml(ADMIN_EMAIL)}" style="color:#c8922a;">${escapeHtml(ADMIN_EMAIL)}</a>.
          </p>
          <p style="margin-bottom:0;">Warm regards,<br/><strong>WYNx Talks Team</strong></p>
        </div>
      </div>`;

    jobs.push(
      mailTransporter
        .sendMail({
          from: `"WYNx Talks" <${SMTP_USER}>`,
          to: customerEmail,
          replyTo: ADMIN_EMAIL,
          subject: `Payment Confirmation — ${conference}`,
          html: customerHtml,
        })
        .then(() => console.log(`[mail] customer confirmation sent to ${customerEmail}`))
        .catch((err) => console.error(`[mail] failed sending customer confirmation to ${customerEmail}:`, err.message))
    );
  }

  const adminHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">
      <div style="background:#0a1a14;padding:18px 24px;">
        <h2 style="margin:0;color:#c8922a;font-size:18px;">New Payment Received — $${escapeHtml(amount)} USD</h2>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
        </table>
      </div>
    </div>`;

  jobs.push(
    mailTransporter
      .sendMail({
        from: `"WYNx Talks" <${SMTP_USER}>`,
        to: ADMIN_EMAIL,
        ...(customerEmail && { replyTo: customerEmail }),
        subject: `New Payment: $${amount} USD — ${customerName}`,
        html: adminHtml,
      })
      .then(() => console.log(`[mail] admin payment alert sent to ${ADMIN_EMAIL}`))
      .catch((err) => console.error(`[mail] failed sending admin payment alert:`, err.message))
  );

  await Promise.allSettled(jobs);
};

const sendContactAdminEmail = async ({ name, email, subject, message }) => {
  if (!mailTransporter) return;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden;">
      <div style="background:#0a1a14;padding:18px 24px;">
        <h2 style="margin:0;color:#c8922a;font-size:18px;">New Contact Form Message</h2>
      </div>
      <div style="padding:20px 24px;background:#ffffff;font-size:14px;color:#222;">
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <div style="padding:12px;background:#f7f7f7;border-radius:6px;white-space:pre-wrap;">${escapeHtml(message)}</div>
      </div>
    </div>`;

  try {
    await mailTransporter.sendMail({
      from: `"WYNx Talks" <${SMTP_USER}>`,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      html,
    });
    console.log(`[mail] contact alert sent to ${ADMIN_EMAIL}`);
  } catch (err) {
    console.error("[mail] failed sending contact alert:", err.message);
  }
};

// During local dev
// app.use(cors());

// For production
app.use(cors({
  origin: ["https://wynxtalks.com", "https://www.wynxtalks.com"],
}));

app.use(bodyParser.json());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/paymentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err.message));

/* ─── Transaction schema ────────────────────────────────────── */
const transactionSchema = new mongoose.Schema({
  amount:         Number,
  paymentStatus:  String,
  transactionId:  String,
  billingDetails: Object,       // stores full registration + package info
  date:           { type: Date, default: Date.now },
});

const Transaction = mongoose.model("Transaction", transactionSchema);

/* ─── Contact schema ────────────────────────────────────────── */
const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  subject: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  status:  { type: String, default: "new" }, // new | read | replied
  date:    { type: Date, default: Date.now },
});

const Contact = mongoose.model("Contact", contactSchema);

/* ─── Coupon schema ─────────────────────────────────────────── */
const couponSchema = new mongoose.Schema({
  code:            { type: String, required: true, unique: true, trim: true, uppercase: true },
  amountOff:       { type: Number, required: true, min: 0 },
  active:          { type: Boolean, default: true },
  maxUses:         { type: Number, default: null },
  usedCount:       { type: Number, default: 0 },
  expiresAt:       { type: Date, default: null },
  allowedPackages: { type: [String], default: [] },
}, { collection: "coupons" });

const Coupon = mongoose.model("Coupon", couponSchema);


app.post("/api/create-payment-intent", async (req, res) => {
  console.log("[create-payment-intent] request received:", JSON.stringify(req.body));

  const { amount, billingDetails } = req.body;

  if (!amount || !billingDetails || !billingDetails.email) {
    console.warn("[create-payment-intent] rejected: missing amount or billingDetails.email");
    return res.status(400).json({ error: "Missing required payment details (amount, billingDetails.email)." });
  }

  const startedAt = Date.now();
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount:        Math.round(amount * 100),
      currency:      "usd",
      description:   "WYNx Conference Registration",
      receipt_email: billingDetails.email,
      ...(billingDetails.name && {
        shipping: {
          name:    billingDetails.name,
          address: billingDetails.address || {},
        },
      }),
    });

    console.log(`[create-payment-intent] succeeded in ${Date.now() - startedAt}ms, intent: ${paymentIntent.id}`);
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error(`[create-payment-intent] FAILED after ${Date.now() - startedAt}ms`);
    console.error("[create-payment-intent] Stripe error type:", error.type);
    console.error("[create-payment-intent] Stripe error message:", error.message);
    res.status(500).json({ error: error.message || "Payment intent creation failed." });
  }
});


app.post("/api/save-transaction", async (req, res) => {
  const { amount, paymentStatus, transactionId, billingDetails } = req.body;

  if (!transactionId || !paymentStatus) {
    return res.status(400).json({ error: "Missing transactionId or paymentStatus." });
  }

  try {
    const transaction = new Transaction({ amount, paymentStatus, transactionId, billingDetails });
    await transaction.save();

    if (paymentStatus === "succeeded") {
      if (billingDetails && billingDetails.couponCode) {
        try {
          const usedCode = String(billingDetails.couponCode).trim().toUpperCase();
          const updatedCoupon = await Coupon.findOneAndUpdate(
            { code: usedCode },
            { $inc: { usedCount: 1 } },
            { new: true }
          );
          if (
            updatedCoupon &&
            updatedCoupon.maxUses !== null &&
            updatedCoupon.maxUses !== undefined &&
            updatedCoupon.usedCount >= updatedCoupon.maxUses &&
            updatedCoupon.active
          ) {
            await Coupon.updateOne({ _id: updatedCoupon._id }, { $set: { active: false } });
          }
        } catch (couponErr) {
          console.error("Error updating coupon usage:", couponErr);
        }
      }

      sendPaymentEmails({ amount, transactionId, billingDetails });
    }

    res.status(200).json({ message: "Transaction saved successfully." });
  } catch (error) {
    console.error("Error saving transaction:", error);
    res.status(500).json({ error: error.message });
  }
});



/* ─── POST /api/validate-coupon ─────────────────────────────── */
app.post("/api/validate-coupon", async (req, res) => {
  const { code, packageId } = req.body;

  if (!code || typeof code !== "string" || !code.trim()) {
    return res.status(400).json({ valid: false, error: "Please enter a coupon code." });
  }

  try {
    const normalizedCode = code.trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: normalizedCode });

    if (!coupon || !coupon.active) {
      return res.status(404).json({ valid: false, error: "Invalid or inactive coupon code." });
    }

    if (coupon.expiresAt && new Date() > new Date(coupon.expiresAt)) {
      return res.status(400).json({ valid: false, error: "This coupon code has expired." });
    }

    if (
      coupon.maxUses !== null &&
      coupon.maxUses !== undefined &&
      (coupon.usedCount || 0) >= coupon.maxUses
    ) {
      return res.status(400).json({ valid: false, error: "This coupon code has already been used." });
    }

    if (Array.isArray(coupon.allowedPackages) && coupon.allowedPackages.length > 0) {
      if (!packageId) {
        return res.status(400).json({
          valid: false,
          error: "Please select a package before applying this coupon.",
        });
      }
      if (!coupon.allowedPackages.includes(packageId)) {
        return res.status(400).json({
          valid: false,
          error: "This coupon code is not valid for the selected package.",
        });
      }
    }

    res.json({
      valid: true,
      code: coupon.code,
      amountOff: coupon.amountOff,
    });
  } catch (error) {
    console.error("Error validating coupon:", error);
    res.status(500).json({ valid: false, error: "Unable to validate coupon right now." });
  }
});

/* ─── POST /api/contact ─────────────────────────────────────── */
app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "All fields (name, email, subject, message) are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  try {
    const contact = new Contact({ name, email, subject, message });
    await contact.save();
    console.log(`[contact] new message saved from ${email} (id: ${contact._id})`);
    sendContactAdminEmail({ name, email, subject, message });
    res.status(201).json({ message: "Message received successfully.", id: contact._id });
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ error: "Something went wrong. Please try again later." });
  }
});


app.get("/api/contact", async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 20;

    const contacts = await Contact.find()
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Contact.countDocuments();

    res.json({ contacts, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ error: error.message });
  }
});

/* ─── GET /api/contact/:id ──────────────────────────────────── */
app.get("/api/contact/:id", async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found." });
    res.json(contact);
  } catch (error) {
    console.error("Error fetching contact:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));