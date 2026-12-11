
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Read the saved authentication token
export const getToken = () => localStorage.getItem("access_token");

// Save the authentication token
export const saveToken = (token) => {
  localStorage.setItem("access_token", token);
};

// Remove the authentication token
export const removeToken = () => {
  localStorage.removeItem("access_token");
};

// Send HTTP requests to the backend
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const message =
      typeof data === "object" && data !== null
        ? data.detail || data.message || "Something went wrong."
        : data || "Something went wrong.";

    throw new Error(message);
  }

  return data;
};

// Authentication APIs
export const authAPI = {
  register: (userData) =>
    apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
};

// Event management APIs
export const eventAPI = {
  getAll: () => apiRequest("/api/events/"),

  search: (query, category = "") => {
    const params = new URLSearchParams();

    if (query) params.append("q", query);
    if (category) params.append("category", category);

    return apiRequest(`/api/events/search?${params.toString()}`);
  },

  create: (eventData) =>
    apiRequest("/api/events/", {
      method: "POST",
      body: JSON.stringify(eventData),
    }),

  update: (eventId, eventData) =>
    apiRequest(`/api/events/${eventId}`, {
      method: "PUT",
      body: JSON.stringify(eventData),
    }),

  delete: (eventId) =>
    apiRequest(`/api/events/${eventId}`, {
      method: "DELETE",
    }),

  addSeats: (eventId, seats) =>
    apiRequest(`/api/events/${eventId}/add-seats`, {
      method: "POST",
      body: JSON.stringify({ seats }),
    }),

  book: (eventId, tickets) =>
    apiRequest(`/api/events/${eventId}/book`, {
      method: "POST",
      body: JSON.stringify({ tickets }),
    }),
};

// Booking APIs
export const bookingAPI = {
  getMyBookings: () => apiRequest("/api/bookings/me"),

  cancel: (bookingId) =>
    apiRequest(`/api/bookings/${bookingId}/cancel`, {
      method: "POST",
    }),
};
