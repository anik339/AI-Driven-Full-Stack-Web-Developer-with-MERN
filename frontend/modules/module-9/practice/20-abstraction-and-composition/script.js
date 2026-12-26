// Composition — class অন্য object-এর কাজ reuse করে, inheritance প্রয়োজন নেই।
const output = document.querySelector("#output");
const lines = [];
const show = (label, value) => lines.push(`${label}: ${value}`);

class TaxCalculator {
  calculate(subtotal) {
    return subtotal * 0.05;
  }
}

class OrderSummary {
  // Inject a calculator so the tax rule can be replaced independently.
  constructor(taxCalculator) {
    this.taxCalculator = taxCalculator;
  }

  calculate(subtotal) {
    const tax = this.taxCalculator.calculate(subtotal);
    return { subtotal, tax, total: subtotal + tax };
  }
}

const orderSummary = new OrderSummary(new TaxCalculator());
const summary = orderSummary.calculate(1000);

show("Order summary", `subtotal: ${summary.subtotal} | tax: ${summary.tax} | total: ${summary.total}`);
output.textContent = lines.join("\n");
console.log(lines.join("\n"));
