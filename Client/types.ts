/**
 * Type Definitions for Lumina E-commerce
 * 
 * These types define the data structures used throughout the app.
 * Backend developer: API responses should match these structures.
 */

// ============================================
// Product Types
// ============================================

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: number;
  reviewsCount: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

// ============================================
// User Types
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar: string;
}

// ============================================
// Order Types
// ============================================

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  shippingInfo: {
    firstName?: string;
    lastName?: string;
    address: string;
    city: string;
    zip: string;
  };
  trackingNumber?: string;
}

// ============================================
// Review Types
// ============================================

export interface Review {
  id: string;
  userId?: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

// ============================================
// API Response Types (for backend developer)
// ============================================

/** Standard API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/** Paginated response */
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/** Auth response with token */
export interface AuthResponse {
  user: User;
  token: string;
}

/** Error response */
export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
