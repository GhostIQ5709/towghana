import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, TrendingUp, History, User, RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTowStore } from '@/store/towStore';
import { api } from '@/lib/api-client';
import type { TowRequest, Driver, TowStatus } from '@shared/types';
import { cn } from '@/lib/utils';
const MOCK_DRIVER: Driver = {
  id: 'd-1',
  name: 'Kojo Mensah',
  rating: 4.9,
  car: 'Mercedes-Benz Atego',
  plate: 'GW 4821-22',
  location: [5.612, -0.190]
};
export default function DriverDashboard() {
  const [requests, setRequests] = useState<TowRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const activeRequestId = useTowStore(s => s.activeRequestId);
  const currentRequest = useTowStore(s => s.currentRequest);
  const acceptJob = useTowStore(s => s.acceptJob);
  const updateJobStatus = useTowStore(s => s.updateJobStatus);
  const updateLocation = useTowStore(s => s.updateLocation);
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await api<{ items: TowRequest[] }>('/api/requests');
      setRequests(res.items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 5000);
    return () => clearInterval(interval);
  }, []);
  // GPS Simulation for the demo
  useEffect(() => {
    if (currentRequest && (currentRequest.status === 'accepted' || currentRequest.status === 'towing')) {
      const target = currentRequest.status === 'accepted' ? currentRequest.pickup : currentRequest.dropoff;
      const moveInterval = setInterval(() => {
        const [curLat, curLng] = currentRequest.driver?.location || MOCK_DRIVER.location;
        const newLat = curLat + (target.lat - curLat) * 0.05;
        const newLng = curLng + (target.lng - curLng) * 0.05;
        updateLocation(currentRequest.id, newLat, newLng);
      }, 3000);
      return () => clearInterval(moveInterval);
    }
  }, [currentRequest?.id, currentRequest?.status]);
  const activeJob = requests.find(r => r.id === activeRequestId) || (currentRequest?.status !== 'completed' ? currentRequest : null);
  const availableRequests = requests.filter(r => r.status === 'searching' && r.id !== activeJob?.id);
  const handleStatusUpdate = (status: TowStatus) => {
    if (activeJob) updateJobStatus(activeJob.id, status);
  };
  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="bg-white dark:bg-asphalt border-b p-4 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/">
             <h1 className="text-xl font-black tracking-tighter italic">TOW<span className="text-tow">GHAN</span> DRIVER</h1>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Today's Earnings</p>
              <p className="font-black text-tow-dark">₵ 840.00</p>
            </div>
            <Button size="icon" variant="ghost" className="rounded-full bg-secondary/50">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        {activeJob && activeJob.status !== 'completed' ? (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-asphalt text-white p-8 rounded-3xl shadow-2xl space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-tow font-black uppercase tracking-widest text-sm">Active Job</p>
                    <h2 className="text-4xl font-black">₵ {activeJob.price}.00</h2>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-xs font-bold uppercase">Status</p>
                    <p className="text-xl font-black uppercase text-tow">{activeJob.status.replace('_', ' ')}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-tow/20 rounded-xl flex items-center justify-center shrink-0">
                        <MapPin className="text-tow h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-white/40 text-xs font-bold uppercase">Pickup</p>
                        <p className="font-bold">{activeJob.pickup.address}</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                        <Navigation className="text-white h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-white/40 text-xs font-bold uppercase">Dropoff</p>
                        <p className="font-bold">{activeJob.dropoff.address}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 justify-center">
                    {activeJob.status === 'accepted' && (
                      <Button onClick={() => handleStatusUpdate('arrived')} className="h-16 rounded-2xl bg-tow text-asphalt font-black text-xl hover:bg-tow-light">
                        I HAVE ARRIVED
                      </Button>
                    )}
                    {activeJob.status === 'arrived' && (
                      <Button onClick={() => handleStatusUpdate('towing')} className="h-16 rounded-2xl bg-blue-500 text-white font-black text-xl hover:bg-blue-400">
                        START TOWING
                      </Button>
                    )}
                    {activeJob.status === 'towing' && (
                      <Button onClick={() => handleStatusUpdate('completed')} className="h-16 rounded-2xl bg-green-500 text-white font-black text-xl hover:bg-green-400">
                        JOB COMPLETED
                      </Button>
                    )}
                  </div>
                </div>
             </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-foreground">Nearby Requests</h2>
                <p className="text-muted-foreground font-medium">Opportunities for assistance in Accra</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={fetchRequests} disabled={loading} className="rounded-xl h-12 w-12">
                  <RefreshCw className={cn("h-5 w-5", loading && "animate-spin")} />
                </Button>
                <Button className="bg-tow hover:bg-tow-dark text-asphalt font-black rounded-xl h-12 px-6 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" /> Go Online
                </Button>
              </div>
            </div>
            {availableRequests.length === 0 ? (
              <div className="text-center py-24 bg-white/50 dark:bg-asphalt/50 rounded-[2.5rem] border-4 border-dashed border-secondary flex flex-col items-center gap-4">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center">
                  <RefreshCw className="h-10 w-10 text-muted-foreground opacity-20" />
                </div>
                <p className="text-muted-foreground text-lg font-bold">Scanning for new requests...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {availableRequests.map((job) => (
                  <Card key={job.id} className="rounded-[2rem] border-none shadow-xl overflow-hidden hover:translate-y-[-8px] transition-all duration-300">
                    <CardHeader className="bg-asphalt text-white p-8">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <p className="text-xs text-white/50 font-black uppercase tracking-widest">Payout</p>
                          <CardTitle className="text-4xl font-black text-tow">₵ {job.price}</CardTitle>
                        </div>
                        <span className="bg-tow/20 text-tow px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-tow/30">
                          {job.vehicleType}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="mt-1 w-2 h-2 rounded-full bg-tow shrink-0 shadow-[0_0_10px_rgba(255,176,32,0.8)]" />
                        <div>
                          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Pickup</p>
                          <p className="font-bold text-foreground leading-tight">{job.pickup.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="mt-1 w-2 h-2 rounded-full bg-asphalt shrink-0" />
                        <div>
                          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Dropoff</p>
                          <p className="font-bold text-foreground leading-tight">{job.dropoff.address}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-8 pt-0 grid grid-cols-2 gap-4">
                      <Button variant="secondary" className="rounded-2xl font-bold h-14 bg-secondary/80">Ignore</Button>
                      <Button
                        onClick={() => acceptJob(job.id, MOCK_DRIVER)}
                        className="bg-tow hover:bg-tow-dark text-asphalt font-black rounded-2xl h-14 text-lg group"
                      >
                        Accept <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}