import Stripe from "stripe";
import { Resend } from "resend";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const orderEmail = process.env.MMBM_ORDER_EMAIL;

  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is missing");

    return new Response("Webhook secret is not configured", {
      status: 500,
    });
  }

  if (!orderEmail) {
    console.error("MMBM_ORDER_EMAIL is missing");

    return new Response("Order email is not configured", {
      status: 500,
    });
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return new Response("Missing Stripe signature", {
      status: 400,
    });
  }

  try {
    const rawBody = await request.text();

    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      webhookSecret
    );

    if (event.type === "checkout.session.completed") {
      const completedSession =
        event.data.object as Stripe.Checkout.Session;

      const session =
        await stripe.checkout.sessions.retrieve(
          completedSession.id,
          {
            expand: ["line_items"],
          }
        );

      const lineItems = session.line_items?.data ?? [];

      const customerName =
        session.customer_details?.name ?? "Not provided";

      const customerEmail =
        session.customer_details?.email ?? "Not provided";

      const customerPhone =
        session.customer_details?.phone ?? "Not provided";

      const shippingDetails =
        session.collected_information?.shipping_details ?? null;

      const subtotal =
        (session.amount_subtotal ?? 0) / 100;

      const shipping =
        (session.total_details?.amount_shipping ?? 0) / 100;

      const total =
        (session.amount_total ?? 0) / 100;

      const currency =
        session.currency?.toUpperCase() ?? "GBP";

      const itemsHtml = lineItems
        .map(
          (item) => `
            <li style="margin-bottom:12px;">
              <strong>${item.description}</strong><br/>
              Quantity: ${item.quantity ?? 1}<br/>
              Amount: ${currency} ${(
                (item.amount_total ?? 0) / 100
              ).toFixed(2)}
            </li>
          `
        )
        .join("");

      const address = shippingDetails?.address;

      const shippingAddressHtml = address
        ? `
          ${shippingDetails?.name ?? ""}<br/>
          ${address.line1 ?? ""}<br/>
          ${address.line2 ?? ""}<br/>
          ${address.city ?? ""}<br/>
          ${address.state ?? ""}<br/>
          ${address.postal_code ?? ""}<br/>
          ${address.country ?? ""}
        `
        : "No shipping address available";

      await resend.emails.send({
        from: "MMBM Orders <onboarding@resend.dev>",
        to: orderEmail,
        subject: `New MMBM Order - ${session.id}`,
        html: `
          <div style="font-family:Arial,sans-serif;line-height:1.6;">
            <h2>New MMBM Order</h2>

            <p><strong>Payment Status:</strong> ${session.payment_status}</p>
            <p><strong>Order ID:</strong> ${session.id}</p>

            <hr/>

            <h3>Customer</h3>
            <p>
              <strong>Name:</strong> ${customerName}<br/>
              <strong>Email:</strong> ${customerEmail}<br/>
              <strong>Phone:</strong> ${customerPhone}
            </p>

            <h3>Items</h3>
            <ul>
              ${itemsHtml}
            </ul>

            <h3>Delivery Address</h3>
            <p>${shippingAddressHtml}</p>

            <hr/>

            <p><strong>Subtotal:</strong> ${currency} ${subtotal.toFixed(2)}</p>
            <p><strong>Shipping:</strong> ${currency} ${shipping.toFixed(2)}</p>
            <p><strong>Total Paid:</strong> ${currency} ${total.toFixed(2)}</p>
          </div>
        `,
      });

      console.log("MMBM owner order email sent");
    }

    return new Response("Webhook received", {
      status: 200,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unknown webhook error";

    console.error("Webhook error:", message);

    return new Response(`Webhook Error: ${message}`, {
      status: 400,
    });
  }
}