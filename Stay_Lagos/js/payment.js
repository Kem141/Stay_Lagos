window.Payment = {
  method: "Card ending in 4242",

  setMethod(method) {
    this.method = method;
  },

  process(total) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        success: true,
        reference: "PAY-" + Date.now(),
        total
      }), 1100);
    });
  }
};
