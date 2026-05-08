const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();

/*
  Uses available port automatically.
  If PORT is not provided, it uses 8080.
*/
const PORT = process.env.PORT || 8080;

const BASE_URL = "http://localhost:4004/odata/v4/sales";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function formatProducts(products) {
  if (!products.length) {
    return "No products found.";
  }

  let answer = "Here are the available products:\n\n";

  products.forEach((p, index) => {
    answer += `${index + 1}. ${p.name} belongs to ${p.category} category. `;
    answer += `Price is ${p.price} ${p.currency}. `;
    answer += `Available stock is ${p.stock}.\n`;
  });

  return answer;
}

function formatCustomers(customers) {
  if (!customers.length) {
    return "No customers found.";
  }

  let answer = "Here are the customer details:\n\n";

  customers.forEach((c, index) => {
    answer += `${index + 1}. ${c.name} is from ${c.country}. `;
    answer += `Email: ${c.email}. `;
    answer += `Credit limit: ${c.creditLimit}.\n`;
  });

  return answer;
}

function formatOrders(orders) {
  if (!orders.length) {
    return "No sales orders found.";
  }

  let answer = "Here are the sales orders:\n\n";

  orders.forEach((o, index) => {
    answer += `${index + 1}. Order Number ${o.orderNumber} `;
    answer += `has status ${o.status}. `;
    answer += `Total amount is ${o.totalAmount} ${o.currency}.\n`;
  });

  return answer;
}

app.post("/ask", async (req, res) => {
  try {
    const question = req.body.question.toLowerCase();

    if (
      question.includes("product") ||
      question.includes("stock")
    ) {
      const response = await axios.get(
        `${BASE_URL}/Products`
      );

      return res.json({
        answer: formatProducts(response.data.value)
      });
    }

    if (
      question.includes("customer") ||
      question.includes("credit")
    ) {
      const response = await axios.get(
        `${BASE_URL}/Customers`
      );

      return res.json({
        answer: formatCustomers(response.data.value)
      });
    }

    if (
      question.includes("order") ||
      question.includes("sales")
    ) {
      const response = await axios.get(
        `${BASE_URL}/SalesOrders`
      );

      return res.json({
        answer: formatOrders(response.data.value)
      });
    }

    return res.json({
      answer:
        "I can help you with products, customers, stock details, and sales orders."
    });

  } catch (error) {

    console.error(error.message);

    return res.json({
      answer:
        "Sorry, I am unable to connect to the Sales MCP Server right now."
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `AI Chat UI running at http://localhost:${PORT}`
  );
});