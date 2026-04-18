import { create } from 'zustand';
export type RideState = 'idle' | 'selecting_destination' | 'confirming' | 'searching' | 'accepted' | 'arriving' | 'completed';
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
export interface Driver {
  name: string;
  rating: number;
  car: string;
  plate: string;
  location: [number, number];
}
interface TowState {
  rideState: RideState;
  pickup: Location | null;
  dropoff: Location | null;
  selectedVehicle: VehicleOption | null;
  driver: Driver | null;
  // Actions
  setRideState: (state: RideState) => void;
  setPickup: (loc: Location | null) => void;
  setDropoff: (loc: Location | null) => void;
  setSelectedVehicle: (vehicle: VehicleOption | null) => void;
  setDriver: (driver: Driver | null) => void;
  reset: () => void;
}
export const VEHICLE_OPTIONS: VehicleOption[] = [
  { id: 'small', name: 'Small Car', price: 120, icon: 'Car' },
  { id: 'suv', name: 'SUV/Van', price: 250, icon: 'Truck' },
  { id: 'heavy', name: 'Heavy Duty', price: 500, icon: 'TowerControl' },
];
export const useTowStore = create<TowState>((set) => ({
  rideState: 'idle',
  pickup: { lat: 5.6037, lng: -0.1870, address: 'Accra Mall' },
  dropoff: null,
  selectedVehicle: VEHICLE_OPTIONS[0],
  driver: null,
  setRideState: (rideState) => set({ rideState }),
  setPickup: (pickup) => set({ pickup }),
  setDropoff: (dropoff) => set({ dropoff }),
  setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }),
  setDriver: (driver) => set({ driver }),
  reset: () => set({
    rideState: 'idle',
    dropoff: null,
    driver: null,
  }),
}));