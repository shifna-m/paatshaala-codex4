import mongoose from 'mongoose';
import Product from './models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const verifyCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const products = await Product.find({}, 'name category');
        console.log('--- Current Products and Categories ---');
        products.forEach(p => {
            console.log(`Product: "${p.name}", Category: "${p.category}"`);
        });

        const categories = await Product.distinct('category');
        console.log('--- Distinct Categories ---');
        console.log(categories);

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

verifyCategories();
