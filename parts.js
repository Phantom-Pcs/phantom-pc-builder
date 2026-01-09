// ========================
// PHANTOM PC BUILDER PARTS
// ========================

// ===== CPUs =====
const CPUs = [
  { name: "Ryzen 5 5600", socket: "AM4", power: 65 },
  { name: "Ryzen 7 5800X", socket: "AM4", power: 105 },
  { name: "Ryzen 9 5900X", socket: "AM4", power: 105 },
  { name: "Ryzen 9 5950X", socket: "AM4", power: 105 },
  { name: "Intel i5-12400F", socket: "LGA1700", power: 65 },
  { name: "Intel i7-12700F", socket: "LGA1700", power: 125 },
  { name: "Intel i9-12900K", socket: "LGA1700", power: 125 },
  { name: "Intel i9-13900K", socket: "LGA1700", power: 125 },
  { name: "Ryzen 7 7700X", socket: "AM5", power: 105 },
  { name: "Ryzen 9 7900X", socket: "AM5", power: 120 }
];

// ===== Motherboards =====
const Motherboards = [
  { name: "B550 Motherboard", socket: "AM4", ramType: "DDR4" },
  { name: "X570 Motherboard", socket: "AM4", ramType: "DDR4" },
  { name: "B660 Motherboard", socket: "LGA1700", ramType: "DDR4" },
  { name: "Z690 Motherboard", socket: "LGA1700", ramType: "DDR5" },
  { name: "Z790 Motherboard", socket: "LGA1700", ramType: "DDR5" },
  { name: "X670 Motherboard", socket: "AM5", ramType: "DDR5" }
];

// ===== RAM =====
const RAM = [
  { name: "8GB DDR4", type: "DDR4" },
  { name: "16GB DDR4", type: "DDR4" },
  { name: "32GB DDR4", type: "DDR4" },
  { name: "64GB DDR4", type: "DDR4" },
  { name: "8GB DDR5", type: "DDR5" },
  { name: "16GB DDR5", type: "DDR5" },
  { name: "32GB DDR5", type: "DDR5" },
  { name: "64GB DDR5", type: "DDR5" }
];

// ===== GPUs =====
const GPUs = [
  // Existing GPUs
  { name: "RTX 3060", power: 170, length: 242 },
  { name: "RTX 3070", power: 220, length: 242 },
  { name: "RTX 3080", power: 320, length: 285 },
  { name: "RTX 4080", power: 320, length: 304 },
  { name: "RTX 4090", power: 450, length: 336 },
  { name: "RTX 4070", power: 285, length: 268 },
  { name: "RX 6800 XT", power: 300, length: 267 },
  { name: "RX 6900 XT", power: 300, length: 267 },
  { name: "RX 7900 XT", power: 355, length: 336 },
  { name: "RX 7900 XTX", power: 355, length: 336 },

  // NEW RTX 50 SERIES (base models only)
  { name: "RTX 5070", power: 300, length: 242 },
  { name: "RTX 5080", power: 380, length: 285 },
  { name: "RTX 5090", power: 500, length: 336 }
];

// ===== PSUs =====
const PSUs = [
  { name: "550W PSU", wattage: 550 },
  { name: "650W PSU", wattage: 650 },
  { name: "750W PSU", wattage: 750 },
  { name: "850W PSU", wattage: 850 },
  { name: "1000W PSU", wattage: 1000 },
  { name: "1200W PSU", wattage: 1200 }
];

// ===== Cases =====
const Cases = [
  { name: "Mini Tower Case", maxGpuLength: 250 },
  { name: "Mid Tower Case", maxGpuLength: 300 },
  { name: "Full Tower Case", maxGpuLength: 400 },
  { name: "Ultra Tower Case", maxGpuLength: 450 },
  { name: "Compact Gaming Case", maxGpuLength: 280 }
];

// ========================
// LOAD DROPDOWNS
// ========================
window.onload = function () {
  loadOptions("cpuSelect", CPUs);
  loadOptions("mbSelect", Motherboards);
  loadOptions("ramSelect", RAM);
  loadOptions("gpuSelect", GPUs);
  loadOptions("psuSelect", PSUs);
  loadOptions("caseSelect", Cases);
};

// Populate dropdowns dynamically
function loadOptions(selectId, items) {
  const select = document.getElementById(selectId);
  select.innerHTML = ""; // Clear existing options
  items.forEach((item, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.text = item.name;
    select.add(option);
  });
}
