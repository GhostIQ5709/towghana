import React from 'react';
import { useTowStore } from '@/store/towStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
export const SearchingState: React.FC = () => {
  const setRideState = useTowStore((s) => s.setRideState);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-20 flex items-center justify-center bg-asphalt/40 backdrop-blur-sm px-4"
    >
      <div className="relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-16 h-16 bg-tow rounded-full animate-radar-ping" />
          <div className="w-16 h-16 bg-tow rounded-full animate-radar-ping [animation-delay:0.5s]" />
          <div className="w-16 h-16 bg-tow rounded-full animate-radar-ping [animation-delay:1s]" />
        </div>
        <Card className="relative p-8 w-full max-w-sm rounded-3xl shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-tow/20 rounded-2xl flex items-center justify-center mx-auto">
            <Search className="h-8 w-8 text-tow animate-pulse" />
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">Finding a Driver</h2>
            <p className="text-muted-foreground text-sm">
              Connecting you with the nearest available tow truck in Accra Mall area.
            </p>
          </div>
          <Button
            variant="outline"
            className="w-full rounded-xl"
            onClick={() => setRideState('idle')}
          >
            <X className="mr-2 h-4 w-4" /> Cancel Request
          </Button>
        </Card>
      </div>
    </motion.div>
  );
};