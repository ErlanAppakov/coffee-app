const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Helper function for API requests
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Users API
export const usersAPI = {
  register: (userData) => fetchAPI('/users/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  login: (credentials) => fetchAPI('/users/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  getUser: (id) => fetchAPI(`/users/${id}`),
  updateUser: (id, userData) => fetchAPI(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),
};

// Products API
export const productsAPI = {
  getAll: () => fetchAPI('/products'),
  getByCategory: (category) => fetchAPI(`/products/${category}`),
};

// FAQ API
export const faqAPI = {
  getAll: () => fetchAPI('/faq'),
  getById: (id) => fetchAPI(`/faq/${id}`),
};

// Blog API
export const blogAPI = {
  getAll: () => fetchAPI('/blog'),
  getById: (id) => fetchAPI(`/blog/${id}`),
};

// Hero API
export const heroAPI = {
  getAll: () => fetchAPI('/hero'),
  getById: (id) => fetchAPI(`/hero/${id}`),
};

// Catalog API
export const catalogAPI = {
  getAll: () => fetchAPI('/catalog'),
  getById: (id) => fetchAPI(`/catalog/${id}`),
  getByCategory: (category) => fetchAPI(`/catalog/category/${category}`),
};

export default {
  users: usersAPI,
  products: productsAPI,
  faq: faqAPI,
  blog: blogAPI,
  hero: heroAPI,
  catalog: catalogAPI,
};

