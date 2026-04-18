import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, TrendingUp, History, User } from 'lucide-react';
import { Link } from 'react-router-dom';
const MOCK_JOBS = [
  { id: '1', customer: 'Kwame O.', pickup: 'East Legon', dropoff: 'Osu', price: 150, distance: '5.2 km' },
  { id: '2', customer: 'Ama A.', pickup: 'Airport Residential', dropoff: 'Kaneshie', price: 210, distance: '8.4 km' },
  { id: '3', customer: 'John D.', pickup: 'Lapaz', dropoff: 'Spintex', price: 300, distance: '12.1 km' },
];
export default function DriverDashboard() {
  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="bg-white dark:bg-asphalt border-b p-4 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/">
             <h1 className="text-xl font-black tracking-tighter italic">TOW<span className="text-tow">GHAN</span> DRIVER</h1>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground font-bold uppercase">Today's Earnings</p>
              <p className="font-black text-tow-dark">₵ 840.00</p>
            </div>
            <Button size="icon" variant="ghost" className="rounded-full">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="space-y-1">
            <h2 className="text-3xl font-black">Active Requests</h2>
            <p className="text-muted-foreground">Nearby vehicles needing assistance</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl flex items-center gap-2">
              <History className="h-4 w-4" /> History
            </Button>
            <Button className="bg-tow hover:bg-tow-dark text-asphalt font-black rounded-xl flex items-center gap-2">
              <TrendingUp className="h-4 w-4" /> Go Online
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_JOBS.map((job) => (
            <Card key={job.id} className="rounded-3xl border-none shadow-lg overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
              <CardHeader className="bg-asphalt text-white pb-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-xs text-white/60 font-black uppercase tracking-widest">Job Payout</p>
                    <CardTitle className="text-3xl font-black text-tow">₵ {job.price}.00</CardTitle>
                  </div>
                  <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black">{job.distance}</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-tow shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">Pickup</p>
                    <p className="font-bold">{job.pickup}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Navigation className="h-5 w-5 text-asphalt dark:text-white shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-muted-foreground font-bold uppercase">Dropoff</p>
                    <p className="font-bold">{job.dropoff}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="grid grid-cols-2 gap-3 pb-6">
                <Button variant="outline" className="rounded-xl font-bold h-12">Decline</Button>
                <Button className="bg-tow hover:bg-tow-dark text-asphalt font-bold rounded-xl h-12">Accept Job</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}