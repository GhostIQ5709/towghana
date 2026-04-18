import React, { useEffect } from 'react';
import { useTowStore } from '@/store/towStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Search, X, MapPin } from 'lucide-react';
export const SearchingState: React.FC = () => {
  const setRideState = useTowStore((s) => s.setRideState);
  const syncRequest = useTowStore((s) => s.syncRequest);
  const pickup = useTowStore((s) => s.pickup);
  useEffect(() => {
    const interval = setInterval(syncRequest, 3000);
    return () => clearInterval(interval);
  }, [syncRequest]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-asphalt/60 backdrop-blur-md px-4"
    >
      <div className="relative w-full max-w-sm">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-32 h-32 bg-tow/40 rounded-full animate-radar-ping" />
          <div className="w-32 h-32 bg-tow/30 rounded-full animate-radar-ping [animation-delay:0.7s]" />
          <div className="w-32 h-32 bg-tow/20 rounded-full animate-radar-ping [animation-delay:1.4s]" />
        </div>
        <Card className="relative p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-center space-y-8 border-none bg-white dark:bg-asphalt overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-tow via-tow-light to-tow animate-shimmer" />
          <div className="w-20 h-20 bg-tow/10 rounded-3xl flex items-center justify-center mx-auto ring-8 ring-tow/5">
            <Search className="h-10 w-10 text-tow animate-pulse" />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-foreground">Finding Your Truck</h2>
            <div className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary/50 rounded-full mx-auto w-fit">
              <MapPin className="h-4 w-4 text-tow" />
              <span className="text-xs font-bold text-muted-foreground truncate max-w-[150px]">
                {pickup?.address || 'Near Accra'}
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-medium leading-relaxed">
              We're dispatching the nearest specialized vehicle to your location.
            </p>
          </div>
          <Button
            variant="ghost"
            className="w-full rounded-2xl h-12 text-muted-foreground hover:text-destructive hover:bg-destructive/10 font-bold"
            onClick={() => setRideState('idle')}
          >
            <X className="mr-2 h-4 w-4" /> Cancel Request
          </Button>
        </Card>
      </div>
    </motion.div>
  );
};