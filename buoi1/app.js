// Bài tập Products (Câu 1–10)

// Câu 1: Constructor function Product để tạo đối tượng sản phẩm
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products (ít nhất 6 sản phẩm, tối thiểu 2 danh mục)
const products = [
  new Product("P001", "MacBook Pro 14 (M3)", 45990000, 3, "Laptop", true),
  new Product("P002", "iPhone 15 Pro", 32990000, 5, "Phone", true),
  new Product("P003", "Samsung Galaxy S24", 24990000, 0, "Phone", true),
  new Product("P004", "AirPods Pro (Gen 2)", 5490000, 12, "Accessories", true),
  new Product("P005", "Logitech MX Master 3S", 2490000, 7, "Accessories", false),
  new Product("P006", "Anker USB-C Hub 8-in-1", 1590000, 20, "Accessories", true),
];

const currencyVND = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

// Câu 3: Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
const productNamePrices = products.map((p) => ({ name: p.name, price: p.price }));

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
const inStockProducts = products.filter((p) => p.quantity > 0);

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30.000.000 hay không
const hasPriceOver30M = products.some((p) => p.price > 30000000);

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
const accessories = products.filter((p) => p.category === "Accessories");
const allAccessoriesAvailable = accessories.every((p) => p.isAvailable === true);

// Câu 7: Tính tổng giá trị kho hàng (price × quantity)
const totalInventoryValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const sellingAndInStockNames = products
  .filter((p) => p.isAvailable && p.quantity > 0)
  .map((p) => p.name);

// In kết quả bằng console
console.log("===== BÀI TẬP PRODUCTS (CÂU 1–10) =====");

console.log("\nCâu 1: Constructor function Product đã khai báo.");

console.log("\nCâu 2: Mảng products:");
console.table(products);

console.log("\nCâu 3: Mảng mới chỉ chứa name, price:");
console.table(productNamePrices);

console.log("\nCâu 4: Sản phẩm còn hàng (quantity > 0):");
console.table(inStockProducts);

console.log("\nCâu 5: Có ít nhất 1 sản phẩm giá > 30.000.000?");
console.log(hasPriceOver30M);

console.log('\nCâu 6: Tất cả sản phẩm thuộc danh mục "Accessories" có đang bán?');
console.log(allAccessoriesAvailable);

console.log("\nCâu 7: Tổng giá trị kho (price × quantity):");
console.log(currencyVND.format(totalInventoryValue));

console.log("\nCâu 8: for...of duyệt products và in ra (Tên | Danh mục | Trạng thái):");
for (const p of products) {
  const status = p.isAvailable ? "Đang bán" : "Ngừng bán";
  console.log(`${p.name} | ${p.category} | ${status}`);
}

console.log("\nCâu 9: for...in (demo trên products[0]) => In ra tên thuộc tính và giá trị:");
for (const key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}

console.log("\nCâu 10: Tên sản phẩm đang bán và còn hàng:");
console.log(sellingAndInStockNames);

