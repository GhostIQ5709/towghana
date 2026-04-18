import React from 'react';
import { MapArea } from '@/components/MapArea';
import { BookingPanel } from '@/components/booking/BookingPanel';
import { SearchingState } from '@/components/booking/SearchingState';
import { ActiveRidePanel } from '@/components/booking/ActiveRidePanel';
import { useTowStore } from '@/store/towStore';
import { AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { User, Bell, Menu, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
export function HomePage() {
  const rideState = useTowStore((s) => s.rideState);
  const reset = useTowStore((s) => s.reset);
  const currentRequest = useTowStore((s) => s.currentRequest);
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      {/* Background Map */}
      <MapArea />
      {/* Floating Header Actions */}
      <div className="absolute top-4 left-4 right-4 md:left-auto md:right-8 z-20 flex items-center justify-between md:justify-end gap-3">
        <div className="md:hidden flex gap-2">
           <Button variant="ghost" size="icon" className="bg-white/90 dark:bg-asphalt/90 backdrop-blur-md rounded-full shadow-lg h-12 w-12 border border-border/50">
             <Menu className="h-6 w-6" />
           </Button>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/driver">
            <Button variant="ghost" className="hidden md:flex bg-white/90 dark:bg-asphalt/90 backdrop-blur-md rounded-full px-6 h-12 font-black shadow-lg border border-border/50 hover:bg-tow hover:text-asphalt transition-colors">
              DRIVE WITH US
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="bg-white/90 dark:bg-asphalt/90 backdrop-blur-md rounded-full shadow-lg h-12 w-12 border border-border/50">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="bg-white/90 dark:bg-asphalt/90 backdrop-blur-md rounded-full shadow-lg h-12 w-12 border border-border/50">
            <User className="h-5 w-5" />
          </Button>
          <ThemeToggle className="relative top-0 right-0 h-12 w-12 bg-white/90 dark:bg-asphalt/90 backdrop-blur-md rounded-full shadow-lg border border-border/50" />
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
        {rideState === 'active' && (
          <ActiveRidePanel key="active" />
        )}
        {rideState === 'completed' && (
          <div key="completed" className="absolute inset-0 z-30 flex items-center justify-center bg-asphalt/40 backdrop-blur-sm p-4">
            <Card className="p-10 w-full max-w-sm rounded-[2.5rem] shadow-2xl text-center space-y-8 animate-fade-in border-none">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black">Tow Completed!</h2>
                <p className="text-muted-foreground font-medium">Your vehicle has been successfully delivered to {currentRequest?.dropoff.address}.</p>
                <p className="text-2xl font-black text-tow pt-4">Total: ₵{currentRequest?.price}.00</p>
              </div>
              <Button onClick={reset} className="w-full h-14 bg-asphalt text-white hover:bg-asphalt-lighter rounded-2xl font-bold text-lg">
                Book Another Tow
              </Button>
            </Card>
          </div>
        )}
      </AnimatePresence>
      {/* Brand Watermark */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 z-10 pointer-events-none">
        <h1 className="text-3xl font-black italic tracking-tighter text-asphalt dark:text-white flex items-center gap-1 drop-shadow-sm">
          TOW<span className="text-tow">GHAN</span>
        </h1>
      </div>
    </div>
  );
}