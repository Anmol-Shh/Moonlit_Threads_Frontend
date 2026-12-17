import axios from "axios";
import toast from "react-hot-toast";

export const initiateRazorpayCheckout = async ({
  orderPayload,
  description,
  user,
  onSuccess,
}) => {
  if (!window.Razorpay) {
    toast.error("Payment gateway failed to load. Please refresh and try again.");
    return;
  }

  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/api/payment/order`,
      orderPayload
    );

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.order.amount,
      currency: data.order.currency || "INR",
      name: "Moonlit Threads",
      description: description || "Order Payment",
      order_id: data.order.id,
      handler: async function (response) {
        try {
          const verifyRes = await axios.post(
            `${import.meta.env.VITE_API_BASE_URL}/api/payment/verify`,
            {
              ...response,
              ...orderPayload,
            }
          );
          toast.success("Payment successful!");
          if (onSuccess) {
            onSuccess(verifyRes.data?.order);
          }
        } catch (verifyError) {
          console.error("Payment verification error:", verifyError);
          toast.error(
            verifyError.response?.data?.message || "Payment verification failed."
          );
        }
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      theme: {
        color: "#321e12",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (resp) => {
      toast.error(resp.error?.description || "Payment failed. Please try again.");
    });
    rzp.open();
  } catch (error) {
    console.error("Error in checkout:", error);
    toast.error(
      error.response?.data?.message || "Could not start checkout. Please try again."
    );
  }
};
