# Enums

Enums are a way to define a set of named constants.  
They improve readability and make code less error-prone.

---

## Example: Numeric Enum

```ts
enum OrderStatus {
  Pending,
  Shipped,
  Delivered,
  Cancelled,
}

function updateOrderStatus(status: OrderStatus) {
  if (status === OrderStatus.Pending) console.log("Order is pending");
  if (status === OrderStatus.Shipped) console.log("Order is shipped");
}

updateOrderStatus(OrderStatus.Pending); // ✅
```
