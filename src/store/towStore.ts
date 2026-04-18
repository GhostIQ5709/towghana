import { create } from 'zustand';
import { api } from '@/lib/api-client';
import type { Location, VehicleOption, Driver, TowRequest, TowStatus, RideUIState } from '@shared/types';
export const VEHICLE_OPTIONS: VehicleOption[] = [
  { id: 'small', name: 'Small Car', price: 120, icon: 'Car' },
  { id: 'suv', name: 'SUV/Van', price: 250, icon: 'Truck' },
  { id: 'heavy', name: 'Heavy Duty', price: 500, icon: 'TowerControl' },
];
interface TowState {
  activeRequestId: string | null;
  currentRequest: TowRequest | null;
  rideState: RideUIState;
  pickup: Location | null;
  dropoff: Location | null;
  selectedVehicle: VehicleOption | null;
  // Actions
  setPickup: (loc: Location | null) => void;
  setDropoff: (loc: Location | null) => void;
  setSelectedVehicle: (vehicle: VehicleOption | null) => void;
  setRideState: (state: RideUIState) => void;
  createRequest: () => Promise<void>;
  syncRequest: () => Promise<void>;
  acceptJob: (requestId: string, driver: Driver) => Promise<void>;
  updateJobStatus: (requestId: string, status: TowStatus) => Promise<void>;
  updateLocation: (requestId: string, lat: number, lng: number) => Promise<void>;
  reset: () => void;
}
export const useTowStore = create<TowState>((set, get) => ({
  activeRequestId: null,
  currentRequest: null,
  rideState: 'idle',
  pickup: { lat: 5.6037, lng: -0.1870, address: 'Accra Mall' },
  dropoff: null,
  selectedVehicle: VEHICLE_OPTIONS[0],
  setPickup: (pickup) => set({ pickup }),
  setDropoff: (dropoff) => set({ dropoff, rideState: dropoff ? 'selecting_destination' : 'idle' }),
  setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }),
  setRideState: (rideState) => set({ rideState }),
  createRequest: async () => {
    const { pickup, dropoff, selectedVehicle } = get();
    if (!pickup || !dropoff || !selectedVehicle) return;
    try {
      const res = await api<TowRequest>('/api/requests', {
        method: 'POST',
        body: JSON.stringify({
          pickup,
          dropoff,
          vehicleType: selectedVehicle.id,
          price: selectedVehicle.price,
          customerName: "Kofi Ghana"
        })
      });
      set({ activeRequestId: res.id, currentRequest: res, rideState: 'searching' });
    } catch (err) {
      console.error("Failed to create request", err);
    }
  },
  syncRequest: async () => {
    const { activeRequestId } = get();
    if (!activeRequestId) return;
    try {
      const res = await api<TowRequest>(`/api/requests/${activeRequestId}`);
      set({ 
        currentRequest: res,
        rideState: res.status === 'completed' ? 'completed' : (res.status === 'searching' ? 'searching' : 'active')
      });
    } catch (err) {
      console.error("Sync failed", err);
    }
  },
  acceptJob: async (requestId, driver) => {
    try {
      await api(`/api/requests/${requestId}/accept`, {
        method: 'POST',
        body: JSON.stringify(driver)
      });
      await get().syncRequest();
    } catch (err) {
      console.error("Accept failed", err);
    }
  },
  updateJobStatus: async (requestId, status) => {
    try {
      await api(`/api/requests/${requestId}/status`, {
        method: 'POST',
        body: JSON.stringify({ status })
      });
      await get().syncRequest();
    } catch (err) {
      console.error("Status update failed", err);
    }
  },
  updateLocation: async (requestId, lat, lng) => {
    try {
      await api(`/api/requests/${requestId}/location`, {
        method: 'POST',
        body: JSON.stringify({ lat, lng })
      });
    } catch (err) {
      console.error("Location update failed", err);
    }
  },
  reset: () => set({
    activeRequestId: null,
    currentRequest: null,
    rideState: 'idle',
    dropoff: null,
  }),
}));