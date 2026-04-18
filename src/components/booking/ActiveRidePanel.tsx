import React, { useEffect } from 'react';
import { useTowStore } from '@/store/towStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, ShieldCheck, Star, MessageSquare, MapPin, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export const ActiveRidePanel: React.FC = () => {
  const currentRequest = useTowStore((s) => s.currentRequest);
  const syncRequest = useTowStore((s) => s.syncRequest);
  const driver = currentRequest?.driver;
  const status = currentRequest?.status;
  useEffect(() => {
    const interval = setInterval(syncRequest, 3000);
    return () => clearInterval(interval);
  }, [syncRequest]);
  if (!driver) return null;
  const getStatusDisplay = () => {
    switch(status) {
      case 'accepted': return { label: 'Driver en route', eta: '3 mins away', color: 'bg-blue-500/20 text-blue-500' };
      case 'arrived': return { label: 'Driver arrived', eta: 'At pickup point', color: 'bg-green-500/20 text-green-500' };
      case 'towing': return { label: 'Currently towing', eta: '12 mins to destination', color: 'bg-tow/20 text-tow-dark' };
      default: return { label: status?.replace('_', ' '), eta: '', color: 'bg-secondary text-muted-foreground' };
    }
  };
  const display = getStatusDisplay();
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute bottom-0 md:top-8 md:left-8 md:bottom-auto w-full md:w-96 z-10 px-4 pb-8 md:p-0"
    >
      <Card className="p-8 backdrop-blur-xl bg-white/95 dark:bg-asphalt/95 border-none shadow-[0_30px_60px_rgba(0,0,0,0.15)] rounded-[2.5rem] space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${display.color}`}>
              {display.label}
            </span>
            <h2 className="text-3xl font-black text-foreground tracking-tight">{display.eta}</h2>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-tow font-black text-lg">
              <Star className="h-5 w-5 fill-tow stroke-tow" />
              <span>{driver.rating}</span>
            </div>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">Gold Partner</p>
          </div>
        </div>
        <div className="flex items-center gap-5 bg-secondary/40 p-5 rounded-[2rem] border border-secondary/50">
          <div className="relative">
            <Avatar className="h-16 w-16 border-2 border-tow shadow-glow">
              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${driver.name}`} />
              <AvatarFallback className="bg-tow/10 font-bold">{driver.name[0]}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 bg-green-500 h-4 w-4 rounded-full border-2 border-white dark:border-asphalt" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-black text-xl text-foreground truncate">{driver.name}</p>
            <p className="text-xs text-muted-foreground font-black uppercase tracking-wider mb-1">{driver.plate}</p>
            <p className="text-xs text-muted-foreground font-medium truncate italic">{driver.car}</p>
          </div>
        </div>
        <div className="space-y-4 px-2">
           <div className="flex items-start gap-3">
             <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${status === 'towing' ? 'bg-muted' : 'bg-tow'}`} />
             <p className="text-xs font-bold text-muted-foreground truncate">{currentRequest?.pickup.address}</p>
           </div>
           <div className="flex items-start gap-3">
             <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${status === 'towing' ? 'bg-tow shadow-[0_0_8px_rgba(255,176,32,0.8)]' : 'bg-muted'}`} />
             <p className="text-xs font-bold text-muted-foreground truncate">{currentRequest?.dropoff.address}</p>
           </div>
        </div>
        <div className="flex gap-4">
           <Button variant="outline" className="flex-1 rounded-2xl h-14 font-black border-2 border-secondary hover:bg-secondary/50">
             <MessageSquare className="mr-2 h-5 w-5" /> CHAT
           </Button>
           <Button className="flex-1 bg-tow hover:bg-tow-dark text-asphalt font-black rounded-2xl h-14 text-lg">
             <Phone className="mr-2 h-5 w-5" /> CALL
           </Button>
        </div>
        <Button variant="ghost" className="w-full text-muted-foreground font-bold hover:bg-secondary/20 h-12 rounded-xl flex items-center justify-center gap-2">
          <ShieldCheck className="h-5 w-5 text-tow" /> EMERGENCY TOOLS
        </Button>
      </Card>
    </motion.div>
  );
};