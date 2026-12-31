import { NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { products } from "@/data/products";
import { getPrice } from "@/data/sale";

type CheckoutItem = {
  slug: string;
  color: string;
  size: string;
  gender?: string;
  quantity: number;
};

const LOCAL_SHIPPING_PENCE = 600; // £6.00 UK + Nigeria
const INTERNATIONAL_SHIPPING_PENCE = 1500; // TEMPORARY £15.00

const allowedCountries: Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] =
  [
    "GB",
    "NG",
    "US",
    "CA",
    "IE",
    "FR",
    "DE",
    "ES",
    "IT",
    "NL",
    "BE",
    "AU",
  ];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      items?: CheckoutItem[];
      shippingCountry?: string;
    };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 }
      );
    }

    if (!body.shippingCountry) {
      return NextResponse.json(
        { error: "Please select a delivery country." },
        { status: 400 }
      );
    }

    if (
      !allowedCountries.includes(
        body.shippingCountry as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry
      )
    ) {
      return NextResponse.json(
        { error: "Shipping is not available to this country yet." },
        { status: 400 }
      );
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      body.items.map((cartItem) => {
        const product = products.find(
          (item) => item.slug === cartItem.slug
        );

        if (!product) {
          throw new Error(
            `Product not found: ${cartItem.slug}`
          );
        }

        const quantity = Math.max(
          1,
          Math.min(10, Math.floor(cartItem.quantity))
        );

        return {
          price_data: {
            currency: "gbp",

            product_data: {
              name: product.name,

              description: [
                cartItem.gender
                  ? `Gender: ${cartItem.gender}`
                  : null,
                `Colour: ${cartItem.color}`,
                `Size: ${cartItem.size}`,
              ]
                .filter(Boolean)
                .join(" | "),
            },

            unit_amount: Math.round(
              getPrice(product) * 100
            ),
          },

          quantity,
        };
      });

    const isLocalShipping =
      body.shippingCountry === "GB" ||
      body.shippingCountry === "NG";

    const shippingAmount = isLocalShipping
      ? LOCAL_SHIPPING_PENCE
      : INTERNATIONAL_SHIPPING_PENCE;

    const shippingLabel = isLocalShipping
      ? "Standard Shipping"
      : "International Shipping";

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000";

    const session =
      await stripe.checkout.sessions.create({
        mode: "payment",

        line_items: lineItems,

        billing_address_collection: "required",

        shipping_address_collection: {
          allowed_countries: allowedCountries,
        },

        shipping_options: [
          {
            shipping_rate_data: {
              type: "fixed_amount",

              fixed_amount: {
                amount: shippingAmount,
                currency: "gbp",
              },

              display_name: shippingLabel,
            },
          },
        ],

        phone_number_collection: {
          enabled: true,
        },

        success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,

        cancel_url: `${siteUrl}/cart`,
      });

    if (!session.url) {
      throw new Error(
        "Stripe did not return a checkout URL."
      );
    }

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error(
      "Stripe checkout error:",
      error
    );

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to create checkout session.",
      },
      { status: 500 }
    );
  }
}