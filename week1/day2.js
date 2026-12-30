const orders = [
  { id: 101, customer: "An", category: "food", total: 120000, status: "paid" },
  { id: 102, customer: "Bình", category: "drink", total: 45000, status: "pending" },
  { id: 103, customer: "An", category: "drink", total: 60000, status: "paid" },
  { id: 104, customer: "Chi", category: "food", total: 200000, status: "paid" },
  { id: 105, customer: "Dũng", category: "tech", total: 500000, status: "cancelled" },
];

const orderLabels = orders.map((n) =>  `#${n.id} - ${n.customer}`);
console.log(orderLabels);

const paidOrders  = orders.filter((item) => item.status =='paid');
console.log(paidOrders);

const order103 = orders.find((item) => item.id === 103);
console.log(order103);

const hasCancelled = orders.some((item) => item.status === 'cancelled');
console.log(hasCancelled);

const allPositive = orders.every((item) => item.total > 0);
console.log(allPositive);

const paidRevenue = orders.filter((n) => n.status === "paid").reduce((acc, n) => acc + n.total, 0);
console.log(paidRevenue);

const orderByCategory = orders.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.total;
    return acc;
}, {});

console.log(orderByCategory);
