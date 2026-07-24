import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import Stripe from "stripe";
import pg from "pg";
import nodemailer from "nodemailer";

const { Pool } = pg;
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ── Database ──────────────────────────────────────────────────────────────────
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// ── Email transporter ─────────────────────────────────────────────────────────
const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendDonationEmails({ donorName, donorEmail, amount, recurring, childName }) {
  // 1. Receipt to donor
  await mailer.sendMail({
    from: `"HopeConnect" <${process.env.EMAIL_USER}>`,
    to: donorEmail,
    subject: "Thank you for your donation 💚",
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px;background:#f9f9f7;border-radius:12px">
        <h1 style="font-size:28px;color:#1a6b4a;margin-bottom:8px">Thank you, ${donorName}!</h1>
        <p style="color:#444;font-size:15px;line-height:1.7">
          Your ${recurring ? "monthly " : ""}donation of <strong style="color:#1a6b4a">$${amount}</strong>
          ${childName ? `for <strong>${childName}</strong>` : "to the general fund"} has been received.
        </p>
        <p style="color:#444;font-size:15px;line-height:1.7">
          Your generosity directly supports children in need. Every dollar goes to the children's home — no overhead deductions.
        </p>
        <div style="margin:24px 0;padding:16px;background:#fff;border-radius:8px;border-left:4px solid #1a6b4a">
          <div style="font-size:13px;color:#888">Donation summary</div>
          <div style="font-size:20px;font-weight:600;color:#1a6b4a;margin-top:4px">$${amount}${recurring ? " / month" : ""}</div>
          ${childName ? `<div style="font-size:13px;color:#666;margin-top:4px">Designated for: ${childName}</div>` : ""}
        </div>
        <p style="font-size:13px;color:#888">A formal receipt for tax purposes will be issued by the children's home directly.</p>
        <p style="font-size:13px;color:#aaa;margin-top:32px">HopeConnect — Connecting children with the support they deserve.</p>
      </div>
    `,
  });

  // 2. Alert to admin
  if (process.env.ADMIN_EMAIL) {
    await mailer.sendMail({
      from: `"HopeConnect" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `💰 New donation: $${amount} from ${donorName}`,
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:0 auto;padding:32px">
          <h2 style="color:#1a6b4a">New Donation Received</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="padding:8px;color:#888;width:140px">Donor</td><td style="padding:8px;font-weight:500">${donorName}</td></tr>
            <tr style="background:#f9f9f7"><td style="padding:8px;color:#888">Email</td><td style="padding:8px">${donorEmail}</td></tr>
            <tr><td style="padding:8px;color:#888">Amount</td><td style="padding:8px;font-weight:600;color:#1a6b4a">$${amount}${recurring ? " /month" : ""}</td></tr>
            <tr style="background:#f9f9f7"><td style="padding:8px;color:#888">For child</td><td style="padding:8px">${childName || "General fund"}</td></tr>
            <tr><td style="padding:8px;color:#888">Recurring</td><td style="padding:8px">${recurring ? "Yes — monthly" : "One-time"}</td></tr>
          </table>
          <p style="margin-top:24px"><a href="${process.env.SITE_URL || "http://localhost:5173"}/admin" style="background:#1a6b4a;color:white;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:14px">View in Admin Dashboard →</a></p>
        </div>
      `,
    });
  }
}

// ── DB setup — create tables if they don't exist ──────────────────────────────
async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS registrations (
      id SERIAL PRIMARY KEY,
      type VARCHAR(20) NOT NULL,        -- 'agency' or 'home'
      org_name VARCHAR(255) NOT NULL,
      contact_name VARCHAR(255),
      email VARCHAR(255) NOT NULL,
      country VARCHAR(100),
      phone VARCHAR(50),
      website VARCHAR(255),
      description TEXT,
      status VARCHAR(20) DEFAULT 'pending',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS children (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      age INTEGER,
      country VARCHAR(100),
      home_name VARCHAR(255),
      needs TEXT[],
      story TEXT,
      funded INTEGER DEFAULT 0,
      goal INTEGER DEFAULT 1200,
      status VARCHAR(20) DEFAULT 'active',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS donations (
      id SERIAL PRIMARY KEY,
      donor_name VARCHAR(255) NOT NULL,
      donor_email VARCHAR(255) NOT NULL,
      amount INTEGER NOT NULL,
      child_id INTEGER REFERENCES children(id),
      child_name VARCHAR(100),
      recurring BOOLEAN DEFAULT FALSE,
      stripe_payment_id VARCHAR(255),
      status VARCHAR(20) DEFAULT 'completed',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
  console.log("✅ Database tables ready");
}

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes — Registrations ────────────────────────────────────────────────────

// Submit a new registration (agency or home)
app.post("/api/registrations", async (req, res) => {
  const { type, orgName, contactName, email, country, phone, website, description } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO registrations (type, org_name, contact_name, email, country, phone, website, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [type, orgName, contactName, email, country, phone, website, description]
    );
    res.json({ success: true, registration: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all registrations (admin)
app.get("/api/registrations", async (req, res) => {
  try {
    const { status } = req.query;
    const query = status
      ? "SELECT * FROM registrations WHERE status=$1 ORDER BY created_at DESC"
      : "SELECT * FROM registrations ORDER BY created_at DESC";
    const result = await pool.query(query, status ? [status] : []);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve or reject a registration (admin)
app.patch("/api/registrations/:id", async (req, res) => {
  const { status } = req.body;
  try {
    const result = await pool.query(
      "UPDATE registrations SET status=$1 WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );
    res.json({ success: true, registration: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Routes — Children ─────────────────────────────────────────────────────────

// Get all children
app.get("/api/children", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM children WHERE status='active' ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a child (admin)
app.post("/api/children", async (req, res) => {
  const { name, age, country, homeName, needs, story, goal } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO children (name, age, country, home_name, needs, story, goal)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, age, country, homeName, needs, story, goal || 1200]
    );
    res.json({ success: true, child: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a child (admin)
app.delete("/api/children/:id", async (req, res) => {
  try {
    await pool.query("UPDATE children SET status='inactive' WHERE id=$1", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Routes — Donations ────────────────────────────────────────────────────────

// Get all donations (admin)
app.get("/api/donations", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM donations ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Routes — Stats (admin dashboard) ─────────────────────────────────────────
app.get("/api/stats", async (req, res) => {
  try {
    const [donations, children, registrations] = await Promise.all([
      pool.query("SELECT COALESCE(SUM(amount),0) as total, COUNT(*) as count FROM donations WHERE status='completed'"),
      pool.query("SELECT COUNT(*) as count FROM children WHERE status='active'"),
      pool.query("SELECT COUNT(*) as count FROM registrations WHERE status='pending'"),
    ]);
    res.json({
      totalRaised: parseInt(donations.rows[0].total),
      donationCount: parseInt(donations.rows[0].count),
      childrenCount: parseInt(children.rows[0].count),
      pendingRegistrations: parseInt(registrations.rows[0].count),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Routes — Stripe + Donations ───────────────────────────────────────────────
app.post("/api/create-payment-intent", async (req, res) => {
  const { amount, childName, childId, donorEmail, donorName, recurring } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "usd",
      metadata: {
        childName: childName || "General fund",
        donorEmail,
        donorName,
        recurring: recurring ? "yes" : "no",
      },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Called after successful Stripe payment to save to DB + send emails
app.post("/api/donations/confirm", async (req, res) => {
  const { donorName, donorEmail, amount, childId, childName, recurring, stripePaymentId } = req.body;
  try {
    // Save to DB
    await pool.query(
      `INSERT INTO donations (donor_name, donor_email, amount, child_id, child_name, recurring, stripe_payment_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [donorName, donorEmail, amount, childId || null, childName || null, recurring, stripePaymentId || null]
    );

    // Update child's funded amount
    if (childId) {
      await pool.query("UPDATE children SET funded = funded + $1 WHERE id=$2", [amount, childId]);
    }

    // Send emails (non-blocking — don't fail the request if email fails)
    sendDonationEmails({ donorName, donorEmail, amount, recurring, childName }).catch(err =>
      console.warn("Email send failed:", err.message)
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
initDB().then(() => {
  app.listen(4242, () => console.log("✅ HopeConnect server running on http://localhost:4242"));
});