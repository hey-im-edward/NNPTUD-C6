# HƯỚNG DẪN HOÀN THÀNH YÊU CẦU INVENTORY (100 ĐIỂM)

## ✅ BƯỚC 1: MongoDB Atlas Setup (HOÀN THÀNH)
```
✓ Connection string cập nhật: app.js dòng 27
✓ Database: NNPTUD-C6 (tự động tạo)
✓ Collections sẽ tự động tạo khi thêm dữ liệu
```

---

## 📁 BƯỚC 2: Kiểm tra toàn bộ files đã tạo
```
schemas/
├── inventories.js          ✓ Tạo xong
├── products.js             ✓ Có sẵn
├── users.js
├── categories.js
└── roles.js

controllers/
├── inventories.js          ✓ Tạo xong
└── users.js

routes/
├── inventories.js          ✓ Tạo xong
├── products.js             ✓ Cập nhật: auto tạo/xóa inventory
└── ...

app.js                       ✓ Cập nhật: thêm route inventories
INVENTORY_API.md            ✓ Tài liệu API
```

---

## 🚀 BƯỚC 3: Test API trên Postman

### 3.1 Khởi động Server
```bash
npm start
```
Expect output:
```
MongoDB Atlas connected
listening on port 3000
```

### 3.2 Test Endpoints (theo thứ tự)

#### TEST 1: Tạo Product (tự động tạo Inventory)
```
METHOD: POST
URL: http://localhost:3000/api/v1/products
BODY (JSON):
{
  "title": "iPhone 15 Pro",
  "price": 25000000,
  "description": "Điện thoại cao cấp",
  "categoryId": "CATEGORY_ID_CỦA_BẠN",
  "images": ["https://example.com/iphone.jpg"]
}
```
**Lưu ý:** Bạn cần tạo category trước hoặc dùng ID của category có sẵn

**Capture kết quả:** Lưu Product ID

---

#### TEST 2: Get All Inventories (xem inventory vừa tạo)
```
METHOD: GET
URL: http://localhost:3000/api/v1/inventories
```
**Expected:** Thấy inventory có product được join kèm

---

#### TEST 3: Add Stock (Tăng kho)
```
METHOD: POST
URL: http://localhost:3000/api/v1/inventories/add-stock
BODY (JSON):
{
  "product": "PRODUCT_ID_TỪ_TEST_1",
  "quantity": 100
}
```
**Expected:** stock = 100, reserved = 0, soldCount = 0

---

#### TEST 4: Reservation (Khách đặt hàng)
```
METHOD: POST
URL: http://localhost:3000/api/v1/inventories/reservation
BODY (JSON):
{
  "product": "PRODUCT_ID",
  "quantity": 10
}
```
**Expected:** stock = 90, reserved = 10, soldCount = 0

---

#### TEST 5: Add Stock lần 2 (Nhập hàng thêm)
```
METHOD: POST
URL: http://localhost:3000/api/v1/inventories/add-stock
BODY (JSON):
{
  "product": "PRODUCT_ID",
  "quantity": 50
}
```
**Expected:** stock = 140, reserved = 10, soldCount = 0

---

#### TEST 6: Sold (Xác nhận đơn hàng)
```
METHOD: POST
URL: http://localhost:3000/api/v1/inventories/sold
BODY (JSON):
{
  "product": "PRODUCT_ID",
  "quantity": 10
}
```
**Expected:** stock = 140, reserved = 0, soldCount = 10

---

#### TEST 7: Remove Stock (Trả hàng/Giảm kho)
```
METHOD: POST
URL: http://localhost:3000/api/v1/inventories/remove-stock
BODY (JSON):
{
  "product": "PRODUCT_ID",
  "quantity": 20
}
```
**Expected:** stock = 120, reserved = 0, soldCount = 10

---

#### TEST 8: Get Inventory by ID
```
METHOD: GET
URL: http://localhost:3000/api/v1/inventories/ID_CỦA_INVENTORY
```
**Expected:** Inventory details kèm product info

---

### 3.3 **SCREENSHOT POSTMAN** 
- Chụp kết quả của tất cả 8 test requests
- Lưu các hình ảnh: test1.png, test2.png, ..., test8.png

---

## 💾 BƯỚC 4: Commit Code lên Git

### 4.1 Check status
```bash
git status
```

### 4.2 Add files
```bash
git add .
```

### 4.3 Commit với message
```bash
git commit -m "feat: add inventory management system

- Create inventory schema with product ref, stock, reserved, soldCount
- Add inventory controller with 7 functions
- Add inventory routes with 7 endpoints
- Auto-create inventory when creating product
- Auto-delete inventory when deleting product
- Update MongoDB connection to MongoDB Atlas"
```

### 4.4 Push lên GitHub
```bash
git push origin 20260313
```

---

## 📋 BƯỚC 5: Tạo Word Document Báo Cáo

### Cấu trúc Document:
```
1. TIÊU ĐỀ: Inventory Management System
2. MÔ TẢ MODEL:
   - Product: ObjectID, ref: product, required, unique
   - Stock: number, min 0
   - Reserved: number, min 0
   - SoldCount: number min 0

3. CHỨC NĂNG:
   - Mỗi khi tạo product thì sẽ tạo 1 inventory tương ứng ✓
   - Get all inventories (kèm product join) ✓
   - Get inventory by ID (kèm product join) ✓
   - Add stock ✓
   - Remove stock ✓
   - Reservation ✓
   - Sold ✓

4. API ENDPOINTS:
   [Bảng 8 endpoints + mô tả]

5. WORKFLOW DIAGRAM:
   Tạo Product → Auto tạo Inventory
   → Nhập hàng (AddStock)
   → Khách đặt (Reservation)
   → Xác nhận (Sold)
   → Trả hàng (RemoveStock)

6. SCREENSHOTS POSTMAN:
   - Test 1-8 results
   - Success responses

7. GIT COMMIT LOG:
   - Screenshot showing git log
```

---

## ⚠️ LƯU Ý QUAN TRỌNG

### Nếu Test thất bại:

**Error: Category not found**
```
→ Hãy tạo category trước:
POST /api/v1/categories
Body: { "name": "Electronics", "images": [...] }
→ Copy ID category vừa tạo
→ Dùng khi tạo product
```

**Error: Cannot read property 'save' of null**
```
→ Kiểm tra Product ID có đúng không
→ Kiểm tra kết nối MongoDB Atlas
→ Xem console server có lỗi gì
```

**Error: Connection timeout**
```
→ Kiểm tra IP Address của máy đã add vào MongoDB Atlas chưa
→ Hoặc thêm: 0.0.0.0/0 (Allow from anywhere)
```

---

## 🎯 CHECKLIST HOÀN THÀNH

- [ ] Cập nhật MongoDB Atlas connection string
- [ ] Chạy server: npm start
- [ ] Test tất cả 8 API endpoints trên Postman
- [ ] Chụp screenshots của Postman
- [ ] Commit code lên GitHub
- [ ] Tạo Word document báo cáo
- [ ] Kiểm tra Git log có commit message không

---

## 📊 POINT ALLOCATION (100 điểm)

| Yêu cầu | Điểm |
|---------|------|
| Inventory Model (chính xác) | 15 |
| Auto-create inventory khi tạo product | 15 |
| Get all + Get by ID (+ join) | 15 |
| Add stock + Remove stock | 15 |
| Reservation + Sold | 15 |
| API Documentation | 10 |
| Postman Screenshots | 10 |
| Git commit + Word report | 5 |
| **TOTAL** | **100** |

---

## 📞 CẦN GIÚP?
Kiểm tra INVENTORY_API.md để xem chi tiết tất cả endpoints
