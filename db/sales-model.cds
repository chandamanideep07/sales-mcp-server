namespace sales.mcp;

entity Customers {
  key ID       : UUID;
      name     : String(100);
      email    : String(100);
      phone    : String(30);
      country  : String(50);
      creditLimit : Decimal(15,2);
}

entity Products {
  key ID       : UUID;
      name     : String(100);
      category : String(50);
      price    : Decimal(15,2);
      currency : String(5);
      stock    : Integer;
}

entity SalesOrders {
  key ID          : UUID;
      orderNumber : String(30);
      customer    : Association to Customers;
      orderDate   : Date;
      status      : String(30);
      totalAmount : Decimal(15,2);
      currency    : String(5);
}

entity SalesOrderItems {
  key ID      : UUID;
      order   : Association to SalesOrders;
      product : Association to Products;
      quantity : Integer;
      netPrice : Decimal(15,2);
      amount   : Decimal(15,2);
}