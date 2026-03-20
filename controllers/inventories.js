const Inventory = require('../schemas/inventories');

exports.getAllInventories = async (req, res) => {
    try {
        const inventories = await Inventory.find().populate('product');
        res.status(200).json({ success: true, data: inventories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getInventoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const inventory = await Inventory.findById(id).populate('product');
        
        if (!inventory) {
            return res.status(404).json({ success: false, message: 'Không tìm thấy Inventory' });
        }
        
        res.status(200).json({ success: true, data: inventory });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.addStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        
        const inventory = await Inventory.findOneAndUpdate(
            { product: product },
            { $inc: { stock: quantity } },
            { new: true, runValidators: true }
        );

        if (!inventory) return res.status(404).json({ success: false, message: 'Inventory không tồn tại' });
        
        res.status(200).json({ success: true, data: inventory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.removeStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            { $inc: { stock: -quantity } },
            { new: true }
        );

        if (!inventory) {
            return res.status(400).json({ success: false, message: 'Không tìm thấy inventory hoặc số lượng tồn kho không đủ để giảm' });
        }
        
        res.status(200).json({ success: true, data: inventory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.reservationStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            { 
                $inc: { 
                    stock: -quantity, 
                    reserved: quantity 
                } 
            },
            { new: true }
        );

        if (!inventory) {
            return res.status(400).json({ success: false, message: 'Số lượng tồn kho không đủ để đặt trước hoặc không tìm thấy inventory' });
        }
        
        res.status(200).json({ success: true, data: inventory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.soldStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;

        const inventory = await Inventory.findOneAndUpdate(
            { product: product, reserved: { $gte: quantity } },
            { 
                $inc: { 
                    reserved: -quantity, 
                    soldCount: quantity 
                } 
            },
            { new: true }
        );

        if (!inventory) {
            return res.status(400).json({ success: false, message: 'Hàng chưa được đặt trước đủ số lượng hoặc inventory không tồn tại' });
        }
        
        res.status(200).json({ success: true, data: inventory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
