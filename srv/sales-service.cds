using sales.mcp as db from '../db/sales-model';

service SalesService {

  entity Customers as projection on db.Customers;
  entity Products as projection on db.Products;
  entity SalesOrders as projection on db.SalesOrders;
  entity SalesOrderItems as projection on db.SalesOrderItems;

  action getSalesOrders(status: String) returns array of SalesOrders;
  action createSalesOrder(customerID: UUID, productID: UUID, quantity: Integer) returns SalesOrders;
  action checkCustomerCredit(customerID: UUID) returns String;
}