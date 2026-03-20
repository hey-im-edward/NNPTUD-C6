# Inventory API Documentation

## Base URL
```
/api/v1/inventories
```

## Endpoints

### 1. GET - Lấy tất cả Inventory (kèm Product details)
```
GET /api/v1/inventories
```
**Response:**
```json
[
  {
    "_id": "inventory_id",
    "product": {
      "_id": "product_id",
      "title": "Product Title",
      "slug": "product-slug",
      "price": 100000,
      "category": "category_id",
      "images": ["url1", "url2"]
    },
    "stock": 100,
    "reserved": 10,
    "soldCount": 50,
    "createdAt": "2024-03-20T...",
    "updatedAt": "2024-03-20T..."
  }
]
```

---

### 2. GET - Lấy Inventory theo ID (kèm Product details)
```
GET /api/v1/inventories/:id
```
**Parameters:**
- `:id` - Inventory ID

**Response:** Single inventory object (như trên)

---

### 3. GET - Lấy Inventory theo Product ID
```
GET /api/v1/inventories/product/:productId
```
**Parameters:**
- `:productId` - Product ID

**Response:** Single inventory object (như trên)

---

### 4. POST - Thêm Stock
```
POST /api/v1/inventories/add-stock
```
**Request Body:**
```json
{
  "product": "product_id",
  "quantity": 50
}
```
**Response:** Updated inventory object

---

### 5. POST - Giảm Stock
```
POST /api/v1/inventories/remove-stock
```
**Request Body:**
```json
{
  "product": "product_id",
  "quantity": 20
}
```
**Note:** Sẽ lỗi nếu stock hiện tại < quantity
**Response:** Updated inventory object

---

### 6. POST - Reservation (Giảm stock, tăng reserved)
```
POST /api/v1/inventories/reservation
```
**Request Body:**
```json
{
  "product": "product_id",
  "quantity": 10
}
```
**Description:** Khi khách hàng đặt hàng/giữ chỗ sản phẩm, gọi API này
- Stock sẽ giảm 10
- Reserved sẽ tăng 10

**Response:** Updated inventory object

---

### 7. POST - Sold (Giảm reserved, tăng soldCount)
```
POST /api/v1/inventories/sold
```
**Request Body:**
```json
{
  "product": "product_id",
  "quantity": 10
}
```
**Description:** Khi order được confirm/hoàn thành, gọi API này
- Reserved sẽ giảm 10
- SoldCount sẽ tăng 10

**Response:** Updated inventory object

---

## Quy Trình Workflow

1. **Tạo Product** → Tự động tạo Inventory (stock=0, reserved=0, soldCount=0)
   ```
   POST /api/v1/products
   ```

2. **Nhập hàng** → Thêm stock
   ```
   POST /api/v1/inventories/add-stock
   ```

3. **Khách đặt hàng** → Reservation
   ```
   POST /api/v1/inventories/reservation
   ```

4. **Khách hủy** → Đối với reserved: Remove từ reserved, thêm lại vào stock
   ```
   POST /api/v1/inventories/add-stock (để thêm lại stock)
   // Sau đó update inventory record trực tiếp để giảm reserved
   ```

5. **Hoàn thành đơn hàng** → Sold
   ```
   POST /api/v1/inventories/sold
   ```

6. **Xóa Product** → Tự động xóa Inventory
   ```
   DELETE /api/v1/products/:id
   ```

---

## Error Handling

| Error | Status | Message |
|-------|--------|---------|
| Product/Inventory không tìm thấy | 404 | "INVENTORY NOT FOUND" |
| Thiếu tham số | 400 | "Product ID and quantity are required" |
| Stock không đủ | 500 | "Insufficient stock available" |
| Reserved không đủ | 500 | "Insufficient reserved stock for sale" |

---

## Inventory Object Structure

```json
{
  "_id": ObjectId,
  "product": ObjectId (ref: Product),
  "stock": Number (>= 0),
  "reserved": Number (>= 0),
  "soldCount": Number (>= 0),
  "createdAt": Date,
  "updatedAt": Date
}
```

---

## Validation Rules

- **stock, reserved, soldCount**: Không được < 0
- **product**: Bắt buộc, duy nhất (unique)
- **quantity** (trong request): Phải > 0
