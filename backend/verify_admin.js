import axios from 'axios';

const API_URL = 'http://localhost:5001/api/auth';
const ADMIN_CODE = 'admin123';

async function testAdminFlow() {
    try {
        console.log('--- Testing Admin Registration ---');
        const adminEmail = `admin_${Date.now()}@test.com`;
        const adminPass = 'password123';

        // 1. Register Admin
        console.log(`Registering admin: ${adminEmail}`);
        const regRes = await axios.post(`${API_URL}/admin-register`, {
            name: 'Test Admin',
            email: adminEmail,
            password: adminPass,
            adminCode: ADMIN_CODE
        });
        console.log('Admin Registered:', regRes.data.success);

        // 2. Login Admin WITHOUT Code (Should Fail)
        console.log('Attempting login WITHOUT admin code...');
        try {
            await axios.post(`${API_URL}/login`, {
                email: adminEmail,
                password: adminPass
            });
            console.error('❌ Failed: Login without code should have failed!');
        } catch (err) {
            console.log('✅ Success: Login without code failed as expected:', err.response?.data?.message);
        }

        // 3. Login Admin WITH Code (Should Success)
        console.log('Attempting login WITH admin code...');
        const loginRes = await axios.post(`${API_URL}/login`, {
            email: adminEmail,
            password: adminPass,
            adminCode: ADMIN_CODE
        });
        console.log('✅ Success: Login with code successful:', loginRes.data.success);
        const token = loginRes.data.token;

        // 4. Test User Management (Get Users)
        console.log('--- Testing User Management ---');
        const usersRes = await axios.get('http://localhost:5001/api/users', {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('✅ Success: Fetched users:', usersRes.data.length);

    } catch (error) {
        console.error('❌ Test Failed:', error.response?.data || error.message);
    }
}

testAdminFlow();
