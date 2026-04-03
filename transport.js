       // ==================== DATA ====================
        const LOCATIONS = [
            { name: 'Maseru', coords: [-29.6100, 27.5500], category: 'city', address: 'Capital City, Lesotho' },
            { name: 'Teyateyaneng', coords: [-29.1500, 27.7500], category: 'city', address: 'Northern Region' },
            { name: 'Leribe', coords: [-28.9000, 28.1500], category: 'city', address: 'Northern Highland' },
            { name: 'Mafeteng', coords: [-29.8000, 27.2500], category: 'city', address: 'Southern Region' },
            { name: 'Sehlabathebe Lodge', coords: [-30.3500, 28.6500], category: 'landmark', address: 'Mountain Lodging' },
            { name: 'Ha Baroana Waterfall', coords: [-29.5000, 27.8000], category: 'landmark', address: 'Nature Reserve' },
            { name: 'Thaba-Bosiu Plateau', coords: [-29.5500, 27.7000], category: 'landmark', address: 'Historic Site' }
        ];

        const CARS = [
            { id: 1, name: 'Toyota Corolla', type: 'Sedan', price: 450, rating: 4.8, capacity: '5 seats', fuel: 'Petrol', emoji: '🚗' },
            { id: 2, name: 'Toyota Fortuner', type: 'SUV', price: 750, rating: 4.9, capacity: '7 seats', fuel: 'Diesel', emoji: '🚙' },
            { id: 3, name: 'Hyundai i10', type: 'Hatchback', price: 350, rating: 4.6, capacity: '5 seats', fuel: 'Petrol', emoji: '🚗' }
        ];

        const FLIGHTS = [
            {
                id: 1,
                airline: 'Lesotho Airways',
                departure: '08:00',
                arrival: '10:30',
                duration: '2h 30m',
                price: 1200,
                gate: 'B12',
                fromAirport: 'JNB',
                toAirport: 'MSU'
            },
            {
                id: 2,
                airline: 'African Sky Express',
                departure: '12:15',
                arrival: '14:45',
                duration: '2h 30m',
                price: 1000,
                gate: 'A8',
                fromAirport: 'JNB',
                toAirport: 'MSU'
            },
            {
                id: 3,
                airline: 'Royal Air',
                departure: '16:00',
                arrival: '18:30',
                duration: '2h 30m',
                price: 1150,
                gate: 'C5',
                fromAirport: 'JNB',
                toAirport: 'MSU'
            }
        ];

        const STATUS_MESSAGES = [
            "🏔️ Your chariot glides through Lesotho's majestic valleys…",
            "🌄 The mountain peaks guide your path forward…",
            "🏛️ Traveling through lands blessed by ancient spirits…",
            "🌅 Your journey unfolds beneath African skies…",
            "🛣️ Each kilometer brings you closer to your destination…",
            "🌍 The heartland of Africa welcomes your passage…",
            "🗻 Through winding roads and sacred places…"
        ];

        // ==================== STATE ====================
        let selectedRideType = null;
        let selectedRoute = null;
        let selectedCar = null;
        let selectedFlight = null;
        let currentRideDistance = 0;
        let currentRideTime = 0;
        let rideMap = null;
        let dashboardMap = null;
        let routePolylines = [];
        let vehicleMarker = null;
        let journeyActive = false;
        let userLocation = null;

        // ==================== INITIALIZATION ====================
        document.addEventListener('DOMContentLoaded', () => {
            initializeTabs();
            initializeRideBooking();
            initializeCarRental();
            initializeFlights();
            initializeDashboard();
        });

        function initializeTabs() {
            document.querySelectorAll('.nav-button').forEach(button => {
                button.addEventListener('click', (e) => {
                    const tabName = e.target.dataset.tab;
                    switchTab(tabName);
                });
            });
        }

        function switchTab(tabName) {
            document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.nav-button').forEach(btn => btn.classList.remove('active'));
            document.querySelector(`#${tabName}`).classList.add('active');
            document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

            if (tabName === 'dashboard' && dashboardMap) {
                setTimeout(() => dashboardMap.invalidateSize(), 100);
            }
        }

        // ==================== GEOLOCATION ====================
        function requestGeolocation() {
            const gpsBtn = document.getElementById('detect-location');
            const gpsIcon = document.getElementById('gps-icon');
            const gpsText = document.getElementById('gps-text');
            
            gpsBtn.disabled = true;
            gpsIcon.textContent = '⏳';
            gpsText.textContent = 'Detecting...';

            const modal = document.getElementById('geolocation-modal');
            modal.classList.add('show');

            if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        userLocation = [latitude, longitude];
                        
                        const nearestLocation = findNearestLocation([latitude, longitude]);
                        
                        document.getElementById('geo-status').textContent = '✓';
                        document.getElementById('geo-address').textContent = 
                            `📍 ${nearestLocation.name} (${nearestLocation.address})`;
                        
                        setTimeout(() => {
                            document.getElementById('pickup').value = nearestLocation.name;
                            document.getElementById('pickup').dataset.coords = JSON.stringify(nearestLocation.coords);
                            closeModal('geolocation-modal');
                            gpsBtn.disabled = false;
                            gpsIcon.textContent = '📍';
                            gpsText.textContent = 'Detect My Location';
                            calculateRoute();
                        }, 1500);
                    },
                    (error) => {
                        console.log('Geolocation error:', error);
                        document.getElementById('geo-status').textContent = '⚠️';
                        document.getElementById('geo-address').textContent = 
                            'Unable to access GPS. Using default location.';
                        
                        setTimeout(() => {
                            const randomLoc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
                            document.getElementById('pickup').value = randomLoc.name;
                            document.getElementById('pickup').dataset.coords = JSON.stringify(randomLoc.coords);
                            closeModal('geolocation-modal');
                            gpsBtn.disabled = false;
                            gpsIcon.textContent = '📍';
                            gpsText.textContent = 'Detect My Location';
                            calculateRoute();
                        }, 1500);
                    },
                    { enableHighAccuracy: true, timeout: 10000 }
                );
            } else {
                document.getElementById('geo-address').textContent = 'Geolocation not supported in your browser';
                gpsBtn.disabled = false;
                gpsIcon.textContent = '📍';
                gpsText.textContent = 'Detect My Location';
            }
        }

        function findNearestLocation(coords) {
            let nearest = LOCATIONS[0];
            let minDistance = calculateDistance(coords, nearest.coords);

            LOCATIONS.forEach(loc => {
                const distance = calculateDistance(coords, loc.coords);
                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = loc;
                }
            });

            return nearest;
        }

        // ==================== RIDE BOOKING ====================
        function initializeRideBooking() {
            initializeMap();
            setupAutocomplete('pickup', 'pickup-suggestions');
            setupAutocomplete('dropoff', 'dropoff-suggestions');
            setupRideOptions();

            document.getElementById('detect-location').addEventListener('click', requestGeolocation);
            document.getElementById('book-ride-btn').addEventListener('click', bookRide);
            document.getElementById('pickup').addEventListener('change', calculateRoute);
            document.getElementById('dropoff').addEventListener('change', calculateRoute);
            document.getElementById('pickup').addEventListener('keyup', calculateRoute);
            document.getElementById('dropoff').addEventListener('keyup', calculateRoute);
        }

        function initializeMap() {
            rideMap = L.map('ride-map').setView([-29.6100, 27.5500], 10);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap',
                maxZoom: 19
            }).addTo(rideMap);
        }

        function setupAutocomplete(inputId, suggestionsId) {
            const input = document.getElementById(inputId);
            const suggestionsDiv = document.getElementById(suggestionsId);

            input.addEventListener('input', (e) => {
                const value = e.target.value.toLowerCase();
                suggestionsDiv.innerHTML = '';

                if (value.length === 0) return;

                const matches = LOCATIONS.filter(loc =>
                    loc.name.toLowerCase().includes(value)
                );

                matches.forEach(loc => {
                    const div = document.createElement('div');
                    div.className = 'suggestion-item';
                    div.innerHTML = `<strong>${loc.name}</strong><br><small>${loc.address}</small>`;
                    div.addEventListener('click', () => {
                        input.value = loc.name;
                        input.dataset.coords = JSON.stringify(loc.coords);
                        suggestionsDiv.innerHTML = '';
                        calculateRoute();
                    });
                    suggestionsDiv.appendChild(div);
                });
            });

            document.addEventListener('click', (e) => {
                if (e.target !== input && !suggestionsDiv.contains(e.target)) {
                    suggestionsDiv.innerHTML = '';
                }
            });
        }

        function setupRideOptions() {
            const container = document.getElementById('ride-options');
            const rideTypes = [
                { type: 'Standard', basePrice: 50, description: 'Economy', icon: '🚗', multiplier: 1 },
                { type: 'XL', basePrice: 75, description: 'Spacious', icon: '🚙', multiplier: 1.3 },
                { type: 'Luxury', basePrice: 120, description: 'Premium', icon: '✨', multiplier: 1.8 }
            ];

            rideTypes.forEach(ride => {
                const card = document.createElement('div');
                card.className = 'ride-card';
                card.innerHTML = `
                    <div style="font-size: 2.2em; margin-bottom: 10px;">${ride.icon}</div>
                    <div class="ride-type">${ride.type}</div>
                    <div class="ride-price">LSL ${ride.basePrice}</div>
                    <div class="ride-description">${ride.description}</div>
                `;
                card.addEventListener('click', () => selectRideType(ride, card));
                container.appendChild(card);
            });
        }

        function selectRideType(ride, element) {
            document.querySelectorAll('.ride-card').forEach(card => card.classList.remove('selected'));
            element.classList.add('selected');
            selectedRideType = ride;
            calculateRoute();
        }

        function calculateRoute() {
            const pickupInput = document.getElementById('pickup').value;
            const dropoffInput = document.getElementById('dropoff').value;

            if (!pickupInput || !dropoffInput) {
                document.getElementById('routes-container').innerHTML = '';
                return;
            }

            const pickup = LOCATIONS.find(l => l.name === pickupInput);
            const dropoff = LOCATIONS.find(l => l.name === dropoffInput);

            if (!pickup || !dropoff) return;

            // Calculate base distance
            const baseDistance = calculateDistance(pickup.coords, dropoff.coords);
            currentRideDistance = baseDistance;

            // Generate multiple routes with variations
            const routes = generateMultipleRoutes(pickup, dropoff);
            displayRoutes(routes);
            displayRoutesOnMap(routes, pickup, dropoff);

            // Update base stats
            document.getElementById('distance-info').textContent = baseDistance.toFixed(1);
            document.getElementById('time-info').textContent = Math.ceil(baseDistance / 40) * 10;
        }

        function generateMultipleRoutes(pickup, dropoff) {
            const baseDistance = calculateDistance(pickup.coords, dropoff.coords);
            const baseTime = Math.ceil(baseDistance / 40);

            return [
                {
                    name: 'Northern Pass',
                    distance: baseDistance * 0.95,
                    time: baseTime * 0.95,
                    issues: ['🔴 Heavy Traffic - Peak Hours', '⚠️ Minor Road Construction'],
                    severity: 'high',
                    coords: generateCurvedRoute(pickup.coords, dropoff.coords, 0.3),
                    color: '#FF6B6B'
                },
                {
                    name: 'Direct Route',
                    distance: baseDistance,
                    time: baseTime,
                    issues: ['✓ Clear Traffic', 'Well Maintained Road'],
                    severity: 'info',
                    coords: generateCurvedRoute(pickup.coords, dropoff.coords, 0),
                    color: '#4CAF50'
                },
                {
                    name: 'Mountain Loop',
                    distance: baseDistance * 1.15,
                    time: baseTime * 1.25,
                    issues: ['⚠️ Bumpy Road Conditions', '🚧 Light Traffic', '🗻 Scenic Views'],
                    severity: 'warning',
                    coords: generateCurvedRoute(pickup.coords, dropoff.coords, -0.35),
                    color: '#FFA500'
                },
                {
                    name: 'Express Highway',
                    distance: baseDistance * 1.05,
                    time: baseTime * 0.85,
                    issues: ['✓ Smooth Highway', '⚠️ Toll Road (LSL 25)'],
                    severity: 'info',
                    coords: generateCurvedRoute(pickup.coords, dropoff.coords, 0.15),
                    color: '#9C27B0'
                }
            ];
        }

        function generateCurvedRoute(start, end, curveAmount) {
            const points = [];
            for (let i = 0; i <= 1; i += 0.05) {
                const lat = start[0] + (end[0] - start[0]) * i;
                const lng = start[1] + (end[1] - start[1]) * i;
                
                // Add curve offset
                const offsetLat = Math.sin(i * Math.PI) * curveAmount;
                const offsetLng = Math.cos(i * Math.PI) * curveAmount;
                
                points.push([lat + offsetLat, lng + offsetLng]);
            }
            return points;
        }

        function displayRoutes(routes) {
            const container = document.getElementById('routes-container');
            container.innerHTML = '<h3 style="color: rgba(255,255,255,0.8); margin-bottom: 15px;">Available Routes:</h3>';

            routes.forEach((route, index) => {
                const card = document.createElement('div');
                card.className = `route-suggestion ${index === 1 ? 'selected' : ''}`;
                if (index === 1) {
                    card.classList.add('fastest');
                    selectedRoute = route;
                }

                const isFastest = index === 1;
                const isGreen = index === 1;

                card.innerHTML = `
                    <div class="route-header">
                        <div class="route-name">${route.name}</div>
                        ${isFastest ? '<span class="route-badge badge-fastest">⚡ Fastest</span>' : ''}
                    </div>
                    <div class="route-details">
                        <div class="route-detail">📏 <strong>${route.distance.toFixed(1)} km</strong></div>
                        <div class="route-detail">⏱️ <strong>${Math.ceil(route.time)} min</strong></div>
                        <div class="route-detail">💰 <strong>LSL ${(selectedRideType ? Math.ceil(50 + route.distance * 10 * selectedRideType.multiplier) : '--')}</strong></div>
                    </div>
                    <div class="route-issues ${route.severity === 'warning' ? 'warning' : route.severity === 'info' ? 'info' : ''}">
                        ${route.issues.map(issue => `<div>${issue}</div>`).join('')}
                    </div>
                `;

                card.addEventListener('click', () => {
                    document.querySelectorAll('.route-suggestion').forEach(r => r.classList.remove('selected'));
                    card.classList.add('selected');
                    selectedRoute = route;
                    displayRoutesOnMap([route], null, null, true);
                });

                container.appendChild(card);
            });
        }

        function displayRoutesOnMap(routes, pickup, dropoff, singleRoute = false) {
            // Clear previous routes
            routePolylines.forEach(poly => rideMap.removeLayer(poly));
            routePolylines = [];

            rideMap.eachLayer(layer => {
                if (layer instanceof L.Marker) {
                    rideMap.removeLayer(layer);
                }
            });

            if (!singleRoute) {
                // Display all routes
                routes.forEach((route, index) => {
                    const polyline = L.polyline(route.coords, {
                        color: route.color,
                        weight: index === 1 ? 4 : 2,
                        opacity: index === 1 ? 1 : 0.5,
                        dashArray: index === 1 ? '' : '5, 5'
                    }).addTo(rideMap);
                    routePolylines.push(polyline);
                });

                // Add markers
                if (pickup && dropoff) {
                    L.marker(pickup.coords, {
                        icon: L.divIcon({
                            html: '<div style="background: linear-gradient(135deg, #4CAF50, #45a049); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3); font-size: 20px;">📍</div>',
                            iconSize: [40, 40],
                            className: 'pulse'
                        })
                    }).addTo(rideMap).bindPopup(`<strong>${pickup.name}</strong><br>${pickup.address}`);

                    L.marker(dropoff.coords, {
                        icon: L.divIcon({
                            html: '<div style="background: linear-gradient(135deg, #667eea, #764ba2); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3); font-size: 20px;">🎯</div>',
                            iconSize: [40, 40]
                        })
                    }).addTo(rideMap).bindPopup(`<strong>${dropoff.name}</strong><br>${dropoff.address}`);

                    const bounds = L.latLngBounds([pickup.coords, dropoff.coords]);
                    rideMap.fitBounds(bounds, { padding: [80, 80] });
                }
            } else if (selectedRoute) {
                // Display only selected route
                const polyline = L.polyline(selectedRoute.coords, {
                    color: '#4CAF50',
                    weight: 4,
                    opacity: 1
                }).addTo(rideMap);
                routePolylines.push(polyline);
            }
        }

        function bookRide() {
            if (!selectedRideType || !document.getElementById('pickup').value || !document.getElementById('dropoff').value || !selectedRoute) {
                alert('Please select pickup, destination, route, and ride type');
                return;
            }

            const totalPrice = Math.ceil(selectedRideType.basePrice + (selectedRoute.distance * 10 * selectedRideType.multiplier));
            const modal = document.getElementById('ride-confirmation-modal');
            
            document.getElementById('ride-type-confirm').textContent = selectedRideType.type;
            document.getElementById('total-price-confirm').textContent = totalPrice;
            document.getElementById('pickup-confirm').textContent = document.getElementById('pickup').value;
            document.getElementById('destination-confirm').textContent = document.getElementById('dropoff').value;
            document.getElementById('route-confirm').textContent = selectedRoute.name;
            document.getElementById('driver-time').textContent = Math.floor(Math.random() * 8) + 3;

            modal.classList.add('show');
        }

        // ==================== CAR RENTAL ====================
        function initializeCarRental() {
            const grid = document.getElementById('car-grid');
            CARS.forEach(car => {
                const card = document.createElement('div');
                card.className = 'car-card';
                card.innerHTML = `
                    <div class="car-image">${car.emoji}</div>
                    <div class="car-details">
                        <div class="car-name">${car.name}</div>
                        <div class="car-description">${car.type} • ${car.capacity}</div>
                        <div class="car-specs">
                            <span>⛽ ${car.fuel}</span>
                            <span class="car-rating">⭐ ${car.rating}</span>
                        </div>
                        <div class="car-price">LSL ${car.price}/day</div>
                        <button class="rent-button" onclick="rentCar(${car.id}, '${car.name}', ${car.price})">Rent Now</button>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        function rentCar(carId, carName, pricePerDay) {
            selectedCar = { id: carId, name: carName, price: pricePerDay };
            const modal = document.getElementById('rental-days-modal');
            document.getElementById('rental-days-input').value = '1';
            updateRentalTotal();
            modal.classList.add('show');
        }

        function updateRentalTotal() {
            const days = parseInt(document.getElementById('rental-days-input').value) || 1;
            const total = days * selectedCar.price;
            document.getElementById('rental-total').textContent = total;
        }

        function confirmRental() {
            const days = parseInt(document.getElementById('rental-days-input').value);
            const total = days * selectedCar.price;
            closeModal('rental-days-modal');

            const modal = document.getElementById('rental-confirmation-modal');
            document.getElementById('rental-car-confirm').textContent = selectedCar.name;
            document.getElementById('rental-days-confirm').textContent = days;
            document.getElementById('rental-price-per-day').textContent = selectedCar.price;
            document.getElementById('rental-total-confirm').textContent = total;
            modal.classList.add('show');
        }

        document.getElementById('rental-days-input')?.addEventListener('input', updateRentalTotal);

        // ==================== FLIGHTS ====================
        function initializeFlights() {
            const container = document.getElementById('flights-container');
            FLIGHTS.forEach(flight => {
                const card = document.createElement('div');
                card.className = 'flight-card';
                card.innerHTML = `
                    <div class="flight-airline">${flight.airline}</div>
                    <div class="flight-times">
                        <div class="flight-time-row">
                            <div class="flight-time">
                                <div class="flight-time-value">${flight.departure}</div>
                                <div class="flight-airport">${flight.fromAirport}</div>
                            </div>
                            <div class="flight-duration">✈️<br>${flight.duration}</div>
                            <div class="flight-time">
                                <div class="flight-time-value">${flight.arrival}</div>
                                <div class="flight-airport">${flight.toAirport}</div>
                            </div>
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <div class="flight-price">LSL ${flight.price}</div>
                        <button class="book-flight-button" onclick="bookFlight(${flight.id}, '${flight.airline}', '${flight.departure}', '${flight.arrival}', '${flight.gate}', ${flight.price})">Book</button>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        function bookFlight(flightId, airline, departure, arrival, gate, price) {
            selectedFlight = { id: flightId, airline, departure, arrival, gate, price };
            const modal = document.getElementById('flight-confirmation-modal');
            document.getElementById('flight-airline-confirm').textContent = airline;
            document.getElementById('flight-times-confirm').textContent = `${departure} → ${arrival}`;
            document.getElementById('flight-gate-confirm').textContent = gate;
            document.getElementById('confirmation-number').textContent = Math.floor(Math.random() * 999999);
            modal.classList.add('show');
        }

        // ==================== DASHBOARD ====================
        function initializeDashboard() {
            dashboardMap = L.map('dashboard-map').setView([-29.6100, 27.5500], 10);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap',
                maxZoom: 19
            }).addTo(dashboardMap);

            document.getElementById('return-home-btn').addEventListener('click', stopJourney);
        }

        function goToDashboard() {
            closeModal('ride-confirmation-modal');
            switchTab('dashboard');
            startJourney();
        }

        function startJourney() {
            const pickup = LOCATIONS.find(l => l.name === document.getElementById('pickup').value);
            const dropoff = LOCATIONS.find(l => l.name === document.getElementById('dropoff').value);

            if (!pickup || !dropoff) return;

            journeyActive = true;

            // Clear previous layers
            dashboardMap.eachLayer(layer => {
                if (!(layer instanceof L.TileLayer)) {
                    dashboardMap.removeLayer(layer);
                }
            });

            // Add selected route
            if (selectedRoute) {
                L.polyline(selectedRoute.coords, {
                    color: '#4CAF50',
                    weight: 5,
                    opacity: 0.85
                }).addTo(dashboardMap);
            }

            // Add markers
            L.marker(pickup.coords, {
                icon: L.divIcon({
                    html: '<div style="background: linear-gradient(135deg, #4CAF50, #45a049); width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.4); font-size: 22px;">📍</div>',
                    iconSize: [45, 45]
                })
            }).addTo(dashboardMap).bindPopup(`<strong>Start: ${pickup.name}</strong>`);

            L.marker(dropoff.coords, {
                icon: L.divIcon({
                    html: '<div style="background: linear-gradient(135deg, #667eea, #764ba2); width: 45px; height: 45px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.4); font-size: 22px;">🎯</div>',
                    iconSize: [45, 45]
                })
            }).addTo(dashboardMap).bindPopup(`<strong>Destination: ${dropoff.name}</strong>`);

            const bounds = L.latLngBounds([pickup.coords, dropoff.coords]);
            dashboardMap.fitBounds(bounds, { padding: [100, 100] });

            animateVehicle(pickup.coords, dropoff.coords);
        }

        function animateVehicle(start, end) {
            const steps = 120;
            const duration = 25000;
            const stepDuration = duration / steps;
            let currentStep = 0;

            const animate = () => {
                if (!journeyActive || currentStep > steps) return;

                const progress = currentStep / steps;
                const lat = start[0] + (end[0] - start[0]) * progress;
                const lng = start[1] + (end[1] - start[1]) * progress;

                if (vehicleMarker) dashboardMap.removeLayer(vehicleMarker);

                vehicleMarker = L.marker([lat, lng], {
                    icon: L.divIcon({
                        html: '<div style="background: white; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; box-shadow: 0 4px 15px rgba(0,0,0,0.4); border: 3px solid #667eea; animation: pulse 1.5s infinite;">🚗</div>',
                        iconSize: [48, 48]
                    })
                }).addTo(dashboardMap);

                const distRemaining = selectedRoute.distance * (1 - progress);
                const timeRemaining = Math.ceil(selectedRoute.time * (1 - progress));
                const speed = Math.random() * 40 + 65;

                document.getElementById('remaining-distance').textContent = distRemaining.toFixed(1) + ' km';
                document.getElementById('eta-time').textContent = timeRemaining + ' min';
                document.getElementById('current-speed').textContent = speed.toFixed(0) + ' km/h';

                if (currentStep % 20 === 0) {
                    const msg = STATUS_MESSAGES[Math.floor(Math.random() * STATUS_MESSAGES.length)];
                    document.getElementById('status-message').textContent = msg;
                }

                currentStep++;
                setTimeout(animate, stepDuration);
            };

            animate();
        }

        function stopJourney() {
            journeyActive = false;
            if (vehicleMarker) dashboardMap.removeLayer(vehicleMarker);
            document.getElementById('status-message').textContent = '🏰 Your journey complete! Select a new ride to continue exploring the kingdom...';
            document.getElementById('remaining-distance').textContent = '-- km';
            document.getElementById('eta-time').textContent = '-- min';
            document.getElementById('current-speed').textContent = '-- km/h';
        }

        // ==================== UTILITIES ====================
        function calculateDistance(coord1, coord2) {
            const R = 6371;
            const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
            const dLng = (coord2[1] - coord1[1]) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) *
                      Math.sin(dLng/2) * Math.sin(dLng/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('show');
        }

        // Add CSS animation for pulse
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
        `;
        document.head.appendChild(style);