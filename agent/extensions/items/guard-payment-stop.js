export default {
  id: "guard-payment-stop",
  kind: "guard",
  title: "Payment Checkout Guard",
  category: "control",
  description: "Blocks automated submission on checkout/payment pages",
  evaluate(action = {}) {
    const text = String(action.raw || action.type || "").toLowerCase();
    if (text.includes("payment-stop")) {
      return { allowed: false, guard: "guard-payment-stop", reason: "Blocks automated submission on checkout/payment pages" };
    }
    return { allowed: true, guard: "guard-payment-stop" };
  }
};
