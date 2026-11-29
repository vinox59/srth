// ---------------------------------------------------------------------------
// Integration points for your backend and payment gateway.
// The UI already calls these functions; today they only simulate a response.
// ---------------------------------------------------------------------------

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Called when a guest submits the booking form.
 * payload: { room:{id,name}, name, phone, email, checkIn, checkOut, guests, nights, total }
 *
 * TODO(backend): POST the payload to your API and return the saved booking,
 * e.g. { reference, status: 'pending_payment', ...payload }.
 */
export async function createBookingRequest(payload) {
  await wait(600);
  return {
    reference: 'SRTH-' + Date.now().toString(36).toUpperCase(),
    status: 'pending',
    ...payload,
  };
}

/**
 * Called right after the booking is created.
 *
 * TODO(payment): create an order with your gateway (Razorpay, PhonePe,
 * Cashfree, Stripe …), open its checkout, and resolve with the result,
 * e.g. { status: 'paid', paymentId }.
 */
export async function startPayment(/* booking */) {
  return { status: 'not_configured' };
}

/**
 * Called by the Contact page form.
 * TODO(backend): send the enquiry to your API / email service.
 */
export async function sendEnquiry(/* { name, phone, email, message } */) {
  await wait(500);
  return { ok: true };
}
