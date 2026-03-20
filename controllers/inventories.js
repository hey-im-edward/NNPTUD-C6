let inventoryModel = require('../schemas/inventories');
let productModel = require('../schemas/products');

module.exports = {
    // Tạo inventory mới khi tạo product
    CreateInventory: async function (productId) {
        try {
            let newInventory = new inventoryModel({
                product: productId,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });
            return await newInventory.save();
        } catch (error) {
            console.error("Error creating inventory:", error);
            throw error;
        }
    },

    // Lấy tất cả inventory (join product)
    GetAllInventories: async function () {
        try {
            return await inventoryModel
                .find({})
                .populate({
                    path: 'product',
                    select: 'title slug price category images'
                });
        } catch (error) {
            console.error("Error getting all inventories:", error);
            throw error;
        }
    },

    // Lấy inventory theo ID (join product)
    GetInventoryById: async function (id) {
        try {
            return await inventoryModel
                .findById(id)
                .populate({
                    path: 'product',
                    select: 'title slug price category images'
                });
        } catch (error) {
            console.error("Error getting inventory by ID:", error);
            throw error;
        }
    },

    // Lấy inventory theo Product ID
    GetInventoryByProductId: async function (productId) {
        try {
            return await inventoryModel
                .findOne({ product: productId })
                .populate({
                    path: 'product',
                    select: 'title slug price category images'
                });
        } catch (error) {
            console.error("Error getting inventory by product ID:", error);
            throw error;
        }
    },

    // Thêm stock
    AddStock: async function (productId, quantity) {
        try {
            if (quantity < 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            inventory.stock += quantity;
            return await inventory.save();
        } catch (error) {
            console.error("Error adding stock:", error);
            throw error;
        }
    },

    // Giảm stock
    RemoveStock: async function (productId, quantity) {
        try {
            if (quantity < 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.stock < quantity) {
                throw new Error("Insufficient stock available");
            }
            inventory.stock -= quantity;
            return await inventory.save();
        } catch (error) {
            console.error("Error removing stock:", error);
            throw error;
        }
    },

    // Reservation: giảm stock, tăng reserved
    ReserveStock: async function (productId, quantity) {
        try {
            if (quantity < 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.stock < quantity) {
                throw new Error("Insufficient stock for reservation");
            }
            inventory.stock -= quantity;
            inventory.reserved += quantity;
            return await inventory.save();
        } catch (error) {
            console.error("Error reserving stock:", error);
            throw error;
        }
    },

    // Sold: giảm reserved, tăng soldCount
    SoldItem: async function (productId, quantity) {
        try {
            if (quantity < 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.reserved < quantity) {
                throw new Error("Insufficient reserved stock for sale");
            }
            inventory.reserved -= quantity;
            inventory.soldCount += quantity;
            return await inventory.save();
        } catch (error) {
            console.error("Error recording sold item:", error);
            throw error;
        }
    },

    // Delete inventory (khi xóa product)
    DeleteInventory: async function (productId) {
        try {
            return await inventoryModel.findOneAndDelete({ product: productId });
        } catch (error) {
            console.error("Error deleting inventory:", error);
            throw error;
        }
    }
};
