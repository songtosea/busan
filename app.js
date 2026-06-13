// ==========================================================================
// Busan Tour Map - Core Application Logic
// ==========================================================================

// --- 1. Travel Data Definition ---
const travelData = {
  day1: [
    {
      id: "d1-1",
      name: "자갈치시장",
      category: "수산시장",
      lat: 35.0967,
      lng: 129.0306,
      desc: "부산을 대표하는 세계적인 수산시장으로, 싱싱한 활어회와 바다 내음 가득한 생선구이를 즐길 수 있는 부산 대표 해산물 명소입니다.",
      menu: "생선구이 백반, 활어 모듬회, 대게구이",
      img: "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=600",
      rating: "4.6",
      address: "부산 중구 자갈치해안로 52"
    },
    {
      id: "d1-2",
      name: "영도 해녀촌",
      category: "해산물/야외",
      lat: 35.0789,
      lng: 129.0792,
      desc: "바다 바로 옆 평상에서 파도 소리를 들으며 해녀들이 직접 채취한 싱싱한 성게알, 해삼, 멍게를 성게알 김밥과 함께 맛보는 로컬 플레이스입니다.",
      menu: "성게알 김밥, 뿔소라회, 돌문어 라면",
      img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600",
      rating: "4.5",
      address: "부산 영도구 중리남로 2-35"
    },
    {
      id: "d1-3",
      name: "민락회타운 / 수변공원",
      category: "활어회 센터",
      lat: 35.1558,
      lng: 129.1246,
      desc: "광안대교의 환상적인 LED 라이트 쇼와 야경을 정면에 품고 맛있는 모듬회를 가성비 넘치게 픽업하여 즐기기 좋은 핫플레이스입니다.",
      menu: "광어/우럭 모듬회, 산낙지 탕탕이",
      img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600",
      rating: "4.7",
      address: "부산 수영구 민락수변로 1"
    },
    {
      id: "d1-4",
      name: "청사포 조개구이",
      category: "숯불 조개구이",
      lat: 35.1595,
      lng: 129.1915,
      desc: "해운대 끝자락의 고즈넉한 등대가 보이는 청사포 포구에서 연탄불에 구워 먹는 쫄깃하고 부드러운 가리비 조개구이가 일품인 대표 명소입니다.",
      menu: "모듬 조개구이, 해물 라면, 장어구이",
      img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600",
      rating: "4.8",
      address: "부산 해운대구 청사포로 139"
    }
  ],
  day2: [
    {
      id: "d2-1",
      name: "흰여울문화마을 에테르",
      category: "오션뷰 카페",
      lat: 35.0781,
      lng: 129.0440,
      desc: "흰여울문화마을 절벽 기슭에 자리 잡아 통유리창 너머로 푸른 영도 바다와 저 멀리 남항대교를 탁 트인 전망으로 조망할 수 있는 뷰 카페입니다.",
      menu: "시그니처 오션 라떼, 크로플, 아인슈페너",
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600",
      rating: "4.6",
      address: "부산 영도구 절영로 234"
    },
    {
      id: "d2-2",
      name: "영도 신기숲",
      category: "대나무 숲속 카페",
      lat: 35.0868,
      lng: 129.0628,
      desc: "도심의 소음을 완전히 잊게 해주는 깊은 대나무 숲길 속에 은밀하게 위치한 노키즈/노와이파이 힐링 아지트형 감성 카페입니다.",
      menu: "말차 쑥라떼, 드립커피, 무화과 스콘",
      img: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=600",
      rating: "4.7",
      address: "부산 영도구 와치로 65"
    },
    {
      id: "d2-3",
      name: "전포 카페거리",
      category: "로스터리/디저트",
      lat: 35.1555,
      lng: 129.0638,
      desc: "과거 공구 상가들이 가득했던 골목이 아기자기한 감성 인테리어와 수제 디저트 전문점, 로스터리 브루잉 카페들로 환골탈태한 이색 카페 거리입니다.",
      menu: "투모로우 크림커피, 에스프레소 마끼아또",
      img: "https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=600",
      rating: "4.5",
      address: "부산 부산진구 전포대로223번길 17"
    },
    {
      id: "d2-4",
      name: "기장 웨이브온 커피",
      category: "건축상 오션뷰",
      lat: 35.3218,
      lng: 129.2741,
      desc: "기장의 드넓은 동해바다와 거친 기암괴석을 품은 독창적 건축물로 세계건축가협회 상을 수상한 최고 수준의 랜드마크형 오션뷰 카페입니다.",
      menu: "풀 문 커피, 프랑스식 쁘띠 가토, 마카롱",
      img: "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=600",
      rating: "4.8",
      address: "부산 기장군 장안읍 해맞이로 286"
    }
  ]
};

// --- 2. Application State ---
let currentDay = "1"; // "1" for Seafood, "2" for Cafe
let activeMarkers = [];
let activePolyline = null;
let activeSpotId = null;
let isAddMode = false;
let mapClickEventActive = false;

// --- 3. DOM Elements ---
const mapContainer = document.getElementById("map");
const tabDay1 = document.getElementById("tab-day1");
const tabDay2 = document.getElementById("tab-day2");
const listTitle = document.getElementById("list-title");
const spotCount = document.getElementById("spot-count");
const spotList = document.getElementById("spot-list");
const themeToggle = document.getElementById("theme-toggle");
const sidebarFooter = document.querySelector(".sidebar-footer");
const addModeToggle = document.getElementById("add-mode-toggle");
const addInstruction = document.getElementById("add-instruction");
const cancelAddBtn = document.getElementById("cancel-add-btn");
const detailCard = document.getElementById("detail-card");
const closeDetailBtn = document.getElementById("close-detail-btn");

// Modal Elements
const addSpotModal = document.getElementById("add-spot-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const btnCancelModal = document.getElementById("btn-cancel-modal");
const addSpotForm = document.getElementById("add-spot-form");
const newLatInput = document.getElementById("new-lat");
const newLngInput = document.getElementById("new-lng");

// Detail Card Field Elements
const cardHeroImg = document.getElementById("card-hero-img");
const cardDayBadge = document.getElementById("card-day-badge");
const cardCategory = document.getElementById("card-category");
const cardRating = document.getElementById("card-rating");
const cardTitle = document.getElementById("card-title");
const cardDesc = document.getElementById("card-desc");
const cardMenu = document.getElementById("card-menu");
const cardAddress = document.getElementById("card-address");

// --- 4. Initialize Map ---
// Centered around Gwangan Bridge (nice midpoint of all sites)
const map = L.map("map", {
  zoomControl: false // Position zoom control on the bottom right instead of default
}).setView([35.16, 129.13], 11);

// Add custom zoom control position
L.control.zoom({
  position: 'bottomright'
}).addTo(map);

// Tile Layer URLs
const tiles = {
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  light: {
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }
};

let currentTileLayer = null;

function setMapTheme(theme) {
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer);
  }
  
  const tileConfig = tiles[theme];
  currentTileLayer = L.tileLayer(tileConfig.url, {
    attribution: tileConfig.attribution,
    maxZoom: 20
  }).addTo(map);
}

// Default Theme Setup
const savedTheme = localStorage.getItem("theme") || "dark";
document.body.className = `${savedTheme}-theme`;
setMapTheme(savedTheme);

// --- 5. Custom Map Marker Creator ---
function createCustomMarker(number, label, dayType) {
  const accentColorVar = dayType === "1" ? "var(--color-day1)" : "var(--color-day2)";
  const accentColorRGB = dayType === "1" ? "var(--color-day1-rgb)" : "var(--color-day2-rgb)";
  
  const htmlContent = `
    <div class="custom-marker" style="--accent-primary: ${accentColorVar}; --accent-primary-rgb: ${accentColorRGB};">
      <div class="marker-pin"></div>
      <span class="marker-inner">${number}</span>
    </div>
  `;
  
  return L.divIcon({
    html: htmlContent,
    className: "custom-leaflet-marker",
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -32]
  });
}

// --- 6. Render Data on UI and Map ---
function updateDashboard() {
  const dataset = currentDay === "1" ? travelData.day1 : travelData.day2;
  const colorHex = currentDay === "1" ? "var(--color-day1)" : "var(--color-day2)";
  const colorName = currentDay === "1" ? "해산물 투어" : "카페 투어";
  
  // Set theme properties dynamically
  document.documentElement.style.setProperty("--accent-primary", currentDay === "1" ? "var(--color-day1)" : "var(--color-day2)");
  document.documentElement.style.setProperty("--accent-primary-rgb", currentDay === "1" ? "var(--color-day1-rgb)" : "var(--color-day2-rgb)");

  // 1. Update text info
  listTitle.innerText = `Day ${currentDay} ${colorName}`;
  spotCount.innerText = `${dataset.length}개 장소`;
  
  // 2. Clear Map layers
  activeMarkers.forEach(marker => map.removeLayer(marker));
  activeMarkers = [];
  
  if (activePolyline) {
    map.removeLayer(activePolyline);
  }

  // 3. Clear List panel
  spotList.innerHTML = "";

  const pathCoordinates = [];

  // 4. Loop to Add Markers, List Cards, and Path lines
  dataset.forEach((spot, index) => {
    const num = index + 1;
    pathCoordinates.push([spot.lat, spot.lng]);

    // Create Map Marker
    const customIcon = createCustomMarker(num, spot.name, currentDay);
    const marker = L.marker([spot.lat, spot.lng], { icon: customIcon })
      .bindPopup(`
        <div class="popup-inner">
          <h4>${spot.name}</h4>
          <p>${spot.category}</p>
          <span class="popup-inner-menu" style="color: ${colorHex};">
            <i class="fa-solid fa-utensils"></i> ${spot.menu.split(',')[0]}
          </span>
        </div>
      `)
      .addTo(map);
    
    // Store reference to spot ID for marker click binding
    marker.spotId = spot.id;
    activeMarkers.push(marker);

    // Marker Click Action
    marker.on('click', () => {
      selectSpot(spot.id, true); // True to focus map on click
    });

    // Create Sidebar Card
    const cardEl = document.createElement("div");
    cardEl.className = `spot-card ${activeSpotId === spot.id ? 'active' : ''}`;
    cardEl.setAttribute("data-id", spot.id);
    cardEl.innerHTML = `
      <img src="${spot.img}" alt="${spot.name}" class="spot-card-img" onerror="this.src='https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=200'">
      <div class="spot-card-info">
        <div class="spot-card-meta">
          <span class="spot-card-num" style="color: ${colorHex}; background: rgba(${currentDay === "1" ? "var(--color-day1-rgb)" : "var(--color-day2-rgb)"}, 0.1);">${num}</span>
          <span class="spot-card-category">${spot.category}</span>
        </div>
        <h4 class="spot-card-title">${spot.name}</h4>
        <div class="spot-card-menu">
          <i class="fa-solid fa-utensils" style="color: ${colorHex};"></i>
          <span>${spot.menu}</span>
        </div>
      </div>
    `;

    // Sidebar Card Click Action
    cardEl.addEventListener("click", () => {
      selectSpot(spot.id, true);
    });

    spotList.appendChild(cardEl);
  });

  // 5. Draw Path Line connecting coordinates
  if (pathCoordinates.length > 1) {
    activePolyline = L.polyline(pathCoordinates, {
      color: currentDay === "1" ? "#ff6b6b" : "#0dd59a",
      weight: 4,
      opacity: 0.8,
      dashArray: "10, 10",
      lineJoin: "round"
    }).addTo(map);
    
    // Auto center map to encompass the route
    map.fitBounds(activePolyline.getBounds(), {
      padding: [80, 80],
      maxZoom: 14,
      animate: true,
      duration: 1
    });
  } else if (pathCoordinates.length === 1) {
    map.setView(pathCoordinates[0], 13);
  }
}

// --- 7. Select & Details Display Interaction ---
function selectSpot(spotId, zoomTo = false) {
  activeSpotId = spotId;
  const dataset = currentDay === "1" ? travelData.day1 : travelData.day2;
  const spot = dataset.find(item => item.id === spotId);
  
  if (!spot) return;

  // Highlight Sidebar Card
  document.querySelectorAll(".spot-card").forEach(card => {
    if (card.getAttribute("data-id") === spotId) {
      card.classList.add("active");
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      card.classList.remove("active");
    }
  });

  // Show details panel
  cardHeroImg.style.backgroundImage = `url('${spot.img}')`;
  cardDayBadge.innerText = `Day ${currentDay}`;
  cardCategory.innerText = spot.category;
  cardRating.innerHTML = `<i class="fa-solid fa-star"></i> ${spot.rating}`;
  cardTitle.innerText = spot.name;
  cardDesc.innerText = spot.desc;
  cardMenu.innerText = spot.menu;
  cardAddress.innerText = spot.address;
  detailCard.classList.remove("hidden");

  // Highlight map marker & FlyTo
  const activeMarker = activeMarkers.find(m => m.spotId === spotId);
  if (activeMarker) {
    activeMarker.openPopup();
    if (zoomTo) {
      map.flyTo(activeMarker.getLatLng(), 14, {
        animate: true,
        duration: 0.8
      });
    }
  }
}

// --- 8. Theme Switch Action ---
themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark-theme");
  const newTheme = isDark ? "light" : "dark";
  
  document.body.className = `${newTheme}-theme`;
  localStorage.setItem("theme", newTheme);
  
  setMapTheme(newTheme);
});

// --- 9. Day Tabs Switch Actions ---
tabDay1.addEventListener("click", () => {
  if (currentDay === "1") return;
  currentDay = "1";
  activeSpotId = null;
  detailCard.classList.add("hidden");
  
  tabDay1.classList.add("active");
  tabDay2.classList.remove("active");
  
  updateDashboard();
});

tabDay2.addEventListener("click", () => {
  if (currentDay === "2") return;
  currentDay = "2";
  activeSpotId = null;
  detailCard.classList.add("hidden");
  
  tabDay2.classList.add("active");
  tabDay1.classList.remove("active");
  
  updateDashboard();
});

// --- 10. Close detail card ---
closeDetailBtn.addEventListener("click", () => {
  detailCard.classList.add("hidden");
  activeSpotId = null;
  document.querySelectorAll(".spot-card").forEach(c => c.classList.remove("active"));
  
  // Close active popup on map
  map.closePopup();
});

// --- 11. Add Custom Spot Mechanics ---
addModeToggle.addEventListener("click", () => {
  isAddMode = !isAddMode;
  
  if (isAddMode) {
    sidebarFooter.classList.add("active-adding");
    addInstruction.classList.remove("hidden");
    mapContainer.style.cursor = "crosshair";
    
    // Bind map click handler
    if (!mapClickEventActive) {
      map.on("click", onMapClick);
      mapClickEventActive = true;
    }
  } else {
    disableAddMode();
  }
});

function disableAddMode() {
  isAddMode = false;
  sidebarFooter.classList.remove("active-adding");
  addInstruction.classList.add("hidden");
  mapContainer.style.cursor = "";
  
  if (mapClickEventActive) {
    map.off("click", onMapClick);
    mapClickEventActive = false;
  }
}

cancelAddBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  disableAddMode();
});

function onMapClick(e) {
  const lat = e.latlng.lat;
  const lng = e.latlng.lng;
  
  // Open add spot dialog modal
  newLatInput.value = lat;
  newLngInput.value = lng;
  
  // Set day selection radio check
  document.querySelector(`input[name="new-day"][value="${currentDay}"]`).checked = true;
  
  addSpotModal.classList.remove("hidden");
  disableAddMode();
}

// Form Submission inside Modal
addSpotForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const targetDay = document.querySelector('input[name="new-day"]:checked').value;
  const name = document.getElementById("new-name").value;
  const category = document.getElementById("new-category").value;
  const menu = document.getElementById("new-menu").value;
  const desc = document.getElementById("new-desc").value;
  const lat = parseFloat(newLatInput.value);
  const lng = parseFloat(newLngInput.value);
  
  // Random rating generator for custom pins to look polished
  const rating = (4.0 + Math.random() * 1.0).toFixed(1);
  
  // Visual placeholders from Unsplash matching keyword
  let img = "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=600"; // seafood placeholder
  if (targetDay === "2") {
    img = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600"; // cafe placeholder
  }

  // Find address mock based on geo details
  const address = `부산광역시 지도 상 클릭 위치 (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  
  const newSpot = {
    id: `custom-${Date.now()}`,
    name,
    category,
    lat,
    lng,
    desc,
    menu,
    img,
    rating,
    address
  };
  
  // Add to target array
  if (targetDay === "1") {
    travelData.day1.push(newSpot);
  } else {
    travelData.day2.push(newSpot);
  }
  
  // Reset Form
  addSpotForm.reset();
  addSpotModal.classList.add("hidden");
  
  // Switch to target day and update dashboard
  currentDay = targetDay;
  if (currentDay === "1") {
    tabDay1.classList.add("active");
    tabDay2.classList.remove("active");
  } else {
    tabDay2.classList.add("active");
    tabDay1.classList.remove("active");
  }
  
  updateDashboard();
  
  // Focus and display newly added spot details
  setTimeout(() => {
    selectSpot(newSpot.id, true);
  }, 300);
});

// Close Modal Controls
closeModalBtn.addEventListener("click", () => {
  addSpotModal.classList.add("hidden");
});

btnCancelModal.addEventListener("click", () => {
  addSpotModal.classList.add("hidden");
});

// Click outside modal content to close
addSpotModal.addEventListener("click", (e) => {
  if (e.target === addSpotModal) {
    addSpotModal.classList.add("hidden");
  }
});

// --- 12. Run Application Setup ---
updateDashboard();
// Preselect first spot on load (with no map flyTo to keep load clean)
if (travelData.day1.length > 0) {
  selectSpot(travelData.day1[0].id, false);
}
