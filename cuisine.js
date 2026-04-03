   const districts = [
      "Maseru", "Leribe", "Berea", "Mafeteng", "Mohale's Hoek",
      "Quthing", "Qacha's Nek", "Mokhotlong", "Thaba-Tseka", "Butha-Buthe"
    ];

    const services = ["Booking", "Delivery", "Pickup"];
    const countryOptions = [
      { continent: "Africa", country: "Nigeria" },
      { continent: "Asia", country: "Japan" },
      { continent: "Europe", country: "Italy" },
      { continent: "North America", country: "USA" },
      { continent: "South America", country: "Brazil" },
      { continent: "Oceania", country: "Australia" }
    ];

    const dishes = [
      { id: "d1", name: "Motoho Dawn Porridge", img: "https://source.unsplash.com/400x300/?porridge,breakfast", ingredients: "Sorghum, fermented milk, honey", allergies: "Contains dairy" },
      { id: "d2", name: "Papa ea Poone Crown", img: "https://source.unsplash.com/400x300/?maize,meal", ingredients: "Maize meal, butter drizzle, herbs", allergies: "May contain dairy" },
      { id: "d3", name: "Nyekoe Mountain Stew", img: "https://source.unsplash.com/400x300/?stew,beef", ingredients: "Beef, beans, carrots, mountain spices", allergies: "No major allergens" },
      { id: "d4", name: "Sesotho Grilled Trout", img: "https://source.unsplash.com/400x300/?grilled,fish", ingredients: "Fresh trout, lemon, wild rosemary", allergies: "Contains fish" },
      { id: "d5", name: "Spinach Moroho Velvet", img: "https://source.unsplash.com/400x300/?spinach,vegetable", ingredients: "Spinach, onion, tomato, olive oil", allergies: "No major allergens" },
      { id: "d6", name: "Likhobe Harvest Bowl", img: "https://source.unsplash.com/400x300/?corn,beans,bowl", ingredients: "Maize kernels, beans, pumpkin", allergies: "No major allergens" },
      { id: "d7", name: "Firepit Lamb Skewers", img: "https://source.unsplash.com/400x300/?lamb,skewers", ingredients: "Lamb, garlic, chili glaze", allergies: "No major allergens" },
      { id: "d8", name: "Maloti Herb Chicken", img: "https://source.unsplash.com/400x300/?herb,chicken", ingredients: "Chicken, thyme, garlic, citrus", allergies: "No major allergens" },
      { id: "d9", name: "Mountain Berry Tart", img: "https://source.unsplash.com/400x300/?berry,tart", ingredients: "Berries, flour, butter, cream", allergies: "Contains gluten, dairy" },
      { id: "d10", name: "Golden Vetkoek Clouds", img: "https://source.unsplash.com/400x300/?fried,bread", ingredients: "Flour, yeast, oil, savory filling", allergies: "Contains gluten" },
      { id: "d11", name: "Smoked River Carp", img: "https://source.unsplash.com/400x300/?smoked,fish", ingredients: "Carp, wood smoke, peppers", allergies: "Contains fish" },
      { id: "d12", name: "Rosemary Potjie Dream", img: "https://source.unsplash.com/400x300/?potjie,stew", ingredients: "Seasonal vegetables, beef, rosemary", allergies: "No major allergens" }
    ];

    const countrySuggestions = {
      Nigeria: ["d3", "d7", "d10"],
      Japan: ["d4", "d5", "d11"],
      Italy: ["d2", "d8", "d9"],
      USA: ["d7", "d8", "d10"],
      Brazil: ["d6", "d7", "d9"],
      Australia: ["d4", "d8", "d12"]
    };

    const reviewVolume = {
      r1: 2142, r2: 1988, r3: 1762, r4: 1654, r5: 2098, r6: 1540, r7: 1488, r8: 1322,
      r9: 1888, r10: 1590, r11: 1712, r12: 1410, r13: 1824, r14: 1676, r15: 1956, r16: 1502,
      r17: 1744, r18: 1620, r19: 2010, r20: 1588
    };

    const restaurants = [
      { id: "r1", name: "Skyline Khotla", district: "Maseru", cuisine: "Basotho Fusion", desc: "A lantern-lit court where city rhythm meets village soul.", image: "https://source.unsplash.com/600x400/?restaurant,lesotho,food", services: ["Booking","Delivery","Pickup"], dishIds: ["d1","d3","d5","d9"], mostOrdered: ["d3","d1"], suggestedCountries: ["Nigeria","Italy","USA"] },
      { id: "r2", name: "Thaba Ember House", district: "Maseru", cuisine: "Fire Grill", desc: "Charcoal melodies and moonlit sauces in a modern palace.", image: "https://source.unsplash.com/600x400/?steakhouse,restaurant", services: ["Booking","Pickup"], dishIds: ["d7","d8","d10","d12"], mostOrdered: ["d7","d8"], suggestedCountries: ["USA","Brazil","Australia"] },
      { id: "r3", name: "Leribe Moon Pot", district: "Leribe", cuisine: "Highland Comfort", desc: "Warm pots simmer while valley winds hum old songs.", image: "https://source.unsplash.com/600x400/?stew,restaurant", services: ["Booking","Delivery"], dishIds: ["d2","d3","d6","d12"], mostOrdered: ["d6","d3"], suggestedCountries: ["Nigeria","Brazil","Italy"] },
      { id: "r4", name: "Hlotse River Table", district: "Leribe", cuisine: "River & Hearth", desc: "Fresh catches and grain feasts beside the silver stream.", image: "https://source.unsplash.com/600x400/?river,food,restaurant", services: ["Booking","Pickup"], dishIds: ["d4","d11","d5"], mostOrdered: ["d4","d11"], suggestedCountries: ["Japan","Australia","Italy"] },
      { id: "r5", name: "Berea Velvet Spoon", district: "Berea", cuisine: "Artisan Basotho", desc: "A quiet sanctuary where sauces bloom like dawn.", image: "https://source.unsplash.com/600x400/?fine,dining,food", services: ["Booking","Delivery","Pickup"], dishIds: ["d1","d5","d8","d9"], mostOrdered: ["d8","d9"], suggestedCountries: ["Italy","Japan","USA"] },
      { id: "r6", name: "Teyateyaneng Flame", district: "Berea", cuisine: "Open Fire", desc: "Sparks leap, drums echo, and every plate glows.", image: "https://source.unsplash.com/600x400/?grill,restaurant,night", services: ["Delivery","Pickup"], dishIds: ["d7","d10","d12"], mostOrdered: ["d10","d7"], suggestedCountries: ["USA","Brazil","Nigeria"] },
      { id: "r7", name: "Mafeteng Orchard Hall", district: "Mafeteng", cuisine: "Harvest Kitchen", desc: "Fields, fruit, and storytelling broth in one embrace.", image: "https://source.unsplash.com/600x400/?farm,to-table,restaurant", services: ["Booking","Delivery"], dishIds: ["d2","d6","d9","d5"], mostOrdered: ["d2","d6"], suggestedCountries: ["Brazil","Italy","Australia"] },
      { id: "r8", name: "Sunset Motoho Loft", district: "Mafeteng", cuisine: "Breakfast & Brunch", desc: "Morning clouds, golden porridge, and quiet joy.", image: "https://source.unsplash.com/600x400/?brunch,restaurant", services: ["Booking","Pickup"], dishIds: ["d1","d2","d9"], mostOrdered: ["d1","d9"], suggestedCountries: ["Italy","USA","Japan"] },
      { id: "r9", name: "Hoek Star Courtyard", district: "Mohale's Hoek", cuisine: "Traditional Royal", desc: "Ancient recipes revived under a chandelier of stars.", image: "https://source.unsplash.com/600x400/?courtyard,restaurant", services: ["Booking","Delivery","Pickup"], dishIds: ["d3","d6","d8","d12"], mostOrdered: ["d12","d3"], suggestedCountries: ["Nigeria","Australia","USA"] },
      { id: "r10", name: "Mpharane Mist Kitchen", district: "Mohale's Hoek", cuisine: "Mountain Bistro", desc: "A fragrant fog of herbs crowns every serving.", image: "https://source.unsplash.com/600x400/?bistro,food", services: ["Booking","Delivery"], dishIds: ["d4","d5","d11"], mostOrdered: ["d4","d5"], suggestedCountries: ["Japan","Australia","Brazil"] },
      { id: "r11", name: "Quthing Lantern Lodge", district: "Quthing", cuisine: "Lodge Cuisine", desc: "Candles flicker as hearth classics bloom on stoneware.", image: "https://source.unsplash.com/600x400/?lodge,dinner", services: ["Booking","Pickup"], dishIds: ["d2","d7","d8","d10"], mostOrdered: ["d7","d2"], suggestedCountries: ["USA","Nigeria","Italy"] },
      { id: "r12", name: "Senqu Valley Nook", district: "Quthing", cuisine: "Valley Seasonal", desc: "Seasonal treasures gathered from valley and river.", image: "https://source.unsplash.com/600x400/?valley,food", services: ["Delivery","Pickup"], dishIds: ["d5","d6","d11"], mostOrdered: ["d6","d11"], suggestedCountries: ["Japan","Brazil","Australia"] },
      { id: "r13", name: "Nek Whisper Hearth", district: "Qacha's Nek", cuisine: "Hearth & Grain", desc: "A gentle fire and soulful bowls for wandering hearts.", image: "https://source.unsplash.com/600x400/?hearth,restaurant,food", services: ["Booking","Delivery"], dishIds: ["d1","d3","d6","d12"], mostOrdered: ["d1","d12"], suggestedCountries: ["Nigeria","Brazil","Italy"] },
      { id: "r14", name: "Ridge Crown Eatery", district: "Qacha's Nek", cuisine: "Ridge Grill", desc: "Bold cuts and cliffside views of endless sky.", image: "https://source.unsplash.com/600x400/?mountain,restaurant,grill", services: ["Booking","Pickup"], dishIds: ["d7","d8","d10"], mostOrdered: ["d8","d10"], suggestedCountries: ["USA","Australia","Japan"] },
      { id: "r15", name: "Mokhotlong Summit Feast", district: "Mokhotlong", cuisine: "Summit Dining", desc: "Where altitude sharpens appetite and flavor sings.", image: "https://source.unsplash.com/600x400/?mountain,dining", services: ["Booking","Delivery","Pickup"], dishIds: ["d3","d4","d11","d12"], mostOrdered: ["d4","d3"], suggestedCountries: ["Japan","Australia","Nigeria"] },
      { id: "r16", name: "Maloti Breeze Bistro", district: "Mokhotlong", cuisine: "Fresh Highland", desc: "Cool breeze, bright greens, and smoky river fish.", image: "https://source.unsplash.com/600x400/?fresh,fish,restaurant", services: ["Delivery","Pickup"], dishIds: ["d5","d6","d11"], mostOrdered: ["d11","d5"], suggestedCountries: ["Japan","Brazil","Italy"] },
      { id: "r17", name: "Thaba-Tseka Dawn Table", district: "Thaba-Tseka", cuisine: "Dawn Kitchen", desc: "From first light to starlight, each bite feels blessed.", image: "https://source.unsplash.com/600x400/?breakfast,restaurant,cozy", services: ["Booking","Delivery"], dishIds: ["d1","d2","d8","d9"], mostOrdered: ["d2","d8"], suggestedCountries: ["Italy","USA","Australia"] },
      { id: "r18", name: "Cloudpath Cauldron", district: "Thaba-Tseka", cuisine: "Cauldron Classics", desc: "Stews and stories rise together in a copper glow.", image: "https://source.unsplash.com/600x400/?cauldron,stew", services: ["Booking","Pickup"], dishIds: ["d3","d6","d12"], mostOrdered: ["d12","d6"], suggestedCountries: ["Nigeria","Brazil","USA"] },
      { id: "r19", name: "Butha Moonfield Grill", district: "Butha-Buthe", cuisine: "Moonfield Grill", desc: "Night-sky dining with bold embers and sweet endings.", image: "https://source.unsplash.com/600x400/?night,grill,restaurant", services: ["Booking","Delivery","Pickup"], dishIds: ["d7","d8","d9","d10"], mostOrdered: ["d7","d9"], suggestedCountries: ["USA","Italy","Brazil"] },
      { id: "r20", name: "Frontier Herb Atelier", district: "Butha-Buthe", cuisine: "Herb Atelier", desc: "A fragrant frontier where every leaf becomes magic.", image: "https://source.unsplash.com/600x400/?herbs,restaurant", services: ["Booking","Delivery"], dishIds: ["d4","d5","d11"], mostOrdered: ["d5","d4"], suggestedCountries: ["Japan","Australia","Italy"] }
    ];

    restaurants.forEach((r) => {
      r.reviews = reviewVolume[r.id] || 1200;
    });

    const reviews = [
      {
        id: 1,
        name: "Amara K.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        rating: 5,
        date: "2 weeks ago",
        content: "The Motoho Dawn Porridge at Skyline Khotla was absolutely divine! The traditional flavors combined with modern presentation created an unforgettable breakfast experience.",
        restaurant: "Skyline Khotla"
      },
      {
        id: 2,
        name: "James M.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        rating: 5,
        date: "1 month ago",
        content: "Firepit Lamb Skewers at Thaba Ember House were perfectly grilled! The mountain herbs and spices made every bite taste like Lesotho's essence.",
        restaurant: "Thaba Ember House"
      },
      {
        id: 3,
        name: "Sofia L.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
        rating: 4,
        date: "3 weeks ago",
        content: "Leribe Moon Pot serves the most comforting Nyekoe Mountain Stew. It felt like a warm hug from a Basotho grandmother!",
        restaurant: "Leribe Moon Pot"
      },
      {
        id: 4,
        name: "Michael R.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        rating: 5,
        date: "1 week ago",
        content: "Fresh trout at Hlotse River Table was incredible! The lemon and wild rosemary complemented the perfectly cooked fish.",
        restaurant: "Hlotse River Table"
      },
      {
        id: 5,
        name: "Nia T.",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        rating: 5,
        date: "2 months ago",
        content: "The artistic presentation at Berea Velvet Spoon elevated traditional Basotho cuisine to fine dining levels. Absolutely worth the visit!",
        restaurant: "Berea Velvet Spoon"
      },
      {
        id: 6,
        name: "David K.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
        rating: 4,
        date: "3 days ago",
        content: "Golden Vetkoek Clouds at Teyateyaneng Flame brought back childhood memories. Perfectly crispy outside, soft inside!",
        restaurant: "Teyateyaneng Flame"
      }
    ];

    const state = {
      selectedDistricts: new Set(),
      selectedServices: new Set(),
      selectedCountry: "",
      signedIn: false,
      activeRestaurantId: null,
      lastFocusedCard: null,
      hasInteractedWithFilters: false
    };

    const TRADITIONAL_DISH_IDS = ["d1", "d2", "d3", "d6", "d12"];
    const STREET_DISH_IDS = ["d7", "d10", "d11", "d4"];
    const MUST_TRY_IDS = ["d3", "d1", "d10", "d12"];

    const districtFiltersEl = document.getElementById("districtSelect");
    const serviceFiltersEl = document.getElementById("serviceSelect");
    const countryFiltersEl = document.getElementById("countrySelect");
    const gridEl = document.getElementById("restaurantGrid");
    const emptyEl = document.getElementById("emptyState");
    const resultsCountEl = document.getElementById("resultsCount");
    const clearBtn = document.getElementById("clearFiltersBtn");
    const modal = document.getElementById("restaurantModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const cancelBookingBtn = document.getElementById("cancelBookingBtn");
    const bookingForm = document.getElementById("bookingForm");
    const authPrompt = document.getElementById("authPrompt");
    const bookingSuccess = document.getElementById("bookingSuccess");
    const authStatus = document.getElementById("authStatus");
    const toggleAuthBtn = document.getElementById("toggleAuthBtn");

    function getDishById(id) {
      return dishes.find((dish) => dish.id === id);
    }

    function renderTasteHighlights() {
      const tradEl = document.getElementById("traditionalGrid");
      tradEl.innerHTML = "";
      TRADITIONAL_DISH_IDS.forEach((id) => {
        const d = getDishById(id);
        if (!d) return;
        const fig = document.createElement("figure");
        fig.className = "dish-tile";
        fig.innerHTML = `<img src="${d.img}" alt="" loading="lazy" /><figcaption>${d.name}</figcaption>`;
        tradEl.appendChild(fig);
      });

      const streetEl = document.getElementById("streetGrid");
      streetEl.innerHTML = "";
      STREET_DISH_IDS.forEach((id) => {
        const d = getDishById(id);
        if (!d) return;
        const card = document.createElement("article");
        card.className = "street-card";
        card.innerHTML = `
          <img src="${d.img}" alt="" loading="lazy" />
          <div class="body">
            <strong>${d.name}</strong>
            <span>${d.ingredients.split(",").slice(0, 2).join(" · ")}</span>
          </div>`;
        streetEl.appendChild(card);
      });

      const reviewedEl = document.getElementById("topReviewedList");
      reviewedEl.innerHTML = "";
      const top = [...restaurants].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
      top.forEach((r) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", `Open ${r.name}`);
        btn.innerHTML = `
          <img src="${r.image}" alt="${r.name}" class="venue-image" loading="lazy" />
          <div class="venue-content">
            <span class="venue-line">${r.name}</span>
            <span class="venue-meta">${r.district} · ${r.cuisine} · ${r.reviews.toLocaleString()} reviews</span>
          </div>
        `;
        btn.addEventListener("click", () => openModal(r.id, btn));
        li.appendChild(btn);
        reviewedEl.appendChild(li);
      });

      const mustEl = document.getElementById("mustTryRow");
      mustEl.innerHTML = "";
      MUST_TRY_IDS.forEach((id) => {
        const d = getDishById(id);
        if (!d) return;
        const card = document.createElement("div");
        card.className = "must-dish-card";
        card.innerHTML = `
          <img src="${d.img}" alt="${d.name}" loading="lazy" />
          <span class="must-dish-name">${d.name}</span>
        `;
        card.addEventListener("click", () => {
          document.getElementById("discover").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        mustEl.appendChild(card);
      });
    }

    function createFilterCheckbox(container, label, value, groupName) {
      const id = `${groupName}-${value.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`;
      const wrapper = document.createElement("label");
      wrapper.setAttribute("for", id);
      wrapper.innerHTML = `
        <input id="${id}" type="checkbox" value="${value}" aria-label="${label}" />
        <span>${label}</span>
      `;
      container.appendChild(wrapper);
    }

    function initFilters() {
      // Populate district dropdown
      districts.forEach((district) => {
        const option = document.createElement("option");
        option.value = district;
        option.textContent = district;
        districtFiltersEl.appendChild(option);
      });

      // Populate service dropdown
      services.forEach((service) => {
        const option = document.createElement("option");
        option.value = service;
        option.textContent = service;
        serviceFiltersEl.appendChild(option);
      });

      // Populate country dropdown
      countryOptions.forEach(({ continent, country }) => {
        const option = document.createElement("option");
        option.value = country;
        option.textContent = `${continent}: ${country}`;
        countryFiltersEl.appendChild(option);
      });
    }

    function getFilteredRestaurants() {
      return restaurants.filter((restaurant) => {
        const districtPass = state.selectedDistricts.size === 0 || state.selectedDistricts.has(restaurant.district);
        const servicePass = state.selectedServices.size === 0 || [...state.selectedServices].every((service) => restaurant.services.includes(service));
        const countryPass = !state.selectedCountry || restaurant.suggestedCountries.includes(state.selectedCountry);
        return districtPass && servicePass && countryPass;
      });
    }

    function serviceBadge(service) {
      const key = service.toLowerCase();
      const emoji = key === "booking" ? "📅" : key === "delivery" ? "🛵" : "🧺";
      return `<span class="badge ${key} small">${emoji} ${service}</span>`;
    }

    function renderRestaurants() {
      const filtered = getFilteredRestaurants();
      const limited = filtered.slice(0, 10); // Limit to maximum 10 restaurants
      
      if (!state.hasInteractedWithFilters) {
        resultsCountEl.textContent = "Use the filters above to discover restaurants";
        gridEl.innerHTML = "";
        emptyEl.hidden = true;
        return;
      }
      
      resultsCountEl.textContent = `${limited.length} restaurant${limited.length === 1 ? "" : "s"} match your filters${filtered.length > 10 ? ` (showing first 10 of ${filtered.length})` : ""}.`;
      gridEl.innerHTML = "";

      if (limited.length === 0) {
        emptyEl.hidden = false;
        return;
      }

      emptyEl.hidden = true;
      limited.forEach((restaurant) => {
        const card = document.createElement("article");
        card.className = "card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", `Open details for ${restaurant.name}`);
        card.dataset.id = restaurant.id;
        card.innerHTML = `
          <div class="card-media">
            <img src="${restaurant.image}" alt="${restaurant.name} dining ambiance and cuisine" loading="lazy" />
          </div>
          <div class="card-body">
            <h3>${restaurant.name}</h3>
            <div class="meta">${restaurant.district} • ${restaurant.cuisine}</div>
            <p class="desc">${restaurant.desc}</p>
            <div class="badges">${restaurant.services.map(serviceBadge).join("")}</div>
          </div>
        `;
        card.addEventListener("click", () => openModal(restaurant.id, card));
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(restaurant.id, card);
          }
        });
        gridEl.appendChild(card);
      });
    }

    function openModal(restaurantId, triggerEl) {
      state.activeRestaurantId = restaurantId;
      state.lastFocusedCard = triggerEl || document.activeElement;
      const restaurant = restaurants.find((r) => r.id === restaurantId);
      if (!restaurant) return;

      document.getElementById("modalTitle").textContent = restaurant.name;
      document.getElementById("modalSubtitle").textContent = `${restaurant.district} • ${restaurant.cuisine}`;
      document.getElementById("modalDescription").textContent = restaurant.desc;

      const menuGrid = document.getElementById("menuGrid");
      menuGrid.innerHTML = "";
      restaurant.dishIds.forEach((dishId) => {
        const dish = getDishById(dishId);
        if (!dish) return;
        const el = document.createElement("article");
        el.className = "dish";
        el.innerHTML = `
          <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
          <div class="dish-body">
            <strong>${dish.name}</strong>
            <span><em>Ingredients:</em> ${dish.ingredients}</span>
            <span><em>Allergy info:</em> ${dish.allergies}</span>
          </div>
        `;
        menuGrid.appendChild(el);
      });

      const mostOrdered = document.getElementById("mostOrderedList");
      mostOrdered.innerHTML = "";
      restaurant.mostOrdered.forEach((dishId) => {
        const dish = getDishById(dishId);
        const li = document.createElement("li");
        li.textContent = dish ? dish.name : "Chef's mystery plate";
        mostOrdered.appendChild(li);
      });

      const suggestions = document.getElementById("countrySuggestedList");
      suggestions.innerHTML = "";
      const country = state.selectedCountry || "Nigeria";
      const suggestedIds = countrySuggestions[country] || [];
      const suggestedByRestaurant = suggestedIds.filter((id) => restaurant.dishIds.includes(id));
      const fallbackIds = suggestedByRestaurant.length ? suggestedByRestaurant : restaurant.dishIds.slice(0, 2);
      fallbackIds.forEach((dishId) => {
        const li = document.createElement("li");
        const dish = getDishById(dishId);
        li.textContent = `${dish ? dish.name : "Seasonal surprise"} (${country} inspiration)`;
        suggestions.appendChild(li);
      });

      bookingForm.reset();
      document.getElementById("guests").value = 2;
      clearErrors();
      bookingSuccess.textContent = "";
      authPrompt.style.display = state.signedIn ? "none" : "block";

      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
      closeModalBtn.focus();
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
      state.activeRestaurantId = null;
      document.body.style.overflow = "";
      if (state.lastFocusedCard && typeof state.lastFocusedCard.focus === "function") {
        state.lastFocusedCard.focus();
      }
    }

    function clearErrors() {
      ["checkIn", "checkOut", "mealType", "guests"].forEach((name) => {
        document.getElementById(`${name}Error`).textContent = "";
      });
    }

    function validateBooking() {
      clearErrors();
      const checkIn = document.getElementById("checkIn").value;
      const checkOut = document.getElementById("checkOut").value;
      const mealType = document.getElementById("mealType").value;
      const guests = Number(document.getElementById("guests").value);
      let valid = true;

      if (!checkIn) {
        document.getElementById("checkInError").textContent = "Please choose a check-in date and time.";
        valid = false;
      }
      if (!checkOut) {
        document.getElementById("checkOutError").textContent = "Please choose a check-out date and time.";
        valid = false;
      }
      if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
        document.getElementById("checkOutError").textContent = "Check-out must be after check-in.";
        valid = false;
      }
      if (!mealType) {
        document.getElementById("mealTypeError").textContent = "Select a meal setting.";
        valid = false;
      }
      if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        document.getElementById("guestsError").textContent = "Guests must be between 1 and 20.";
        valid = false;
      }

      return valid;
    }

    function syncStateFromUI() {
      const hadPreviousSelections = state.selectedDistricts.size > 0 || state.selectedServices.size > 0 || state.selectedCountry;
      
      state.selectedDistricts.clear();
      state.selectedServices.clear();
      
      // Get selected district (single select)
      if (districtFiltersEl.value) {
        state.selectedDistricts.add(districtFiltersEl.value);
      }
      
      // Get selected service (single select)
      if (serviceFiltersEl.value) {
        state.selectedServices.add(serviceFiltersEl.value);
      }
      
      // Get selected country (single select)
      state.selectedCountry = countryFiltersEl.value || "";
      
      // Mark as interacted if user has any selections
      if (state.selectedDistricts.size > 0 || state.selectedServices.size > 0 || state.selectedCountry) {
        state.hasInteractedWithFilters = true;
      }
    }

    function attachFilterListeners() {
      // Add change listeners to dropdowns
      districtFiltersEl.addEventListener("change", () => {
        syncStateFromUI();
        renderRestaurants();
      });
      
      serviceFiltersEl.addEventListener("change", () => {
        syncStateFromUI();
        renderRestaurants();
      });
      
      countryFiltersEl.addEventListener("change", () => {
        syncStateFromUI();
        renderRestaurants();
      });

      clearBtn.addEventListener("click", () => {
        districtFiltersEl.selectedIndex = 0;
        serviceFiltersEl.selectedIndex = 0;
        countryFiltersEl.selectedIndex = 0;
        state.selectedDistricts.clear();
        state.selectedServices.clear();
        state.selectedCountry = "";
        state.hasInteractedWithFilters = false; // Reset interaction state
        renderRestaurants();
      });
    }

    function setSignedIn(next) {
      state.signedIn = next;
      authStatus.textContent = `Traveler status: ${state.signedIn ? "Signed In" : "Guest"}`;
      toggleAuthBtn.textContent = state.signedIn ? "Sign Out" : "Sign In";
      if (modal.classList.contains("show")) {
        authPrompt.style.display = state.signedIn ? "none" : "block";
      }
    }

    function initModalInteractions() {
      closeModalBtn.addEventListener("click", closeModal);
      cancelBookingBtn.addEventListener("click", closeModal);

      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("show")) closeModal();
      });

      bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();
        bookingSuccess.textContent = "";
        if (!validateBooking()) return;

        if (!state.signedIn) {
          authPrompt.style.display = "block";
          bookingSuccess.textContent = "";
          return;
        }

        authPrompt.style.display = "none";
        const restaurant = restaurants.find((r) => r.id === state.activeRestaurantId);
        const name = restaurant ? restaurant.name : "this restaurant";
        bookingSuccess.textContent = `Your request has been received by ${name}. A confirmation star will arrive shortly.`;
      });
    }

    function initAuthToggle() {
      toggleAuthBtn.addEventListener("click", () => setSignedIn(!state.signedIn));
      setSignedIn(false);
    }

    function initViewControls() {
      const heroBg = document.getElementById("heroBg");
      const heroContrast = document.getElementById("heroContrast");
      const heroContrastVal = document.getElementById("heroContrastVal");
      const pageZoom = document.getElementById("pageZoom");
      const pageZoomVal = document.getElementById("pageZoomVal");
      const modeDarkBtn = document.getElementById("modeDarkBtn");
      const modeLightBtn = document.getElementById("modeLightBtn");
      const root = document.documentElement;

      function setContrastUi(v) {
        heroContrastVal.textContent = `${v}%`;
        heroContrast.setAttribute("aria-valuenow", String(v));
        heroBg.style.filter = `contrast(${v}%) saturate(108%)`;
      }

      function setZoomUi(v) {
        pageZoomVal.textContent = `${v}%`;
        pageZoom.setAttribute("aria-valuenow", String(v));
        root.style.fontSize = `${v}%`;
      }

      function setTheme(theme) {
        root.setAttribute("data-theme", theme);
        const darkOn = theme === "dark";
        modeDarkBtn.setAttribute("aria-pressed", darkOn ? "true" : "false");
        modeLightBtn.setAttribute("aria-pressed", darkOn ? "false" : "true");
      }

      heroContrast.addEventListener("input", () => setContrastUi(Number(heroContrast.value)));
      pageZoom.addEventListener("input", () => setZoomUi(Number(pageZoom.value)));
      modeDarkBtn.addEventListener("click", () => setTheme("dark"));
      modeLightBtn.addEventListener("click", () => setTheme("light"));

      setContrastUi(Number(heroContrast.value));
      setZoomUi(Number(pageZoom.value));
    }

    function renderReviewCarousel() {
      const carouselTrack = document.getElementById("carouselTrack");
      carouselTrack.innerHTML = "";
      
      reviews.forEach((review) => {
        const reviewCard = document.createElement("div");
        reviewCard.className = "review-card";
        reviewCard.innerHTML = `
          <div class="review-header">
            <img src="${review.avatar}" alt="${review.name}" class="review-avatar" loading="lazy" />
            <div class="review-info">
              <h4>${review.name}</h4>
              <div class="rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
              <div class="date">${review.date}</div>
            </div>
          </div>
          <div class="review-content">"${review.content}"</div>
          <div class="review-restaurant">📍 ${review.restaurant}</div>
        `;
        carouselTrack.appendChild(reviewCard);
      });
    }

    function initCarouselControls() {
      const carouselTrack = document.getElementById("carouselTrack");
      const pauseBtn = document.getElementById("pauseBtn");
      const playBtn = document.getElementById("playBtn");
      
      pauseBtn.addEventListener("click", () => {
        carouselTrack.classList.add("paused");
        pauseBtn.style.display = "none";
        playBtn.style.display = "block";
      });
      
      playBtn.addEventListener("click", () => {
        carouselTrack.classList.remove("paused");
        playBtn.style.display = "none";
        pauseBtn.style.display = "block";
      });
    }

    function init() {
      initViewControls();
      initFilters();
      renderTasteHighlights();
      attachFilterListeners();
      initModalInteractions();
      initAuthToggle();
      renderRestaurants();
      renderReviewCarousel();
      initCarouselControls();
    }

    init();