const axios = require("axios");
const readline = require("readline");

const BASE_URL = "http://localhost:4004/odata/v4/sales";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function formatProducts(products) {
  if (!products.length) return "No products found.";

  let answer = "Here are the available products:\n\n";

  products.forEach((p, index) => {
    answer += `${index + 1}. ${p.name} is in the ${p.category} category. `;
    answer += `The price is ${p.price} ${p.currency}, and available stock is ${p.stock}.\n`;
  });

  return answer;
}

function formatCustomers(customers) {
  if (!customers.length) return "No customers found.";

  let answer = "Here are the customer details:\n\n";

  customers.forEach((c, index) => {
    answer += `${index + 1}. ${c.name} is from ${c.country}. `;
    answer += `Email: ${c.email}. Credit limit: ${c.creditLimit}.\n`;
  });

  return answer;
}

function formatOrders(orders) {
  if (!orders.length) return "No sales orders found.";

  let answer = "Here are the sales orders:\n\n";

  orders.forEach((o, index) => {
    answer += `${index + 1}. Order number ${o.orderNumber} has status ${o.status}. `;
    answer += `Total amount is ${o.totalAmount} ${o.currency}, created on ${o.orderDate}.\n`;
  });

  return answer;
}

async function askSalesAI(question) {
  try {
    const q = question.toLowerCase();

    if (q.includes("product")) {
      const res = await axios.get(`${BASE_URL}/Products`);
      return formatProducts(res.data.value);
    }

    if (q.includes("customer")) {
      const res = await axios.get(`${BASE_URL}/Customers`);
      return formatCustomers(res.data.value);
    }

    if (q.includes("order") || q.includes("sales")) {
      const res = await axios.get(`${BASE_URL}/SalesOrders`);
      return formatOrders(res.data.value);
    }

    return "I can help you with customers, products, and sales orders. Please ask something like: show products, show customers, or show sales orders.";
  } catch (error) {
    return "Sorry, I am not able to get data from the Sales MCP Server. Please make sure the CAP server is running and the database is deployed.";
  }
}

rl.question("Ask Sales AI: ", async (question) => {
  const answer = await askSalesAI(question);
  console.log("\nAI Answer:\n");
  console.log(answer);
  rl.close();
});