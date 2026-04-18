export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type TowStatus =
  | 'searching'
  | 'accepted'
  | 'en_route'
  | 'arrived'
  | 'towing'
  | 'completed'
  | 'cancelled';
export type RideUIState = 
  | 'idle' 
  | 'selecting_destination' 
  | 'searching' 
  | 'active' 
  | 'completed';
export interface Location {
  lat: number;
  lng: number;
  address: string;
}
export interface VehicleOption {
  id: string;
  name: string;
  price: number;
  icon: string;
}
export interface User {
  id: string;
  name: string;
}
export interface Driver {
  id: string;
  name: string;
  rating: number;
  car: string;
  plate: string;
  location: [number, number];
}
export interface TowRequest {
  id: string;
  customerId: string;
  customerName: string;
  pickup: Location;
  dropoff: Location;
  vehicleType: string;
  price: number;
  status: TowStatus;
  driverId?: string;
  driver?: Driver;
  createdAt: number;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}