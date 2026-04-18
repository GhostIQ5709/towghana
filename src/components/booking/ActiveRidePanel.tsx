import React, { useEffect } from 'react';
import { useTowStore } from '@/store/towStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, ShieldCheck, Star, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
export const ActiveRidePanel: React.FC = () => {
  const currentRequest = useTowStore((s) => s.currentRequest);
  const reset = useTowStore((s) => s.reset);
  const syncRequest = useTowStore((s) => s.syncRequest);
  const driver = currentRequest?.driver;
  const status = currentRequest?.status;
  useEffect(() => {
    const interval = setInterval(syncRequest, 5000);
    return () => clearInterval(interval);
  }, [syncRequest]);
  if (!driver) return null;
  const statusLabel = status === 'accepted' ? 'Driver en route' : status?.replace('_', ' ');
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute bottom-0 md:top-8 md:left-8 md:bottom-auto w-full md:w-96 z-10 px-4 pb-8 md:p-0"
    >
      <Card className="p-6 backdrop-blur-md bg-white/95 dark:bg-asphalt/95 border-none shadow-2xl rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="bg-tow/20 text-tow-dark text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">
              {statusLabel}
            </span>
            <h2 className="text-2xl font-black text-foreground">4 mins away</h2>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-tow-dark font-bold">
              <Star className="h-4 w-4 fill-tow" />
              <span>{driver.rating}</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-bold">Verified Driver</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-secondary/30 p-4 rounded-2xl">
          <Avatar className="h-14 w-14 border-2 border-tow">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${driver.name}`} />
            <AvatarFallback>{driver.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-bold text-lg text-foreground">{driver.name}</p>
            <p className="text-sm text-muted-foreground uppercase font-black">{driver.plate}</p>
            <p className="text-xs text-muted-foreground">{driver.car}</p>
          </div>
          <div className="flex gap-2">
             <Button size="icon" variant="secondary" className="rounded-full h-10 w-10">
               <MessageSquare className="h-5 w-5" />
             </Button>
             <Button size="icon" className="bg-tow text-asphalt hover:bg-tow-dark rounded-full h-10 w-10">
               <Phone className="h-5 w-5" />
             </Button>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold" onClick={reset}>
            Cancel
          </Button>
          <Button className="flex-1 bg-asphalt hover:bg-asphalt-lighter text-white rounded-xl h-12 font-bold flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-tow" /> Safety Tools
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};