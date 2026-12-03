
const API_BASE_URL = "http://localhost:3000";

export async function fetchNotices() {
  const response = await fetch(`${API_BASE_URL}/notices`);

  if (!response.ok) {
    throw new Error("Failed to fetch notices. Please try again.");
  }

  return response.json();
}

export async function fetchEvents() {
  const response = await fetch(`${API_BASE_URL}/events`);

  if (!response.ok) {
    throw new Error("Failed to fetch events. Please try again.");
  }

  return response.json();
}
