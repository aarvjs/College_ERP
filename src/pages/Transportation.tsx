
import React, { useState } from "react";
import { Bus, Calendar, Clock, Filter, Map, MapPin, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TransportCard from "@/components/TransportCard";
import { cn } from "@/lib/utils";

// Mock data for transportation
const busRoutesData = [
  {
    id: 1,
    busNumber: "B42",
    route: "Campus to City Center",
    schedule: [
      { departureTime: "07:30 AM", status: "on-time" },
      { departureTime: "01:30 PM", status: "on-time" },
      { departureTime: "05:30 PM", status: "on-time" },
    ],
    stops: [
      { name: "Campus Main Gate", time: "07:30 AM" },
      { name: "Science Park", time: "07:45 AM" },
      { name: "Central Library", time: "08:00 AM" },
      { name: "City Center", time: "08:30 AM" },
    ],
  },
  {
    id: 2,
    busNumber: "B45",
    route: "Campus to North Station",
    schedule: [
      { departureTime: "08:00 AM", status: "delayed" },
      { departureTime: "02:00 PM", status: "on-time" },
      { departureTime: "06:00 PM", status: "on-time" },
    ],
    stops: [
      { name: "Campus Main Gate", time: "08:00 AM" },
      { name: "University Hospital", time: "08:15 AM" },
      { name: "Tech Park", time: "08:30 AM" },
      { name: "North Station", time: "09:00 AM" },
    ],
  },
  {
    id: 3,
    busNumber: "B47",
    route: "Campus to South Mall",
    schedule: [
      { departureTime: "07:45 AM", status: "on-time" },
      { departureTime: "01:45 PM", status: "canceled" },
      { departureTime: "05:45 PM", status: "on-time" },
    ],
    stops: [
      { name: "Campus Main Gate", time: "07:45 AM" },
      { name: "Sports Complex", time: "08:00 AM" },
      { name: "Market Square", time: "08:20 AM" },
      { name: "South Mall", time: "08:45 AM" },
    ],
  },
  {
    id: 4,
    busNumber: "B50",
    route: "Campus to East Residences",
    schedule: [
      { departureTime: "08:15 AM", status: "on-time" },
      { departureTime: "02:15 PM", status: "on-time" },
      { departureTime: "06:15 PM", status: "delayed" },
    ],
    stops: [
      { name: "Campus Main Gate", time: "08:15 AM" },
      { name: "Engineering Block", time: "08:25 AM" },
      { name: "Community Center", time: "08:40 AM" },
      { name: "East Residences", time: "09:00 AM" },
    ],
  },
];

const Transportation = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoute, setSelectedRoute] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("available-routes");
  const [timeFilter, setTimeFilter] = useState("all");

  // Filter routes based on search term
  const filteredRoutes = busRoutesData.filter(route => 
    route.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
    route.busNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectRoute = (route: any) => {
    setSelectedRoute(route);
    setActiveTab("route-details");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-time":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "delayed":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "canceled":
        return "bg-destructive/10 text-destructive border-destructive/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "on-time":
        return "On Time";
      case "delayed":
        return "Delayed";
      case "canceled":
        return "Canceled";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Transportation</h1>
          <p className="text-muted-foreground">View bus schedules and routes</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="available-routes">Available Routes</TabsTrigger>
          <TabsTrigger value="route-details" disabled={!selectedRoute}>
            Route Details
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="available-routes" className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search routes..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Select Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Times</SelectItem>
                <SelectItem value="morning">Morning</SelectItem>
                <SelectItem value="afternoon">Afternoon</SelectItem>
                <SelectItem value="evening">Evening</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoutes.map(route => (
              <Card 
                key={route.id}
                className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-1"
                onClick={() => handleSelectRoute(route)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    <Bus className="w-5 h-5 mr-2 text-accent" />
                    Bus {route.busNumber}
                  </CardTitle>
                  <CardDescription>{route.route}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium">Next Departures:</h3>
                    {route.schedule.map((schedule, index) => (
                      <div 
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{schedule.departureTime}</span>
                        </div>
                        <Badge
                          variant="outline"
                          className={getStatusColor(schedule.status)}
                        >
                          {getStatusText(schedule.status)}
                        </Badge>
                      </div>
                    ))}
                    
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full mt-2"
                      onClick={() => handleSelectRoute(route)}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="route-details">
          {selectedRoute && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>Bus {selectedRoute.busNumber}: {selectedRoute.route}</CardTitle>
                      <CardDescription>Bus route details and schedule</CardDescription>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        setSelectedRoute(null);
                        setActiveTab("available-routes");
                      }}
                    >
                      Back to Routes
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">Schedule</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {selectedRoute.schedule.map((schedule: any, index: number) => (
                        <Card key={index} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex flex-col items-center text-center">
                              <Clock className="h-5 w-5 text-accent mb-2" />
                              <p className="font-medium">{schedule.departureTime}</p>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "mt-2",
                                  getStatusColor(schedule.status)
                                )}
                              >
                                {getStatusText(schedule.status)}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">Route Stops</h3>
                    <div className="relative pl-6 border-l-2 border-accent">
                      {selectedRoute.stops.map((stop: any, index: number) => (
                        <div key={index} className="mb-6 last:mb-0">
                          <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px]" style={{ top: `${index * 24 + 2}px` }}></div>
                          <div className="mb-1">
                            <h4 className="font-medium">{stop.name}</h4>
                            <p className="text-sm text-muted-foreground">{stop.time}</p>
                          </div>
                          {index < selectedRoute.stops.length - 1 && (
                            <div className="absolute h-6 border-l-2 border-dashed border-accent" style={{ left: "-2px", top: `${index * 24 + 18}px` }}></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">Route Map</h3>
                    <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <Map className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>Interactive map will be available soon</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Transportation;
