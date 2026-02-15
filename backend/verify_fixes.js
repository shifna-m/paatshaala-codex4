import axios from 'axios';

const API_BASE = 'http://localhost:5001/api/products';

async function verifyCategoryFixes() {
    try {
        console.log('--- Testing Case Insensitivity ---');

        // Test exact match
        const exact = await axios.get(`${API_BASE}/category/Jewellery`);
        console.log(`"Jewellery": ${exact.data.length} products found`);

        // Test lowercase match
        const lower = await axios.get(`${API_BASE}/category/jewellery`);
        console.log(`"jewellery": ${lower.data.length} products found`);

        if (exact.data.length === lower.data.length && exact.data.length > 0) {
            console.log('✅ Success: Backend search is case-insensitive.');
        } else {
            console.error('❌ Failure: Mismatch or no products found.');
        }

        console.log('\n--- Testing Previous Mismatches ---');
        // Test "Men's Fashion" (DB Value)
        const mens = await axios.get(`${API_BASE}/category/Men's Fashion`); // URL encoding handled by axios? usually
        console.log(`"Men's Fashion": ${mens.data.length} products found`);

        if (mens.data.length > 0) {
            console.log('✅ Success: "Men\'s Fashion" works.');
        } else {
            console.error('❌ Failure: "Men\'s Fashion" not found.');
        }

    } catch (error) {
        console.error('Test Failed:', error.message);
    }
}

verifyCategoryFixes();
