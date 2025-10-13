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

  const showUnavailable = (feature: string) => {
    setLoading(true);
    setFakeProgress(0);

    const progressTimer = setInterval(() => {
      setFakeProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          setLoading(false);
          toast.error(`${feature} is currently unavailable`, {
            description: "Moffitt Library is temporarily closed this semester. Please try again never.",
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
            Moffitt Status 2
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            The Ultimate Berkeley Library Tracker™
          </p>
          <Badge variant="destructive" className="mb-4">
            <AlertTriangle className="w-4 h-4 mr-1" />
            CURRENTLY UNAVAILABLE
          </Badge>
          <p className="text-sm text-gray-500">
            Last updated: {currentTime.toLocaleTimeString()}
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
              <div className="text-3xl font-bold text-red-600 mb-2">0 / 2,500</div>
              <Progress value={0} className="mb-2" />
              <Button
                onClick={() => showUnavailable("Occupancy data")}
                size="sm"
                variant="outline"
                className="w-full"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh Count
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
              <Badge variant="destructive" className="mb-4">OFFLINE</Badge>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Signal Strength: N/A</div>
                <div>Connected Devices: 0</div>
              </div>
              <Button
                onClick={() => showUnavailable("WiFi diagnostics")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                Run Diagnostics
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
              <Badge variant="destructive" className="mb-4">CLOSED</Badge>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Coffee: Unavailable</div>
                <div>Snacks: Unavailable</div>
                <div>Seating: 0% available</div>
              </div>
              <Button
                onClick={() => showUnavailable("Café menu")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                View Menu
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
              <div className="text-3xl font-bold text-red-600 mb-2">0%</div>
              <Progress value={0} className="mb-2" />
              <div className="text-sm text-gray-600 mb-3">
                0 of 847 outlets available
              </div>
              <Button
                onClick={() => showUnavailable("Outlet map")}
                size="sm"
                variant="outline"
                className="w-full"
              >
                <MapPin className="w-4 h-4 mr-2" />
                View Outlet Map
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
                  <Badge variant="destructive">Closed</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">12 PM - 3 PM</span>
                  <Badge variant="destructive">Closed</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">3 PM - 6 PM</span>
                  <Badge variant="destructive">Closed</Badge>
                </div>
              </div>
              <Button
                onClick={() => showUnavailable("Historical data")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                <Calendar className="w-4 h-4 mr-2" />
                View Week Schedule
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
                  <span className="text-red-600">CLOSED</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">This Week:</span>
                  <span className="text-red-600">CLOSED</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">This Semester:</span>
                  <span className="text-red-600">CLOSED</span>
                </div>
              </div>
              <Button
                onClick={() => showUnavailable("Detailed hours")}
                size="sm"
                variant="outline"
                className="w-full mt-3"
              >
                View Full Schedule
              </Button>
            </CardContent>
          </Card>
        </div>

        {loading && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Loading...</CardTitle>
              <CardDescription>Fetching the latest information</CardDescription>
            </CardHeader>
            <CardContent>
              <Progress value={fakeProgress} className="mb-2" />
              <p className="text-sm text-gray-600">Progress: {fakeProgress}%</p>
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
            Check Live Feed
          </Button>
          <Button
            onClick={() => showUnavailable("Notification system")}
            size="lg"
            variant="outline"
            className="w-full sm:w-auto"
          >
            Enable Notifications
          </Button>
          <Button
            onClick={() => showUnavailable("Settings")}
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            <Settings className="w-5 h-5 mr-2" />
            Settings
          </Button>
        </div>

        <footer className="mt-16 text-center text-sm text-gray-500">
          <p className="mb-2">
            Moffitt Status 2 - The most accurate* library tracker on the internet
          </p>
          <p className="text-xs">
            *Accuracy not guaranteed. Library permanently closed. Features may not work as intended.
          </p>
          <Button
            onClick={() => showUnavailable("Contact form")}
            variant="link"
            size="sm"
            className="text-xs mt-2"
          >
            Report an Issue (that we definitely won't fix)
          </Button>
        </footer>
      </div>
    </div>
  );
}
