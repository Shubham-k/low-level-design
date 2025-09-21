// Numeric Enum
enum OrderStatus {
    Pending,
    Shipped,
    Delivered,
    Cancelled
}

function updateOrderStatus(status: OrderStatus) {
    if (status === OrderStatus.Pending) console.log("Order is pending");
    if (status === OrderStatus.Shipped) console.log("Order is shipped");
}

updateOrderStatus(OrderStatus.Pending);

// String Enum
enum Role {
    Admin = "ADMIN",
    User = "USER",
    Guest = "GUEST"
}

function checkAccess(role: Role) {
    if (role === Role.Admin) console.log("Full access");
}

checkAccess(Role.Admin);
