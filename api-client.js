/**
 * KingdomQuest API Client
 * Centralized API communication with authentication
 * Place this in the root directory or js/ folder
 */

const API_CLIENT = {
    BASE_URL: 'http://localhost/KingdomQuest-Website/backend/api',
    
    // Get stored authentication token
    getToken: () => localStorage.getItem('kq_token'),
    
    // Get stored user ID
    getUserId: () => localStorage.getItem('user_id'),
    
    // Get authorization headers
    headers: () => ({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_CLIENT.getToken()}`
    }),
    
    // Check if user is authenticated
    isAuthenticated: () => {
        return !!API_CLIENT.getToken();
    },
    
    // Clear authentication
    logout: () => {
        localStorage.removeItem('kq_token');
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_name');
        window.location.href = 'auth.html';
    },
    
    // ==================== AUTHENTICATION ====================
    auth: {
        login: async (email, password) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/auth.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'login',
                        identifier: email,
                        password: password
                    })
                });
                
                const data = await response.json();
                
                if (data.success && data.data) {
                    localStorage.setItem('kq_token', data.data.token);
                    localStorage.setItem('user_id', data.data.user_id);
                    localStorage.setItem('user_name', data.data.name || email);
                }
                
                return data;
            } catch (error) {
                console.error('Login error:', error);
                return { success: false, message: error.message };
            }
        },
        
        signup: async (userData) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/auth.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'signup',
                        ...userData
                    })
                });
                
                return await response.json();
            } catch (error) {
                console.error('Signup error:', error);
                return { success: false, message: error.message };
            }
        },
        
        logout: () => {
            API_CLIENT.logout();
        }
    },
    
    // ==================== PROPERTIES ====================
    properties: {
        list: async (filters = {}) => {
            try {
                const params = new URLSearchParams(filters);
                const response = await fetch(`${API_CLIENT.BASE_URL}/properties.php?action=list&${params}`);
                return await response.json();
            } catch (error) {
                console.error('Properties list error:', error);
                return { success: false, message: error.message, data: [] };
            }
        },
        
        detail: async (id) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/properties.php?action=detail&id=${id}`);
                return await response.json();
            } catch (error) {
                console.error('Properties detail error:', error);
                return { success: false, message: error.message };
            }
        },
        
        create: async (formData) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/properties.php?action=create`, {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${API_CLIENT.getToken()}` },
                    body: formData // FormData for file uploads
                });
                return await response.json();
            } catch (error) {
                console.error('Properties create error:', error);
                return { success: false, message: error.message };
            }
        },
        
        update: async (id, data) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/properties.php?action=update&id=${id}`, {
                    method: 'POST',
                    headers: API_CLIENT.headers(),
                    body: JSON.stringify(data)
                });
                return await response.json();
            } catch (error) {
                console.error('Properties update error:', error);
                return { success: false, message: error.message };
            }
        }
    },
    
    // ==================== PAYMENTS ====================
    payments: {
        processCard: async (bookingId, amount, token) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/payments.php?action=process_card`, {
                    method: 'POST',
                    headers: API_CLIENT.headers(),
                    body: JSON.stringify({
                        booking_id: bookingId,
                        amount: amount,
                        token: token
                    })
                });
                return await response.json();
            } catch (error) {
                console.error('Card payment error:', error);
                return { success: false, message: error.message };
            }
        },
        
        processMpesa: async (bookingId, phone, amount) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/payments.php?action=process_mpesa`, {
                    method: 'POST',
                    headers: API_CLIENT.headers(),
                    body: JSON.stringify({
                        booking_id: bookingId,
                        phone: phone,
                        amount: amount
                    })
                });
                return await response.json();
            } catch (error) {
                console.error('M-Pesa payment error:', error);
                return { success: false, message: error.message };
            }
        },
        
        processEcocash: async (bookingId, phone, amount) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/payments.php?action=process_ecocash`, {
                    method: 'POST',
                    headers: API_CLIENT.headers(),
                    body: JSON.stringify({
                        booking_id: bookingId,
                        phone: phone,
                        amount: amount
                    })
                });
                return await response.json();
            } catch (error) {
                console.error('EcoCash payment error:', error);
                return { success: false, message: error.message };
            }
        }
    },
    
    // ==================== SEARCH ====================
    search: {
        advanced: async (filters) => {
            try {
                const params = new URLSearchParams(filters);
                const response = await fetch(`${API_CLIENT.BASE_URL}/search.php?action=search&${params}`);
                return await response.json();
            } catch (error) {
                console.error('Search error:', error);
                return { success: false, message: error.message, data: [] };
            }
        },
        
        autocomplete: async (term) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/search.php?action=autocomplete&term=${encodeURIComponent(term)}`);
                return await response.json();
            } catch (error) {
                console.error('Autocomplete error:', error);
                return { success: false, message: error.message, data: [] };
            }
        }
    },
    
    // ==================== BOOKINGS ====================
    bookings: {
        create: async (bookingData) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/bookings.php?action=create`, {
                    method: 'POST',
                    headers: API_CLIENT.headers(),
                    body: JSON.stringify(bookingData)
                });
                return await response.json();
            } catch (error) {
                console.error('Booking create error:', error);
                return { success: false, message: error.message };
            }
        },
        
        list: async () => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/bookings.php?action=list`, {
                    method: 'GET',
                    headers: API_CLIENT.headers()
                });
                return await response.json();
            } catch (error) {
                console.error('Bookings list error:', error);
                return { success: false, message: error.message, data: [] };
            }
        },
        
        detail: async (id) => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/bookings.php?action=detail&id=${id}`, {
                    method: 'GET',
                    headers: API_CLIENT.headers()
                });
                return await response.json();
            } catch (error) {
                console.error('Booking detail error:', error);
                return { success: false, message: error.message };
            }
        }
    },
    
    // ==================== ADMIN ====================
    admin: {
        getDashboard: async () => {
            try {
                const response = await fetch(`${API_CLIENT.BASE_URL}/admin/dashboard.php?action=stats`, {
                    method: 'GET',
                    headers: API_CLIENT.headers()
                });
                return await response.json();
            } catch (error) {
                console.error('Dashboard error:', error);
                return { success: false, message: error.message };
            }
        },
        
        getAnalytics: async (filters = {}) => {
            try {
                const params = new URLSearchParams(filters);
                const response = await fetch(`${API_CLIENT.BASE_URL}/admin/analytics.php?${params}`, {
                    method: 'GET',
                    headers: API_CLIENT.headers()
                });
                return await response.json();
            } catch (error) {
                console.error('Analytics error:', error);
                return { success: false, message: error.message };
            }
        }
    }
};