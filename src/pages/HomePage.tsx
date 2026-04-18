import React from 'react';
import { MapArea } from '@/components/MapArea';
import { BookingPanel } from '@/components/booking/BookingPanel';
import { SearchingState } from '@/components/booking/SearchingState';
import { ActiveRidePanel } from '@/components/booking/ActiveRidePanel';
import { useTowStore } from '@/store/towStore';
import { AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { User, Bell, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export function HomePage() {
  const rideState = useTowStore((s) => s.rideState);
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      {/* Background Map */}
      <MapArea />
      {/* Floating Header Actions */}
      <div className="absolute top-4 left-4 right-4 md:left-auto md:right-8 z-20 flex items-center justify-between md:justify-end gap-3">
        <div className="md:hidden flex gap-2">
           <Button variant="ghost" size="icon" className="bg-white/80 dark:bg-asphalt/80 backdrop-blur-md rounded-full shadow-lg">
             <Menu className="h-5 w-5" />
           </Button>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/driver">
            <Button variant="ghost" className="hidden md:flex bg-white/80 dark:bg-asphalt/80 backdrop-blur-md rounded-full px-4 font-bold shadow-lg">
              Switch to Driver
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="bg-white/80 dark:bg-asphalt/80 backdrop-blur-md rounded-full shadow-lg">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="bg-white/80 dark:bg-asphalt/80 backdrop-blur-md rounded-full shadow-lg">
            <User className="h-5 w-5" />
          </Button>
          <ThemeToggle className="relative top-0 right-0 h-10 w-10 bg-white/80 dark:bg-asphalt/80 backdrop-blur-md rounded-full shadow-lg" />
        </div>
      </div>
      {/* Overlay UI based on State */}
      <AnimatePresence mode="wait">
        {(rideState === 'idle' || rideState === 'selecting_destination') && (
          <BookingPanel key="booking" />
        )}
        {rideState === 'searching' && (
          <SearchingState key="searching" />
        )}
        {(rideState === 'accepted' || rideState === 'arriving') && (
          <ActiveRidePanel key="active" />
        )}
      </AnimatePresence>
      {/* Brand Watermark */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 z-10">
        <h1 className="text-2xl font-black italic tracking-tighter text-asphalt dark:text-white flex items-center gap-1">
          TOW<span className="text-tow">GHAN</span>
        </h1>
      </div>
    </div>
  );
}