import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Clock, Search, Navigation, Bike, Layers, Satellite, Crosshair, Locate, MapPinned } from 'lucide-react';
import L from 'leaflet';

// Default: Mumbai, India
const DEFAULT_LOCATION: [number, number] = [19.0760, 72.8777]; 

// Logistics Constants (INR & KM)
const BASE_DELIVERY_FEE = 40; // ₹40 Base
const COST_PER_KM = 12; // ₹12 per km

const FindFood: React.FC<{ setPage: (p: string) => void }> = ({ setPage }) => {
  const { donations, currentUser, assignReceiver } = useApp();
  
  // Search State
  const [searchInput, setSearchInput] = useState('');
  const [foodTypeInput, setFoodTypeInput] = useState('');
  
  // Map State
  const [filteredDonations, setFilteredDonations] = useState(donations);
  const [activeRoute, setActiveRoute] = useState<string | null>(null);
  const [mapMode, setMapMode] = useState<'STREET' | 'SATELLITE'>('STREET');
  const [userLocation, setUserLocation] = useState<[number, number]>(DEFAULT_LOCATION);
  const [usingLiveLocation, setUsingLiveLocation] = useState(false);
  
  // Live Tracking Simulation State
  const [simulationProgress, setSimulationProgress] = useState(0); // 0 to 100%
  const [eta, setEta] = useState(0);

  // Leaflet Refs
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  const vehicleMarkerRef = useRef<L.Marker | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // --- Filtering Logic ---
  useEffect(() => {
    const lowerSearch = searchInput.toLowerCase();
    const filtered = donations.filter(d => {
        const matchesSearch = d.donorName.toLowerCase().includes(lowerSearch) || 
                              d.address?.toLowerCase().includes(lowerSearch) ||
                              d.foodType.toLowerCase().includes(lowerSearch);
        const matchesType = foodTypeInput === '' || d.foodType === foodTypeInput;
        return matchesSearch && matchesType;
    });
    setFilteredDonations(filtered);
  }, [searchInput, foodTypeInput, donations]);

  // --- Logistics Helper (INR / KM) ---
  const getLogistics = (loc: { lat: number; lng: number }) => {
    const dLat = loc.lat - userLocation[0];
    const dLng = loc.lng - userLocation[1];
    
    // 1 degree lat is approx 111 km
    // Simple Euclidean approx for short distances near equator/tropics
    const distKm = Math.sqrt(dLat * dLat + dLng * dLng) * 111;
    
    // Traffic Factor: Simulate urban congestion
    const trafficFactor = 1.3;
    
    // Calculate Time: (Km / 30kmph) * 60 + buffer
    const timeMins = Math.round(((distKm / 30) * 60 * trafficFactor) + 10);
    
    // Calculate Fee in Rupees
    const fee = Math.round(BASE_DELIVERY_FEE + (distKm * COST_PER_KM));

    return { 
        dist: distKm.toFixed(1), 
        time: timeMins, 
        fee: fee 
    };
  };

  // --- Geolocation Handler ---
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser");
        return;
    }

    // Show loading state or visual feedback could be added here
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const newLoc: [number, number] = [position.coords.latitude, position.coords.longitude];
            setUserLocation(newLoc);
            setUsingLiveLocation(true);
            if (mapRef.current) {
                mapRef.current.flyTo(newLoc, 14, { animate: true });
            }
        },
        (error) => {
            console.error(error);
            alert("Unable to retrieve your location. Please check permissions.");
        }
    );
  };

  // --- Map Icons ---
  const createCustomIcon = (color: string) => L.divIcon({
    className: 'custom-pin',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <div style="width: 8px; height: 8px; background: white; border-radius: 50%;"></div>
           </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });

  const VehicleIcon = L.divIcon({
    className: 'vehicle-icon',
    html: `<div style="background-color: #16a34a; width: 36px; height: 36px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; transform: rotate(-45deg);">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
           </div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  const createUserIcon = () => L.divIcon({
    className: 'user-pulse',
    html: `<div style="position: relative;">
             <div style="position: absolute; top: -10px; left: -10px; width: 40px; height: 40px; background: rgba(59, 130, 246, 0.4); border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
             <div style="position: relative; width: 20px; height: 20px; background: #3b82f6; border: 3px solid white; border-radius: 50%; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>
           </div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  // --- Initialize Map ---
  useEffect(() => {
    if (!document.getElementById('map-container')) return;
    if (mapRef.current) return;

    const map = L.map('map-container', { zoomControl: false }).setView(userLocation, 13);
    
    // Add default tile layer
    updateTileLayer(map, 'STREET');

    // Add CSS animation for pulse
    const style = document.createElement('style');
    style.innerHTML = `@keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } }`;
    document.head.appendChild(style);

    mapRef.current = map;
  }, []);

  // --- Update User Marker ---
  useEffect(() => {
      if (!mapRef.current) return;
      
      // Remove old user marker
      if (userMarkerRef.current) {
          userMarkerRef.current.remove();
      }

      // Add new user marker
      const userMarker = L.marker(userLocation, { icon: createUserIcon() }).addTo(mapRef.current);
      userMarker.bindPopup("Your Location");
      userMarkerRef.current = userMarker;

  }, [userLocation]);

  // --- Handle Tile Layer Switching ---
  const updateTileLayer = (map: L.Map, mode: 'STREET' | 'SATELLITE') => {
    if (tileLayerRef.current) {
        tileLayerRef.current.remove();
    }

    const url = mode === 'SATELLITE' 
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}' 
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'; 

    const attribution = mode === 'SATELLITE'
        ? 'Tiles &copy; Esri'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

    tileLayerRef.current = L.tileLayer(url, { attribution, maxZoom: 19 }).addTo(map);
  };

  useEffect(() => {
    if (mapRef.current) {
        updateTileLayer(mapRef.current, mapMode);
    }
  }, [mapMode]);

  // --- Update Donation Markers ---
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    filteredDonations.forEach(donation => {
        const { lat, lng } = donation.location;
        const { time, fee } = getLogistics(donation.location);
        
        const marker = L.marker([lat, lng], { icon: createCustomIcon('#ef4444') })
            .addTo(mapRef.current!)
            .bindPopup(`
              <div class="text-center min-w-[120px]">
                <strong class="text-sm block mb-1">${donation.donorName}</strong>
                <span class="text-xs text-slate-500 block mb-2">${donation.foodType}</span>
                <div class="flex justify-between items-center text-xs font-bold border-t pt-2 mt-1">
                    <span class="text-slate-700">${time} min</span>
                    <span class="text-green-600 bg-green-50 px-2 py-0.5 rounded">₹${fee}</span>
                </div>
              </div>
            `);
        
        marker.on('click', () => toggleRoute(donation.id));
        markersRef.current.push(marker);
    });
  }, [filteredDonations, userLocation]); // Re-render markers if user moves (fees change)

  // --- Handle Route Drawing & Simulation ---
  useEffect(() => {
    if (!mapRef.current) return;

    // Cleanup previous
    if (routeLayerRef.current) {
        routeLayerRef.current.remove();
        routeLayerRef.current = null;
    }
    if (vehicleMarkerRef.current) {
        vehicleMarkerRef.current.remove();
        vehicleMarkerRef.current = null;
    }

    // Reset Sim
    setSimulationProgress(0);

    if (activeRoute) {
        const target = filteredDonations.find(d => d.id === activeRoute);
        if (target) {
            const start = userLocation;
            const end: [number, number] = [target.location.lat, target.location.lng];
            
            // Generate a slightly more complex route shape
            const corner1: [number, number] = [start[0], (start[1] + end[1]) / 2];
            const corner2: [number, number] = [end[0], (start[1] + end[1]) / 2];
            const routePoints = [start, corner1, corner2, end];

            const initialStats = getLogistics(target.location);
            setEta(initialStats.time);

            // Draw Route
            const polyline = L.polyline(routePoints, {
                color: '#16a34a', 
                weight: 5,        
                opacity: 0.9,
                lineJoin: 'round',
                lineCap: 'round'
            }).addTo(mapRef.current);
            routeLayerRef.current = polyline;

            // Add Vehicle Marker at Start
            const vehicle = L.marker(start, { icon: VehicleIcon, zIndexOffset: 1000 }).addTo(mapRef.current);
            vehicleMarkerRef.current = vehicle;

            // Fit Bounds
            mapRef.current.fitBounds(polyline.getBounds(), { 
                padding: [80, 80],
                maxZoom: 16,
                animate: true
            });

            // Start Animation Loop
            let progress = 0;
            const interval = setInterval(() => {
                progress += 0.4; 
                if (progress > 100) progress = 0; 
                
                setSimulationProgress(progress);

                // Multi-segment interpolation
                // 3 segments: 0-33, 33-66, 66-100
                let p1, p2, segmentProgress;
                
                if (progress < 33.33) {
                    p1 = start; p2 = corner1;
                    segmentProgress = progress / 33.33;
                } else if (progress < 66.66) {
                    p1 = corner1; p2 = corner2;
                    segmentProgress = (progress - 33.33) / 33.33;
                } else {
                    p1 = corner2; p2 = end;
                    segmentProgress = (progress - 66.66) / 33.34;
                }

                const currentLat = p1[0] + (p2[0] - p1[0]) * segmentProgress;
                const currentLng = p1[1] + (p2[1] - p1[1]) * segmentProgress;

                if (vehicleMarkerRef.current) {
                    vehicleMarkerRef.current.setLatLng([currentLat, currentLng]);
                }
                
                // Update ETA text
                const remainingPct = 1 - (progress / 100);
                setEta(Math.max(1, Math.round(initialStats.time * remainingPct)));

            }, 50); 

            return () => clearInterval(interval);
        }
    }
  }, [activeRoute, filteredDonations, userLocation]);

  const toggleRoute = (id: string) => {
    setActiveRoute(prev => prev === id ? null : id);
  };

  const handleRequest = (id: string) => {
    if (!currentUser) {
        alert("Please login to request food.");
        setPage('login');
        return;
    }
    if (confirm("Confirm pickup request?")) {
      assignReceiver(id, currentUser.id);
      setPage('handover');
    }
  };

  // Helper to get active route logistics
  const activeLogistics = activeRoute 
    ? getLogistics(filteredDonations.find(d => d.id === activeRoute)?.location || {lat:0, lng:0}) 
    : null;

  return (
    <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Live Food Map</h1>
                <p className="text-slate-600 max-w-2xl mx-auto">Real-time tracking of available food rescues in your area.</p>
            </div>

            {/* Search & Location Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full">
                    <Search className="absolute left-3 top-3.5 text-slate-400 h-5 w-5" />
                    <input 
                        type="text" 
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search for donor, area, or food..." 
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500" 
                    />
                </div>
                <div className="w-full md:w-auto">
                     <button 
                        onClick={handleUseCurrentLocation}
                        className={`w-full md:w-auto flex items-center justify-center space-x-2 px-6 py-3 rounded-lg border font-medium transition-colors ${usingLiveLocation ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                     >
                        <Locate size={18} className={usingLiveLocation ? 'animate-pulse' : ''} />
                        <span>{usingLiveLocation ? 'Using Live GPS' : 'Use Current Location'}</span>
                     </button>
                </div>
                <div className="w-full md:w-48">
                    <select 
                        value={foodTypeInput}
                        onChange={(e) => setFoodTypeInput(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    >
                        <option value="">All Types</option>
                        <option value="Meals">Meals</option>
                        <option value="Produce">Produce</option>
                        <option value="Bakery">Bakery</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-16rem)]">
                {/* Left Column: List */}
                <div className="w-full lg:w-1/3 overflow-y-auto pr-2 space-y-4">
                    {filteredDonations.length === 0 && (
                        <div className="text-center py-10 text-slate-500">
                            <MapPinned className="mx-auto mb-2 opacity-50" size={32} />
                            <p>No donations found matching your search.</p>
                        </div>
                    )}
                    {filteredDonations.map(donation => {
                        const logistics = getLogistics(donation.location);
                        return (
                            <div key={donation.id} 
                                className={`bg-white rounded-xl shadow-sm border p-4 cursor-pointer transition-all ${activeRoute === donation.id ? 'border-green-500 ring-2 ring-green-100' : 'border-slate-200 hover:border-green-300'}`}
                                onClick={() => toggleRoute(donation.id)}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-slate-900">{donation.donorName}</h3>
                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">₹{logistics.fee}</span>
                                </div>
                                <p className="text-xs text-slate-500 mb-3">{donation.address}</p>
                                <div className="flex items-center space-x-4 text-xs font-medium text-slate-600">
                                    <div className="flex items-center"><Clock size={12} className="mr-1"/> {logistics.time} min</div>
                                    <div className="flex items-center"><MapPin size={12} className="mr-1"/> {logistics.dist} km</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Right Column: Map */}
                <div className="w-full lg:w-2/3 relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100">
                    <div id="map-container" className="w-full h-full z-0" style={{ minHeight: '500px' }}></div>

                    {/* Map Controls */}
                    <div className="absolute top-4 right-4 z-[400] flex flex-col gap-2">
                        <button 
                            onClick={() => setMapMode(prev => prev === 'STREET' ? 'SATELLITE' : 'STREET')}
                            className="bg-white p-2 rounded-lg shadow-md border border-slate-200 hover:bg-slate-50 text-slate-700"
                            title="Toggle Satellite View"
                        >
                            {mapMode === 'STREET' ? <Satellite size={20} /> : <Layers size={20} />}
                        </button>
                        <button 
                            className="bg-white p-2 rounded-lg shadow-md border border-slate-200 hover:bg-slate-50 text-slate-700"
                            onClick={() => {
                                if(mapRef.current) {
                                    mapRef.current.flyTo(userLocation, 14, { animate: true });
                                }
                            }}
                            title="Recenter Map"
                        >
                            <Crosshair size={20} />
                        </button>
                    </div>

                    {/* Live Tracking Bottom Sheet */}
                    {activeRoute && activeLogistics && (
                        <div className="absolute bottom-0 left-0 right-0 z-[400] bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] animate-slide-up">
                            
                            {/* Progress Bar Line */}
                            <div className="w-full h-1 bg-slate-100">
                                <div 
                                    className="h-full bg-green-500 transition-all duration-300 ease-linear"
                                    style={{ width: `${simulationProgress}%` }}
                                ></div>
                            </div>

                            <div className="p-4 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="flex items-center w-full md:w-auto">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 shrink-0">
                                        <Bike className="text-green-600 w-6 h-6 animate-pulse" />
                                    </div>
                                    <div>
                                        <div className="flex items-center">
                                            <h3 className="font-bold text-slate-900 text-lg mr-2">
                                                {simulationProgress > 95 ? "Arriving Now" : `Arriving in ${eta} mins`}
                                            </h3>
                                            <span className="text-[10px] font-bold bg-green-500 text-white px-2 py-0.5 rounded animate-pulse">LIVE</span>
                                        </div>
                                        <p className="text-sm text-slate-500">
                                            Picking up from {filteredDonations.find(d => d.id === activeRoute)?.donorName}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <div className="text-right hidden md:block">
                                        <div className="text-2xl font-bold text-slate-900">₹{activeLogistics.fee}</div>
                                        <div className="text-xs text-slate-500">Delivery Fee</div>
                                    </div>
                                    <button 
                                        onClick={() => handleRequest(activeRoute)}
                                        className="flex-1 md:flex-none px-8 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                    >
                                        Confirm Pickup
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default FindFood;