// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Tạo mảng products với ít nhất 6 sản phẩm, thuộc ít nhất 2 danh mục khác nhau
const products = [
    new Product(1, "iPhone 15 Pro", 30000000, 10, "Điện thoại", true),
    new Product(2, "Samsung Galaxy S24", 28000000, 0, "Điện thoại", true),
    new Product(3, "MacBook Air M2", 32000000, 5, "Laptop", true),
    new Product(4, "Tai nghe Sony WH-1000XM5", 8500000, 15, "Phụ kiện", true),
    new Product(5, "Ốp lưng iPhone", 500000, 50, "Phụ kiện", false),
    new Product(6, "Chuột Logitech MX Master 3", 2500000, 8, "Phụ kiện", true),
    new Product(7, "Dell XPS 13", 45000000, 3, "Laptop", true)
];

// In mảng gốc để kiểm tra
console.log("Danh sách sản phẩm gốc:");
console.table(products);

// Câu 3: Tạo mảng mới chỉ chứa name và price
const nameAndPrice = products.map(product => ({
    name: product.name,
    price: product.price
}));
console.log("\nCâu 3 - Mảng chỉ chứa name và price:");
console.table(nameAndPrice);

// Câu 4: Lọc sản phẩm còn hàng (quantity > 0)
const conHang = products.filter(p => p.quantity > 0);
console.log("\nCâu 4 - Sản phẩm còn hàng:");
console.table(conHang);

// Câu 5: Kiểm tra có ít nhất 1 sản phẩm giá > 30.000.000 không
const coSanPhamDat = products.some(p => p.price > 30000000);
console.log("\nCâu 5 - Có ít nhất 1 sản phẩm giá trên 30 triệu không?", coSanPhamDat);

// Câu 6: Kiểm tra tất cả sản phẩm "Phụ kiện" có đang bán không (isAvailable = true)
const phuKienDangBanHet = products
    .filter(p => p.category === "Phụ kiện")
    .every(p => p.isAvailable === true);

console.log("\nCâu 6 - Tất cả phụ kiện có đang bán không?", phuKienDangBanHet);

// Câu 7: Tính tổng giá trị kho hàng (price × quantity)
const tongGiaTriKho = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log("\nCâu 7 - Tổng giá trị kho hàng:", tongGiaTriKho.toLocaleString('vi-VN') + " VNĐ");

// Câu 8: Dùng for...of duyệt mảng và in: Tên - Danh mục - Trạng thái
console.log("\nCâu 8 - Duyệt bằng for...of:");
for (const p of products) {
    const trangThai = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${p.name} - ${p.category} - ${trangThai}`);
}

// Câu 9: Dùng for...in để in tên thuộc tính và giá trị (ví dụ với sản phẩm đầu tiên)
console.log("\nCâu 9 - Duyệt bằng for...in (sản phẩm đầu tiên):");
const sanPhamDau = products[0];
for (const key in sanPhamDau) {
    console.log(`${key}: ${sanPhamDau[key]}`);
}

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const tenDangBanConHang = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log("\nCâu 10 - Danh sách tên sản phẩm đang bán và còn hàng:");
console.log(tenDangBanConHang.join(", "));