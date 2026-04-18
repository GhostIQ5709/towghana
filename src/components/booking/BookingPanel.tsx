import React from 'react';
import { useTowStore, VEHICLE_OPTIONS } from '@/store/towStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Car, Truck, Construction, Navigation, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
export const BookingPanel: React.FC = () => {
  const rideState = useTowStore((s) => s.rideState);
  const setRideState = useTowStore((s) => s.setRideState);
  const pickup = useTowStore((s) => s.pickup);
  const dropoff = useTowStore((s) => s.dropoff);
  const setDropoff = useTowStore((s) => s.setDropoff);
  const selectedVehicle = useTowStore((s) => s.selectedVehicle);
  const setSelectedVehicle = useTowStore((s) => s.setSelectedVehicle);
  const handleConfirm = () => {
    if (!dropoff) return;
    setRideState('searching');
    // Mock driver acceptance after 3 seconds
    setTimeout(() => {
      useTowStore.getState().setDriver({
        name: "Kojo Mensah",
        rating: 4.8,
        car: "Mercedes-Benz Atego",
        plate: "GW 4821-22",
        location: [5.612, -0.190]
      });
      useTowStore.getState().setRideState('accepted');
    }, 4000);
  };
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car': return <Car className="h-5 w-5" />;
      case 'Truck': return <Truck className="h-5 w-5" />;
      case 'TowerControl': return <Construction className="h-5 w-5" />;
      default: return <Car className="h-5 w-5" />;
    }
  };
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="absolute bottom-0 md:top-8 md:left-8 md:bottom-auto w-full md:w-96 z-10 px-4 pb-8 md:p-0"
    >
      <Card className="p-6 backdrop-blur-md bg-white/95 dark:bg-asphalt/95 border-none shadow-2xl rounded-3xl md:rounded-2xl space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
            <MapPin className="text-tow h-5 w-5" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground font-medium uppercase">Pickup</p>
              <p className="text-sm font-semibold truncate">{pickup?.address || 'Locating...'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl border border-input">
            <Navigation className="text-asphalt dark:text-white h-5 w-5" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground font-medium uppercase">Where to tow?</p>
              <Input
                placeholder="Enter destination"
                className="border-none bg-transparent p-0 h-auto focus-visible:ring-0 text-sm font-semibold"
                value={dropoff?.address || ''}
                onChange={(e) => setDropoff({ lat: 5.60, lng: -0.19, address: e.target.value })}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {VEHICLE_OPTIONS.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedVehicle(v)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-xl transition-all border-2",
                selectedVehicle?.id === v.id
                  ? "border-tow bg-tow/10"
                  : "border-transparent bg-secondary/50 hover:bg-secondary"
              )}
            >
              {getIcon(v.icon)}
              <span className="text-xs font-bold">{v.name}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between py-2 border-t">
          <div>
            <p className="text-xs text-muted-foreground font-medium">Estimated Cost</p>
            <p className="text-2xl font-black">₵ {selectedVehicle?.price || 0}.00</p>
          </div>
          <Button
            size="lg"
            disabled={!dropoff}
            onClick={handleConfirm}
            className="bg-tow hover:bg-tow-dark text-asphalt font-bold px-8 rounded-xl"
          >
            Confirm Tow
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};