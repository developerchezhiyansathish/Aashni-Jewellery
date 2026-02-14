import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const {
      name,
      phone,
      whatsapp,
      address,
      dob,
      email,
      anniversary,
      productTitle,
    } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Website Enquiry" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `New Custom Piece Request - ${productTitle}`,
      html: `
        <h2>Custom Piece Request</h2>
        <p><strong>Product:</strong> ${productTitle}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>WhatsApp:</strong> ${whatsapp}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>Date of Birth:</strong> ${dob}</p>
        <p><strong>Email:</strong> ${email || "Not Provided"}</p>
        <p><strong>Anniversary:</strong> ${anniversary || "Not Provided"}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ success: false }, { status: 500 });
  }
}
