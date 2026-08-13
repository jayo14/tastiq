/**
 * Tastiq service layer — all API calls go through apiFetch.
 * Screens import and call these functions directly;
 * the auth hooks manage tokens behind the scenes.
 */

import { apiFetch, tokenStore } from '@/lib/api-client';
import type {
  Address,
  AppNotification,
  Cart,
  Order,
  Recommendation,
  Review,
  TasteProfile,
  User,
} from '@/types/models';

// ─── Auth ────────────────────────────────────────────────────────────────

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export async function register(payload: {
  email: string;
  first_name: string;
  password: string;
  password_confirm: string;
}): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>('/auth/register/', {
    method: 'POST',
    body: JSON.stringify(payload),
    skipAuth: true,
  });
  await tokenStore.setTokens(data.access, data.refresh);
  return data;
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  const data = await apiFetch<AuthResponse>('/auth/login/', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
    skipAuth: true,
  });
  await tokenStore.setTokens(data.access, data.refresh);
  return data;
}

export async function logout(): Promise<void> {
  const refresh = await tokenStore.getRefresh();
  try {
    await apiFetch('/auth/logout/', {
      method: 'POST',
      body: JSON.stringify({ refresh }),
    });
  } finally {
    await tokenStore.clear();
  }
}

export async function getMe(): Promise<User> {
  return apiFetch<User>('/auth/me/');
}

export async function updateMe(data: Partial<User>): Promise<User> {
  return apiFetch<User>('/auth/me/', { method: 'PATCH', body: JSON.stringify(data) });
}

// ─── Taste profile ────────────────────────────────────────────────────────

export async function getTasteProfile(): Promise<TasteProfile> {
  return apiFetch<TasteProfile>('/taste-profile/');
}

export async function saveOnboarding(data: {
  flavours: string[];
  dietary?: string[];
  budget?: string;
}): Promise<TasteProfile> {
  return apiFetch<TasteProfile>('/taste-profile/onboarding/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ─── Restaurants ──────────────────────────────────────────────────────────

export async function getRestaurants(params?: { search?: string; category?: string }) {
  const qs = new URLSearchParams(
    Object.entries(params ?? {}).filter(([, v]) => Boolean(v)) as [string, string][]
  ).toString();
  return apiFetch(`/restaurants/${qs ? `?${qs}` : ''}`, { skipAuth: true });
}

export async function getRestaurant(slug: string) {
  return apiFetch(`/restaurants/${slug}/`, { skipAuth: true });
}

export async function getMeals(params?: { search?: string; tag?: string }) {
  const qs = new URLSearchParams(
    Object.entries(params ?? {}).filter(([, v]) => Boolean(v)) as [string, string][]
  ).toString();
  return apiFetch(`/restaurants/meals/${qs ? `?${qs}` : ''}`, { skipAuth: true });
}

export async function getMeal(slug: string) {
  return apiFetch(`/restaurants/meals/${slug}/`, { skipAuth: true });
}

export async function getRestaurantAvailability(slug: string, date?: string) {
  const qs = date ? `?date=${date}` : '';
  return apiFetch(`/restaurants/${slug}/availability/${qs}`);
}

// ─── Reservations ─────────────────────────────────────────────────────────

export interface CreateReservationPayload {
  restaurant_id: string;
  date: string;    // YYYY-MM-DD
  time: string;    // HH:MM
  party_size: number;
  special_requests?: string;
}

export async function createReservation(payload: CreateReservationPayload) {
  return apiFetch('/reservations/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getReservations() {
  return apiFetch('/reservations/');
}

export async function cancelReservation(id: string) {
  return apiFetch(`/reservations/${id}/cancel/`, { method: 'POST' });
}

// ─── Reviews ─────────────────────────────────────────────────────────────

export async function submitReview(
  review: Omit<Review, 'id' | 'createdAt'>
): Promise<Review> {
  return apiFetch<Review>('/reviews/', {
    method: 'POST',
    body: JSON.stringify({
      restaurant: review.orderId, // orderId used as restaurantId in v1
      meal_rating: review.mealRating,
      restaurant_rating: review.restaurantRating,
      overall_rating: review.overallRating,
      feedback: review.feedback,
      comment: review.comment ?? '',
    }),
  });
}

// ─── AI agent ────────────────────────────────────────────────────────────

export interface ChatHistory {
  role: 'user' | 'assistant';
  content: string;
}

export async function sendChatMessage(
  message: string,
  history: ChatHistory[] = []
): Promise<{ items: unknown[] }> {
  return apiFetch('/ai/chat/', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
}

export async function getAIRecommendations(limit = 3) {
  return apiFetch(`/ai/recommendations/?limit=${limit}`);
}

// ─── Notifications (stub — no backend model yet) ───────────────────────

export async function getNotifications(): Promise<AppNotification[]> {
  // Not yet implemented in backend; return empty list gracefully
  return [];
}
