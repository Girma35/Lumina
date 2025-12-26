/**
 * API Configuration & Service
 * 
 * This file provides the base configuration for API calls.
 * Backend developer: Update API_BASE_URL when the backend is ready.
 */

// Base URL for API - update this when backend is ready
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

/**
 * Get auth token from storage
 */
export const getAuthToken = (): string | null => {
    return localStorage.getItem('lumina_auth_token');
};

/**
 * Set auth token in storage
 */
export const setAuthToken = (token: string): void => {
    localStorage.setItem('lumina_auth_token', token);
};

/**
 * Remove auth token from storage
 */
export const removeAuthToken = (): void => {
    localStorage.removeItem('lumina_auth_token');
};

/**
 * Make an API request with proper headers
 * 
 * @param endpoint - API endpoint (e.g., '/products')
 * @param options - Fetch options
 * @returns Promise with the response data
 */
export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers as Record<string, string>,
    };

    // Add auth token if available
    const token = getAuthToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * API endpoints reference for backend developer
 * 
 * AUTH:
 * - POST /auth/login      - Login user
 * - POST /auth/register   - Register user
 * - POST /auth/logout     - Logout user
 * - GET  /auth/me         - Get current user
 * 
 * PRODUCTS:
 * - GET  /products        - Get all products (supports ?category, ?search, ?minPrice, ?maxPrice, ?sort)
 * - GET  /products/:id    - Get single product
 * - GET  /products/categories - Get all categories
 * 
 * CART:
 * - GET    /cart              - Get user's cart
 * - POST   /cart/items        - Add item to cart
 * - PATCH  /cart/items/:id    - Update item quantity
 * - DELETE /cart/items/:id    - Remove item from cart
 * - DELETE /cart              - Clear cart
 * 
 * ORDERS:
 * - GET  /orders          - Get user's orders
 * - GET  /orders/:id      - Get single order
 * - POST /orders          - Create new order
 * 
 * ADMIN:
 * - GET  /admin/stats     - Dashboard statistics
 * - GET  /admin/orders    - All orders
 * - PATCH /admin/orders/:id - Update order status
 * - POST /admin/products  - Create product
 * - PUT  /admin/products/:id - Update product
 * - DELETE /admin/products/:id - Delete product
 */
