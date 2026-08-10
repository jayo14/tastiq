export type ID = string;
export type ISODate = string;

export interface User { id: ID; name: string; email: string; avatarUrl?: string; createdAt: ISODate; }
export interface FoodPreference { id: ID; label: string; kind: 'flavour' | 'dietary' | 'allergen' | 'budget' | 'occasion'; weight: number; }
export interface TasteProfile { userId: ID; summary: string; matchScore: number; preferences: FoodPreference[]; updatedAt: ISODate; }
export interface Cuisine { id: ID; name: string; imageUrl?: string; }
export interface Ingredient { id: ID; name: string; allergens?: string[]; }
export interface Meal { id: ID; restaurantId: ID; name: string; description: string; imageUrl: string; price: number; currency: string; rating: number; ingredients: Ingredient[]; tags: string[]; }
export interface Restaurant { id: ID; name: string; cuisine: Cuisine; imageUrl: string; rating: number; deliveryMinutes: [number, number]; address: Address; }
export interface Recipe { id: ID; name: string; description: string; imageUrl: string; ingredients: Ingredient[]; durationMinutes: number; difficulty: 'easy' | 'medium' | 'hard'; }
export interface Recommendation { id: ID; meal: Meal; score: number; reasons: string[]; createdAt: ISODate; }
export interface ChatMessage { id: ID; role: 'user' | 'assistant'; content: string; createdAt: ISODate; }
export interface ChatSuggestion { id: ID; label: string; prompt: string; }
export interface OrderItem { id: ID; meal: Meal; quantity: number; unitPrice: number; }
export interface Order { id: ID; userId: ID; restaurant: Restaurant; items: OrderItem[]; status: 'draft' | 'placed' | 'accepted' | 'delivering' | 'delivered' | 'cancelled'; total: number; createdAt: ISODate; }
export interface Cart { restaurantId?: ID; items: OrderItem[]; updatedAt: ISODate; }
export interface PaymentMethod { id: ID; type: 'card' | 'bank' | 'cash'; label: string; isDefault: boolean; }
export interface Address { id: ID; label: string; line1: string; city: string; latitude?: number; longitude?: number; }
export interface AppNotification { id: ID; category: 'order' | 'recommendation' | 'restaurant' | 'promotion' | 'insight'; title: string; body: string; readAt?: ISODate; createdAt: ISODate; }
export type Notification = AppNotification;
export interface GroupMember { id: ID; userId: ID; name: string; status: 'invited' | 'joined' | 'declined'; }
export interface GroupDiningSession { id: ID; hostId: ID; members: GroupMember[]; restaurantId?: ID; status: 'draft' | 'voting' | 'complete'; }
export interface Review { id: ID; orderId: ID; mealRating: number; restaurantRating: number; overallRating: number; feedback: string[]; comment?: string; createdAt: ISODate; }
