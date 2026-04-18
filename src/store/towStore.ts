import { create } from 'zustand';
import { api } from '@/lib/api-client';
import type { Location, VehicleOption, Driver, TowRequest, TowStatus } from '@shared/types';
export const VEHICLE_OPTIONS: VehicleOption[] = [
  { id: 'small', name: 'Small Car', price: 120, icon: 'Car' },
  { id: 'suv', name: 'SUV/Van', price: 250, icon: 'Truck' },
  { id: 'heavy', name: 'Heavy Duty', price: 500, icon: 'TowerControl' },
];
interface TowState {
  activeRequestId: string | null;
  currentRequest: TowRequest | null;
  pickup: Location | null;
  dropoff: Location | null;
  selectedVehicle: VehicleOption | null;
  // Actions
  setPickup: (loc: Location | null) => void;
  setDropoff: (loc: Location | null) => void;
  setSelectedVehicle: (vehicle: VehicleOption | null) => void;
  createRequest: () => Promise<void>;
  syncRequest: () => Promise<void>;
  acceptJob: (requestId: string, driver: Driver) => Promise<void>;
  updateJobStatus: (requestId: string, status: TowStatus) => Promise<void>;
  reset: () => void;
}
export const useTowStore = create<TowState>((set, get) => ({
  activeRequestId: null,
  currentRequest: null,
  pickup: { lat: 5.6037, lng: -0.1870, address: 'Accra Mall' },
  dropoff: null,
  selectedVehicle: VEHICLE_OPTIONS[0],
  setPickup: (pickup) => set({ pickup }),
  setDropoff: (dropoff) => set({ dropoff }),
  setSelectedVehicle: (selectedVehicle) => set({ selectedVehicle }),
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
      set({ activeRequestId: res.id, currentRequest: res });
    } catch (err) {
      console.error("Failed to create request", err);
    }
  },
  syncRequest: async () => {
    const { activeRequestId } = get();
    if (!activeRequestId) return;
    try {
      const res = await api<TowRequest>(`/api/requests/${activeRequestId}`);
      set({ currentRequest: res });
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
    } catch (err) {
      console.error("Status update failed", err);
    }
  },
  reset: () => set({
    activeRequestId: null,
    currentRequest: null,
    dropoff: null,
  }),
}));