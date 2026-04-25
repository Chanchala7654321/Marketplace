const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },      // e.g., "iPhone 13" or "Swift VXI"
    detail: { type: String, required: true },    // The long description
    category: { type: String, required: true },  // e.g., "Electronics" or "Cars"
    subcategory: { type: String },               // e.g., "Mobile Phones" or "Hatchback"
    country: { type: String, required: true, default: "India" },
    state: { type: String, required: true },
    city: { type: String, required: true },
    area: { type: String, required: true },      // This is the "Neighbourhood"
    price: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
},

    {
        timestamps: true,     // createdAt और updatedAt अपने आप जुड़ेंगे
        versionKey: false     // __v field हट जाएगी
    }


);

module.exports = mongoose.model('product', ProductSchema);