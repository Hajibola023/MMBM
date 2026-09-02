import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { stripe } from "@/lib/stripe";

type SuccessPageProps = {
  searchParams: Promise<{
    session_id?: string;
  }>;
};

function formatGBP(amountInPence: number | null | undefined) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format((amountInPence ?? 0) / 100);
}

export default async function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id: sessionId } = await searchParams;

  if (!sessionId) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-black">
        <h1 className="text-3xl font-black uppercase sm:text-4xl">
          Order Not Verified
        </h1>

        <p className="mt-4 max-w-md text-zinc-600">
          We could not find a valid Stripe checkout session for this order.
        </p>

        <Link
          href="/cart"
          className="mt-8 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-800"
        >
          Return to Cart
        </Link>
      </main>
    );
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    });

    if (session.payment_status !== "paid") {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-black">
          <h1 className="text-3xl font-black uppercase sm:text-4xl">
            Payment Not Confirmed
          </h1>

          <p className="mt-4 max-w-md text-zinc-600">
            Stripe has not confirmed this payment yet.
          </p>

          <Link
            href="/cart"
            className="mt-8 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-800"
          >
            Return to Cart
          </Link>
        </main>
      );
    }

    const customerEmail =
      session.customer_details?.email ?? null;

    const customerName =
      session.customer_details?.name ?? null;

    const customerPhone =
      session.customer_details?.phone ?? null;

    const shippingDetails =
      session.collected_information?.shipping_details ?? null;

    const lineItems =
      session.line_items?.data ?? [];

    const subtotal =
      session.amount_subtotal ?? 0;

    const shippingAmount =
      session.total_details?.amount_shipping ?? 0;

    const total =
      session.amount_total ?? 0;

    const shortOrderReference =
      session.id.length > 18
        ? `${session.id.slice(0, 18)}...`
        : session.id;

    return (
      <main className="min-h-screen bg-white px-5 py-16 text-black sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <CheckCircle2
              size={56}
              strokeWidth={1.8}
              className="mx-auto"
            />

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
              Order Confirmed
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase tracking-[-0.04em] sm:text-5xl">
              Payment Successful
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-zinc-600">
              Thank you for shopping with MMBM. Your payment has been confirmed
              and your order is now being prepared.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200 bg-white">
            <div className="grid gap-6 border-b border-zinc-200 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Amount Paid
                </p>

                <p className="mt-2 text-3xl font-black">
                  {formatGBP(total)}
                </p>
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Payment Status
                </p>

                <p className="mt-2 font-black uppercase text-green-700">
                  Paid
                </p>
              </div>
            </div>

            <div className="border-b border-zinc-200 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Order Reference
              </p>

              <p className="mt-2 font-semibold">
                {shortOrderReference}
              </p>
            </div>

            {(customerName || customerEmail || customerPhone) && (
              <div className="border-b border-zinc-200 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Customer Details
                </p>

                <div className="mt-4 space-y-1">
                  {customerName && (
                    <p className="font-bold">
                      {customerName}
                    </p>
                  )}

                  {customerEmail && (
                    <p className="text-sm text-zinc-600">
                      {customerEmail}
                    </p>
                  )}

                  {customerPhone && (
                    <p className="text-sm text-zinc-600">
                      {customerPhone}
                    </p>
                  )}
                </div>
              </div>
            )}

            {shippingDetails && (
              <div className="border-b border-zinc-200 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Delivery Address
                </p>

                <div className="mt-4 text-sm leading-6 text-zinc-600">
                  {shippingDetails.name && (
                    <p className="font-bold text-black">
                      {shippingDetails.name}
                    </p>
                  )}

                  {shippingDetails.address?.line1 && (
                    <p>{shippingDetails.address.line1}</p>
                  )}

                  {shippingDetails.address?.line2 && (
                    <p>{shippingDetails.address.line2}</p>
                  )}

                  <p>
                    {[
                      shippingDetails.address?.city,
                      shippingDetails.address?.state,
                      shippingDetails.address?.postal_code,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>

                  {shippingDetails.address?.country && (
                    <p>{shippingDetails.address.country}</p>
                  )}
                </div>
              </div>
            )}

            {lineItems.length > 0 && (
              <div className="border-b border-zinc-200 p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Order Summary
                </p>

                <div className="mt-5 space-y-5">
                  {lineItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-6"
                    >
                      <div>
                        <p className="font-bold">
                          {item.description}
                        </p>

                        <p className="mt-1 text-sm text-zinc-500">
                          Quantity: {item.quantity ?? 1}
                        </p>
                      </div>

                      <p className="shrink-0 font-black">
                        {formatGBP(item.amount_total)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-zinc-600">
                  <span>Subtotal</span>
                  <span>{formatGBP(subtotal)}</span>
                </div>

                <div className="flex items-center justify-between text-sm text-zinc-600">
                  <span>Shipping</span>
                  <span>{formatGBP(shippingAmount)}</span>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-200 pt-4">
                  <span className="font-black uppercase">
                    Total Paid
                  </span>

                  <span className="text-xl font-black">
                    {formatGBP(total)}
                  </span>
                </div>
              </div>

              {customerEmail && (
                <p className="mt-6 text-sm leading-6 text-zinc-600">
                  Your payment confirmation and receipt will be sent to{" "}
                  <span className="font-semibold text-black">
                    {customerEmail}
                  </span>
                  .
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="rounded-full bg-black px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-800"
            >
              Continue Shopping
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-zinc-300 px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.15em] transition hover:border-black"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>
    );
  } catch (error) {
    console.error(
      "Unable to verify Stripe session:",
      error
    );

    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-black">
        <h1 className="text-3xl font-black uppercase sm:text-4xl">
          Verification Failed
        </h1>

        <p className="mt-4 max-w-md text-zinc-600">
          We could not verify this order. Please contact MMBM support.
        </p>

        <Link
          href="/"
          className="mt-8 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:bg-zinc-800"
        >
          Return Home
        </Link>
      </main>
    );
  }
}