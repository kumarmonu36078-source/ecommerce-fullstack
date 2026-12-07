import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Category title is required"],
        trim: true,
        maxlength: 100,
    },
    image: {
        public_id: String,
        secure_url: String, // 'sacure_url' spelling theek kar lein (secure_url)
    },
    isPublic: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

const Category = mongoose.model("Category", categorySchema);

export default Category;