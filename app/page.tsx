"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Clock, Users, Wifi, Coffee, Zap, AlertTriangle, RefreshCw, Settings, TrendingUp, MapPin, Calendar } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [fakeProgress, setFakeProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const funnyMessages = [
    "ERROR 404: Library not found (literally)",
    "BREAKING: Library has evolved into a parking lot",
    "Plot twist: It was just a fever dream all along",
    "Library.exe has stopped working",
    "Sorry, our hamsters powering the servers died",
    "Due to budget cuts, we replaced the library with a jpeg of a library",
    "The library is currently in the Upside Down",
    "Library closed due to aggressive squirrels",
    "We're experiencing technical difficulties with reality",
    "Library temporarily replaced with a meditation garden (no meditation allowed)",
    "ALERT: Library has achieved consciousness and chose to quit",
    "System failure: Someone tried to divide by Moffitt",
    "The library is taking a gap year to 'find itself'",
    "ERROR: Library not compatible with Windows Vista",
    "Library has been eaten by a very large book",
    "We accidentally deleted the library. Oops! 🤷‍♂️",
    "Library is currently being used as a film set for 'The Quiet Place 3'",
    "Due to inflation, we can only afford half a library",
    "Library has joined a witness protection program",
    "The building is there but the library part evaporated",
  ];

  const showUnavailable = (feature: string) => {
    setLoading(true);
    setFakeProgress(0);

    const progressTimer = setInterval(() => {
      setFakeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setLoading(false);
          const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
          toast.error(`${feature} is currently unavailable`, {
            description: randomMessage,
            duration: 4000,
          });
          return 0;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
            Moffitt Status 2: Electric Boogaloo
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            The Ultimate Berkeley Library Tracker™ (Now With 100% More Disappointment!)
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            <Badge variant="destructive">
              <AlertTriangle className="w-4 h-4 mr-1" />
              PERMANENTLY UNAVAILABLE
            </Badge>
            <Badge variant="secondary">AWARD WINNING*</Badge>
            <Badge variant="outline">AS SEEN ON TV**</Badge>
          </div>
          <p className="text-sm text-gray-500 mb-2">
            Last updated: {currentTime.toLocaleTimeString()} (Server running on hopes and dreams)
          </p>
          <p className="text-xs text-gray-400">
            *Award was a participation trophy from a middle school science fair
            <br />
            **TV was turned off at the time
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Current Occupancy
              </CardTitle>
              <CardDescription>Real-time visitor count</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 mb-2">-∞ / 2,500</div>
              <Progress value={0} className="mb-2" />
              <p className="text-xs text-gray-500 mb-3">
                Fun fact: There are currently more ghosts than students (0 vs 0)
              </p>
              <Button
                onClick={() => showUnavailable("Occupancy data")}
                size="sm"
                variant="outline"
                className="w-full"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Count Imaginary Students
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wifi className="w-5 h-5" />
                WiFi Status
              </CardTitle>
              <CardDescription>Network connectivity info</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="destructive" className="mb-4">MAXIMUM OFFLINE</Badge>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Signal Strength: Help, I&apos;ve fallen and I can&apos;t connect!</div>
                <div>Connected Devices: Just my calculator (it&apos;s confused)</div>
                <div>Network Name: &quot;FBI_Surveillance_Van_3&quot;</div>
                <div>Password: hunter2 (doesn&apos;t work anyway)</div>
              </div>
              <Button
                onClick={() => showUnavailable("WiFi diagnostics")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                Yell At Router
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coffee className="w-5 h-5" />
                Café Status
              </CardTitle>
              <CardDescription>Food & beverage services</CardDescription>
            </CardHeader>
            <CardContent>
              <Badge variant="destructive" className="mb-4">EXISTENTIAL CRISIS</Badge>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Coffee: Replaced with sadness water</div>
                <div>Snacks: Now just pictures of food</div>
                <div>Seating: Chairs have ascended to a higher plane</div>
                <div>WiFi Password: &quot;why_did_we_close&quot; (still doesn&apos;t work)</div>
              </div>
              <Button
                onClick={() => showUnavailable("Café menu")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                Order Air Sandwich
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Power Outlets
              </CardTitle>
              <CardDescription>Available charging stations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600 mb-2">-404%</div>
              <Progress value={0} className="mb-2" />
              <div className="text-sm text-gray-600 mb-3">
                0 of 847 outlets available (they&apos;ve all become philosophical concepts)
              </div>
              <div className="text-xs text-gray-500 mb-3">
                Pro tip: Bring a hamster wheel for emergency power
              </div>
              <Button
                onClick={() => showUnavailable("Outlet map")}
                size="sm"
                variant="outline"
                className="w-full"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Map of Former Outlets (Now Just Sad Holes)
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Busy Levels Today
              </CardTitle>
              <CardDescription>Predicted crowd patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">9 AM - 12 PM</span>
                  <Badge variant="destructive">Aggressively Closed</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">12 PM - 3 PM</span>
                  <Badge variant="destructive">Super Ultra Closed</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">3 PM - 6 PM</span>
                  <Badge variant="destructive">Closed²</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Midnight</span>
                  <Badge variant="outline">Haunted (Still Closed)</Badge>
                </div>
              </div>
              <Button
                onClick={() => showUnavailable("Historical data")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                <Calendar className="w-4 h-4 mr-2" />
                View Schedule of Sadness
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Hours & Information
              </CardTitle>
              <CardDescription>Library operating schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Today:</span>
                  <span className="text-red-600">ERROR: DAY NOT FOUND</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">This Week:</span>
                  <span className="text-red-600">WEEK.EXE HAS CRASHED</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">This Semester:</span>
                  <span className="text-red-600">SEMESTER IN WITNESS PROTECTION</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Next Decade:</span>
                  <span className="text-orange-600">MAYBE? (Probably not)</span>
                </div>
              </div>
              <Button
                onClick={() => showUnavailable("Detailed hours")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                View Time Itself (Also Closed)
              </Button>
            </CardContent>
          </Card>
        </div>

        {loading && (
          <Card className="mb-8 border-2 border-dashed border-red-300 animate-pulse">
            <CardHeader>
              <CardTitle className="text-center">🔄 DESPERATELY LOADING...</CardTitle>
              <CardDescription className="text-center">
                Searching the void for information that doesn&apos;t exist
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={fakeProgress} className="mb-2" />
              <p className="text-sm text-gray-600 text-center">
                Progress: {fakeProgress}% (This percentage is also a lie)
              </p>
              <div className="text-xs text-center text-gray-500 mt-2">
                {fakeProgress < 30 && "Contacting the Library Gods..."}
                {fakeProgress >= 30 && fakeProgress < 60 && "Bribing the WiFi router..."}
                {fakeProgress >= 60 && fakeProgress < 90 && "Summoning data from the shadow realm..."}
                {fakeProgress >= 90 && "Preparing disappointment..."}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={() => showUnavailable("Live feed")}
            size="lg"
            className="w-full sm:w-auto"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Watch Emptiness in HD
          </Button>
          <Button
            onClick={() => showUnavailable("Notification system")}
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            📢 Get Notified of Nothing
          </Button>
          <Button
            onClick={() => showUnavailable("Settings")}
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            <Settings className="w-5 h-5 mr-2" />
            Adjust Settings That Don&apos;t Work
          </Button>
        </div>

        <footer className="mt-16 text-center text-sm text-gray-500">
          <p className="mb-2">
            Moffitt Status 2: Electric Boogaloo - The most accurate* library tracker on the internet**
          </p>
          <p className="text-xs mb-3">
            *Accuracy not guaranteed, warranty void if library exists
            <br />
            **Results may vary. Side effects include existential dread and mild disappointment.
            <br />
            ***This website is powered by sheer audacity and caffeine addiction
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
            <Button
              onClick={() => showUnavailable("Contact form")}
              variant="link"
              size="sm"
              className="text-xs"
            >
              🐛 Report Bug (Our Entire Existence)
            </Button>
            <Button
              onClick={() => showUnavailable("Feedback form")}
              variant="link"
              size="sm"
              className="text-xs"
            >
              💬 Leave Feedback (Into The Void)
            </Button>
            <Button
              onClick={() => showUnavailable("Legal page")}
              variant="link"
              size="sm"
              className="text-xs"
            >
              ⚖️ Terms & Conditions (Also Closed)
            </Button>
          </div>
          <p className="text-xs mt-4 text-gray-400">
            © 2024 Moffitt Status 2. All rights reserved. Some assembly required.
            Not suitable for children under 3 or students over 3.
            <br />
            Built with React, Next.js, tears, and the collective sighs of Berkeley students.
          </p>
        </footer>
      </div>
    </div>
  );
}
