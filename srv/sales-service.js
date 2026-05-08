const cds = require("@sap/cds");

module.exports = cds.service.impl(async function () {
  const { Customers, Products, SalesOrders, SalesOrderItems } = this.entities;

  this.on("getSalesOrders", async (req) => {
    const { status } = req.data;

    if (status) {
      return await SELECT.from(SalesOrders).where({ status });
    }

    return await SELECT.from(SalesOrders);
  });

  this.on("createSalesOrder", async (req) => {
    const { customerID, productID, quantity } = req.data;

    if (!customerID || !productID || !quantity) {
      req.error(400, "customerID, productID, and quantity are required.");
    }

    const customer = await SELECT.one.from(Customers).where({ ID: customerID });
    const product = await SELECT.one.from(Products).where({ ID: productID });

    if (!customer) req.error(404, "Customer not found.");
    if (!product) req.error(404, "Product not found.");

    const orderID = cds.utils.uuid();
    const itemID = cds.utils.uuid();
    const amount = Number(product.price) * Number(quantity);

    const order = {
      ID: orderID,
      orderNumber: "SO-" + Math.floor(100000 + Math.random() * 900000),
      customer_ID: customerID,
      orderDate: new Date().toISOString().slice(0, 10),
      status: "Created",
      totalAmount: amount,
      currency: product.currency
    };

    const item = {
      ID: itemID,
      order_ID: orderID,
      product_ID: productID,
      quantity,
      netPrice: product.price,
      amount
    };

    await INSERT.into(SalesOrders).entries(order);
    await INSERT.into(SalesOrderItems).entries(item);

    return await SELECT.one.from(SalesOrders).where({ ID: orderID });
  });

  this.on("checkCustomerCredit", async (req) => {
    const { customerID } = req.data;

    const customer = await SELECT.one.from(Customers).where({ ID: customerID });

    if (!customer) {
      req.error(404, "Customer not found.");
    }

    if (Number(customer.creditLimit) >= 5000) {
      return `Customer ${customer.name} has good credit limit: ${customer.creditLimit}`;
    }

    return `Customer ${customer.name} has low credit limit: ${customer.creditLimit}`;
  });
});