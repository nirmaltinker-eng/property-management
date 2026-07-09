const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const e = window.React ? React.createElement : null;

const properties = [
  {
    id: "P-101",
    name: "Skyline Residency",
    unit: "Tower A, 1204",
    tenant: "Aarav Sharma",
    owner: "Meera Properties",
    address: "Bandra West, Mumbai",
    occupancy: "Occupied",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "P-204",
    name: "Green Court Homes",
    unit: "Block C, 304",
    tenant: "Nisha Kapoor",
    owner: "Urban Nest LLP",
    address: "Green Park, New Delhi",
    occupancy: "Occupied",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "P-319",
    name: "Lakeview Estate",
    unit: "Villa 19",
    tenant: "Rohan Iyer",
    owner: "South Gate Realty",
    address: "Gachibowli, Hyderabad",
    occupancy: "Occupied",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1000&q=80",
  },
];

const amenities = [
  {
    id: "A-GYM",
    name: "Fitness Studio",
    propertyId: "P-101",
    icon: "fa-solid fa-dumbbell",
    capacity: 12,
    rules: "60 minute slots, shoes required",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "A-HALL",
    name: "Community Hall",
    propertyId: "P-204",
    icon: "fa-solid fa-people-roof",
    capacity: 40,
    rules: "Minimum 2 hour slot, check-out inspection required",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "A-POOL",
    name: "Pool Deck",
    propertyId: "P-319",
    icon: "fa-solid fa-water-ladder",
    capacity: 20,
    rules: "90 minute slots, guest limit applies",
    image: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1000&q=80",
  },
];

const seedRequests = [
  {
    id: "MR-1001",
    propertyId: "P-101",
    category: "Plumbing",
    description: "Kitchen sink leakage below cabinet.",
    status: "In Progress",
    createdDate: "2026-07-07",
    resolutionDate: "",
    assignee: "Ramesh Maintenance",
  },
  {
    id: "MR-1002",
    propertyId: "P-204",
    category: "Electrical",
    description: "Living room power socket sparks intermittently.",
    status: "Pending",
    createdDate: "2026-07-09",
    resolutionDate: "",
    assignee: "Unassigned",
  },
  {
    id: "MR-1003",
    propertyId: "P-319",
    category: "Appliance",
    description: "AC cooling is low in master bedroom.",
    status: "Completed",
    createdDate: "2026-07-05",
    resolutionDate: "2026-07-06",
    assignee: "CoolAir Services",
  },
];

const seedBookings = [
  {
    id: "BK-501",
    amenityId: "A-GYM",
    user: "Aarav Sharma",
    date: "2026-07-12",
    checkIn: "07:00",
    checkOut: "08:00",
    status: "Confirmed",
  },
  {
    id: "BK-502",
    amenityId: "A-HALL",
    user: "Nisha Kapoor",
    date: "2026-07-13",
    checkIn: "18:00",
    checkOut: "20:00",
    status: "Confirmed",
  },
];

const state = {
  role: "tenant",
  statusFilter: "all",
  requests: JSON.parse(localStorage.getItem("propsyncRequests") || "null") || seedRequests,
  bookings: JSON.parse(localStorage.getItem("propsyncBookings") || "null") || seedBookings,
};

function canReact() {
  return Boolean(window.React && window.ReactDOM && window.ReactDOM.createRoot);
}

const roots = {};
function root(id) {
  if (!roots[id]) roots[id] = ReactDOM.createRoot(document.getElementById(id));
  return roots[id];
}

function propertyName(id) {
  return properties.find((item) => item.id === id)?.name || id;
}

function amenityName(id) {
  return amenities.find((item) => item.id === id)?.name || id;
}

function saveState() {
  localStorage.setItem("propsyncRequests", JSON.stringify(state.requests));
  localStorage.setItem("propsyncBookings", JSON.stringify(state.bookings));
}

function toast(message) {
  const el = $(".toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function isOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

function hasBookingConflict(amenityId, date, checkIn, checkOut) {
  return state.bookings.some((booking) => (
    booking.amenityId === amenityId &&
    booking.date === date &&
    booking.status === "Confirmed" &&
    isOverlap(checkIn, checkOut, booking.checkIn, booking.checkOut)
  ));
}

function getKpis() {
  const total = state.requests.length;
  const completed = state.requests.filter((item) => item.status === "Completed").length;
  const inProgress = state.requests.filter((item) => item.status === "In Progress").length;
  const pending = state.requests.filter((item) => item.status === "Pending").length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;
  const conflictCount = 0;
  return [
    { label: "Open requests", value: pending + inProgress, icon: "fa-solid fa-screwdriver-wrench" },
    { label: "Completion rate", value: `${completionRate}%`, icon: "fa-solid fa-circle-check" },
    { label: "Amenity conflicts", value: conflictCount, icon: "fa-solid fa-calendar-xmark" },
    { label: "Avg response", value: "< 2s", icon: "fa-solid fa-gauge-high" },
  ];
}

function HeroDashboard({ kpis }) {
  return e(React.Fragment, null, [
    e("div", { className: "hero-card", key: "h1" }, [
      e("h3", { key: "title" }, "Maintenance resolution KPI"),
      e("p", { key: "desc" }, "Target: resolve requests within 48 hours"),
      e("div", { className: "progress", key: "progress" }, e("span", { style: { width: `${Math.min(96, Number.parseInt(kpis[1].value) || 0)}%` } })),
    ]),
    e("div", { className: "hero-card", key: "h2" }, [
      e("h3", { key: "title" }, "Amenity booking conflicts"),
      e("p", { key: "desc" }, "Time-window validation blocks overlapping reservations"),
      e("div", { className: "progress", key: "progress" }, e("span", { style: { width: "100%" } })),
    ]),
    e("div", { className: "hero-card", key: "h3" }, [
      e("h3", { key: "title" }, "Current role"),
      e("p", { key: "desc" }, state.role === "tenant" ? "Tenant can create requests and bookings." : "Owner can monitor and update request status."),
    ]),
  ]);
}

function KpiGrid({ kpis }) {
  return e(React.Fragment, null, kpis.map((kpi) => e("article", { className: "kpi-card", key: kpi.label }, [
    e("i", { className: kpi.icon, key: "icon" }),
    e("strong", { key: "value" }, kpi.value),
    e("span", { key: "label" }, kpi.label),
  ])));
}

function StatusBoard({ requests }) {
  return e(React.Fragment, null, requests.slice(0, 4).map((request) => e("article", { className: "request-mini", key: request.id }, [
    e("div", { className: `status-pill ${request.status.replace(" ", "-")}`, key: "status" }, request.status),
    e("h4", { key: "title" }, `${request.id} · ${request.category}`),
    e("p", { key: "desc" }, `${propertyName(request.propertyId)} - ${request.description}`),
  ])));
}

function AmenityUsage({ bookings }) {
  if (!bookings.length) return e("div", { className: "request-mini" }, "No amenity bookings yet.");
  return e(React.Fragment, null, bookings.slice(0, 4).map((booking) => e("article", { className: "booking-item", key: booking.id }, [
    e("h4", { key: "title" }, amenityName(booking.amenityId)),
    e("p", { key: "meta" }, `${booking.date} · ${booking.checkIn} - ${booking.checkOut}`),
    e("span", { className: "availability-pill available", key: "status" }, booking.status),
  ])));
}

function AmenityCards({ bookings }) {
  return e(React.Fragment, null, amenities.map((amenity) => {
    const count = bookings.filter((booking) => booking.amenityId === amenity.id).length;
    return e("article", { className: "amenity-card", key: amenity.id }, [
      e("div", { className: "amenity-media", style: { "--image": `url('${amenity.image}')` }, key: "media" }, e("i", { className: amenity.icon })),
      e("div", { className: "amenity-body", key: "body" }, [
        e("span", { className: count ? "availability-pill booked" : "availability-pill available", key: "availability" }, count ? `${count} booking(s)` : "Available"),
        e("h3", { key: "name" }, amenity.name),
        e("p", { key: "rules" }, amenity.rules),
        e("p", { key: "capacity" }, `Capacity: ${amenity.capacity}`),
        e("button", { className: "small-btn", type: "button", "data-open-modal": "bookingModal", key: "button" }, "Book this amenity"),
      ]),
    ]);
  }));
}

function PropertyGrid() {
  return e(React.Fragment, null, properties.map((property) => e("article", { className: "property-card", key: property.id }, [
    e("div", { className: "property-media", style: { "--image": `url('${property.image}')` }, key: "media" }, e("i", { className: "fa-solid fa-building" })),
    e("div", { className: "property-body", key: "body" }, [
      e("span", { className: "availability-pill available", key: "status" }, property.occupancy),
      e("h3", { key: "name" }, property.name),
      e("p", { key: "unit" }, `${property.unit} · ${property.address}`),
      e("p", { key: "people" }, `Tenant: ${property.tenant} | Owner: ${property.owner}`),
    ]),
  ])));
}

function BookingList({ bookings }) {
  if (!bookings.length) return e("article", { className: "booking-item" }, "No bookings yet.");
  return e(React.Fragment, null, bookings.map((booking) => e("article", { className: "booking-item", key: booking.id }, [
    e("h4", { key: "title" }, `${booking.id} · ${amenityName(booking.amenityId)}`),
    e("p", { key: "meta" }, `${booking.user} · ${booking.date} · ${booking.checkIn} - ${booking.checkOut}`),
    e("span", { className: "availability-pill available", key: "status" }, booking.status),
  ])));
}

function renderRequestTable() {
  const requests = state.statusFilter === "all" ? state.requests : state.requests.filter((request) => request.status === state.statusFilter);
  $("#requestTable").innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Property</th><th>Issue</th><th>Status</th><th>Dates</th><th>Actions</th></tr></thead>
      <tbody>
        ${requests.map((request) => `
          <tr>
            <td><strong>${request.id}</strong><br>${request.assignee}</td>
            <td>${propertyName(request.propertyId)}<br><small>${request.propertyId}</small></td>
            <td><strong>${request.category}</strong><br>${request.description}</td>
            <td><span class="status-pill ${request.status.replace(" ", "-")}">${request.status}</span></td>
            <td>Created: ${request.createdDate}<br>Resolved: ${request.resolutionDate || "Pending"}</td>
            <td><div class="row-actions"><button class="small-btn" type="button" data-view-request="${request.id}">View</button><button class="small-btn" type="button" data-next-status="${request.id}">Update status</button></div></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function renderAll() {
  const kpis = getKpis();
  if (canReact()) {
    root("heroDashboard").render(e(HeroDashboard, { kpis }));
    root("kpiGrid").render(e(KpiGrid, { kpis }));
    root("maintenanceBoard").render(e(StatusBoard, { requests: state.requests }));
    root("amenityUsage").render(e(AmenityUsage, { bookings: state.bookings }));
    root("amenityCards").render(e(AmenityCards, { bookings: state.bookings }));
    root("bookingList").render(e(BookingList, { bookings: state.bookings }));
    root("propertyGrid").render(e(PropertyGrid));
  }
  renderRequestTable();
  saveState();
}

function nextStatus(status) {
  if (status === "Pending") return "In Progress";
  if (status === "In Progress") return "Completed";
  return "Pending";
}

function showRequestDetail(id) {
  const request = state.requests.find((item) => item.id === id);
  if (!request) return;
  $("#requestDetailPanel").innerHTML = `
    <button class="icon-btn modal-close" type="button" data-close-modal><i class="fa-solid fa-xmark"></i></button>
    <h2>${request.id} · ${request.category}</h2>
    <div class="form-grid">
      <p><strong>Property:</strong> ${propertyName(request.propertyId)}</p>
      <p><strong>Description:</strong> ${request.description}</p>
      <p><strong>Status:</strong> <span class="status-pill ${request.status.replace(" ", "-")}">${request.status}</span></p>
      <p><strong>Created:</strong> ${request.createdDate}</p>
      <p><strong>Resolution:</strong> ${request.resolutionDate || "Not resolved yet"}</p>
      <button class="primary-btn" type="button" data-next-status="${request.id}">Update status</button>
    </div>
  `;
  openModal("requestDetailModal");
}

function populateSelects() {
  const propertySelect = $('#requestForm select[name="propertyId"]');
  propertySelect.innerHTML = properties.map((property) => `<option value="${property.id}">${property.name} - ${property.unit}</option>`).join("");
  const amenitySelect = $('#bookingForm select[name="amenityId"]');
  amenitySelect.innerHTML = amenities.map((amenity) => `<option value="${amenity.id}">${amenity.name}</option>`).join("");
  const today = new Date().toISOString().slice(0, 10);
  $('#bookingForm input[name="date"]').value = today;
}

function initEvents() {
  $("[data-menu-toggle]")?.addEventListener("click", () => {
    $("[data-nav]")?.classList.toggle("open");
    document.body.classList.toggle("menu-open", $("[data-nav]")?.classList.contains("open"));
  });

  document.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-open-modal]");
    if (openButton) openModal(openButton.dataset.openModal);

    const closeButton = event.target.closest("[data-close-modal]");
    if (closeButton) closeModal(closeButton.closest(".modal"));

    if (event.target.classList.contains("modal")) closeModal(event.target);

    const roleButton = event.target.closest("[data-role]");
    if (roleButton) {
      state.role = roleButton.dataset.role;
      $$("[data-role]").forEach((button) => button.classList.remove("active"));
      roleButton.classList.add("active");
      renderAll();
      toast(`${state.role === "tenant" ? "Tenant" : "Owner"} view active`);
    }

    const filterButton = event.target.closest("[data-status-filter]");
    if (filterButton) {
      state.statusFilter = filterButton.dataset.statusFilter;
      $$("[data-status-filter]").forEach((button) => button.classList.remove("active"));
      filterButton.classList.add("active");
      renderRequestTable();
    }

    const nextButton = event.target.closest("[data-next-status]");
    if (nextButton) {
      const request = state.requests.find((item) => item.id === nextButton.dataset.nextStatus);
      if (request) {
        request.status = nextStatus(request.status);
        request.resolutionDate = request.status === "Completed" ? new Date().toISOString().slice(0, 10) : "";
        if (request.status === "In Progress") request.assignee = "Assigned technician";
        renderAll();
        toast(`Request moved to ${request.status}`);
      }
    }

    const viewButton = event.target.closest("[data-view-request]");
    if (viewButton) showRequestDetail(viewButton.dataset.viewRequest);

    if (event.target.closest("[data-clear-bookings]")) {
      state.bookings = [...seedBookings];
      renderAll();
      toast("Demo bookings reset");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") $$(".modal.open").forEach(closeModal);
  });

  $("#requestForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const request = {
      id: `MR-${1000 + state.requests.length + 1}`,
      propertyId: data.get("propertyId"),
      category: data.get("category"),
      description: data.get("description"),
      status: "Pending",
      createdDate: new Date().toISOString().slice(0, 10),
      resolutionDate: "",
      assignee: "Unassigned",
    };
    state.requests.unshift(request);
    $(".form-status", event.currentTarget).textContent = "Request created and visible in dashboard.";
    event.currentTarget.reset();
    populateSelects();
    renderAll();
    toast("Maintenance request created");
  });

  $("#bookingForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const amenityId = data.get("amenityId");
    const date = data.get("date");
    const checkIn = data.get("checkIn");
    const checkOut = data.get("checkOut");
    const status = $(".form-status", event.currentTarget);
    if (!checkIn || !checkOut || checkIn >= checkOut) {
      status.textContent = "Check-out time must be after check-in time.";
      return;
    }
    if (hasBookingConflict(amenityId, date, checkIn, checkOut)) {
      status.textContent = "Booking conflict detected. Choose a different time slot.";
      toast("Conflict prevented");
      return;
    }
    state.bookings.unshift({
      id: `BK-${500 + state.bookings.length + 1}`,
      amenityId,
      user: state.role === "tenant" ? "Current tenant" : "Owner booking",
      date,
      checkIn,
      checkOut,
      status: "Confirmed",
    });
    status.textContent = "Amenity booked successfully without conflict.";
    renderAll();
    toast("Amenity booked");
  });

  $$("form[data-demo-submit]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      $(".form-status", form).textContent = form.dataset.demoSubmit;
      toast(form.dataset.demoSubmit);
    });
  });
}

function init() {
  populateSelects();
  initEvents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", init);
