import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const TO_EMAIL = process.env.CONTACT_EMAIL || "contact@jandnexus.com";

export async function sendContactEmail(data: {
  name: string;
  email: string;
  service: string;
  cargoDetails: string;
  message: string;
}): Promise<void> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; skipping email.");
    return;
  }
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: TO_EMAIL,
    replyTo: data.email,
    subject: `[J&A Nexus] Contact from ${data.name}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      `Cargo: ${data.cargoDetails || "—"}`,
      ``,
      data.message,
    ].join("\n"),
    html: [
      `<p><strong>Name:</strong> ${data.name}</p>`,
      `<p><strong>Email:</strong> ${data.email}</p>`,
      `<p><strong>Service:</strong> ${data.service}</p>`,
      `<p><strong>Cargo:</strong> ${data.cargoDetails || "—"}</p>`,
      `<hr/><p>${data.message.replace(/\n/g, "<br/>")}</p>`,
    ].join(""),
  });
}

export async function sendServiceInquiryEmail(data: {
  formType: string;
  name: string;
  email: string;
  message: string;
  [key: string]: string;
}): Promise<void> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; skipping email.");
    return;
  }
  const { formType, name, email, message, ...rest } = data;
  const subjectByType: Record<string, string> = {
    logistics: "[J&A Nexus] Logistics inquiry",
    transportation: "[J&A Nexus] Request a Truck",
    energy: "[J&A Nexus] Energy Transport Inquiry",
    packaging: "[J&A Nexus] Packaging Quote Request",
  };
  const label = (key: string) =>
    key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase()).trim();
  const lines = [
    `Form: ${subjectByType[formType] || formType}`,
    `Name: ${name}`,
    `Email: ${email}`,
    ...Object.entries(rest).map(([k, v]) => `${label(k)}: ${v || "—"}`),
    "",
    message,
  ];
  const htmlParts = [
    `<p><strong>Form:</strong> ${subjectByType[formType] || formType}</p>`,
    `<p><strong>Name:</strong> ${name}</p>`,
    `<p><strong>Email:</strong> ${email}</p>`,
    ...Object.entries(rest).map(([k, v]) => `<p><strong>${label(k)}:</strong> ${(v || "—").toString().replace(/</g, "&lt;")}</p>`),
    `<hr/><p>${message.replace(/\n/g, "<br/>").replace(/</g, "&lt;")}</p>`,
  ];
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: TO_EMAIL,
    replyTo: email,
    subject: subjectByType[formType] || `[J&A Nexus] ${formType} inquiry`,
    text: lines.join("\n"),
    html: htmlParts.join(""),
  });
}

export async function sendDispatchEmail(data: {
  department: string;
  company: string;
  contactPerson: string;
  phone: string;
  email: string;
  origin: string;
  destination: string;
  hazmatType?: string;
  dimensions?: string;
}): Promise<void> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; skipping email.");
    return;
  }
  const lines = [
    `Department: ${data.department}`,
    `Company: ${data.company}`,
    `Contact: ${data.contactPerson}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Origin: ${data.origin}`,
    `Destination: ${data.destination}`,
    ...(data.hazmatType ? [`Hazmat Type: ${data.hazmatType}`] : []),
    ...(data.dimensions ? [`Dimensions: ${data.dimensions}`] : []),
  ];
  const htmlParts = [
    `<p><strong>Department:</strong> ${data.department}</p>`,
    `<p><strong>Company:</strong> ${data.company}</p>`,
    `<p><strong>Contact:</strong> ${data.contactPerson}</p>`,
    `<p><strong>Phone:</strong> ${data.phone}</p>`,
    `<p><strong>Email:</strong> ${data.email}</p>`,
    `<p><strong>Origin:</strong> ${data.origin}</p>`,
    `<p><strong>Destination:</strong> ${data.destination}</p>`,
    ...(data.hazmatType ? [`<p><strong>Hazmat Type:</strong> ${data.hazmatType}</p>`] : []),
    ...(data.dimensions ? [`<p><strong>Dimensions:</strong> ${data.dimensions}</p>`] : []),
  ];
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: TO_EMAIL,
    replyTo: data.email,
    subject: `[J&A Nexus Dispatch] ${data.department} – ${data.company}`,
    text: lines.join("\n"),
    html: htmlParts.join(""),
  });
}

export async function sendQuoteEmail(data: {
  name: string;
  email: string;
  weight: string;
  pickupLocation: string;
  dropOffLocation: string;
  message: string;
}): Promise<void> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP not configured; skipping email.");
    return;
  }
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: TO_EMAIL,
    replyTo: data.email,
    subject: `[J&A Nexus] Quote request from ${data.name}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Weight/Cargo: ${data.weight}`,
      `Pickup: ${data.pickupLocation}`,
      `Drop-off: ${data.dropOffLocation}`,
      ``,
      data.message || "—",
    ].join("\n"),
    html: [
      `<p><strong>Name:</strong> ${data.name}</p>`,
      `<p><strong>Email:</strong> ${data.email}</p>`,
      `<p><strong>Weight/Cargo:</strong> ${data.weight}</p>`,
      `<p><strong>Pickup:</strong> ${data.pickupLocation}</p>`,
      `<p><strong>Drop-off:</strong> ${data.dropOffLocation}</p>`,
      `<hr/><p>${(data.message || "—").replace(/\n/g, "<br/>")}</p>`,
    ].join(""),
  });
}
