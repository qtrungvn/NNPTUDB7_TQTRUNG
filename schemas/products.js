let mongoose = require('mongoose');

let productSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true
        },
        slug: {
            type: String,
            required: true,
            unique: true
        },
        price: {
            type: Number,
            default: 0
        },
        description: {
            type: String,
            default: ""
        },
        category: {
            type: mongoose.Types.ObjectId,
            ref:'category',
            required: true
        },
        images: {
            type: [String],
            default: ["https://smithcodistributing.com/wp-content/themes/hello-elementor/assets/default_product.png"]
        },
        isDeleted:{
            type:Boolean,
            default:false
        }
    }, {
    timestamps: true
})
productSchema.post('save', async function (doc, next) {
    try {
        const Inventory = mongoose.model('inventory');
        const existingInventory = await Inventory.findOne({ product: doc._id });
        
        if (!existingInventory) {
            await Inventory.create({
                product: doc._id,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });
        }
        next();
    } catch (error) {
        console.error('Lỗi khi tạo Inventory tự động:', error);
        next(error);
    }
});

module.exports = mongoose.model('product', productSchema)