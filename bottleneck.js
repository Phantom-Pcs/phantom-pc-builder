// ========================
// BOTTLENECK CHECKER
// ========================

// Simple CPU/GPU bottleneck logic
function checkBottleneck(cpuIndex, gpuIndex) {
  const cpu = CPUs[cpuIndex];
  const gpu = GPUs[gpuIndex];

  // Assign a rough performance score to CPUs
  const cpuScoreMap = {
    "Ryzen 5 5600": 70,
    "Ryzen 7 5800X": 85,
    "Ryzen 9 5900X": 95,
    "Ryzen 9 5950X": 100,
    "Intel i5-12400F": 70,
    "Intel i7-12700F": 85,
    "Intel i9-12900K": 95,
    "Intel i9-13900K": 100,
    "Ryzen 7 7700X": 85,
    "Ryzen 9 7900X": 95
  };

  // Assign a rough performance score to GPUs
  const gpuScoreMap = {
    "RTX 3060": 70,
    "RTX 3070": 85,
    "RTX 3080": 95,
    "RTX 4070": 85,
    "RTX 4080": 95,
    "RTX 4090": 100,
    "RX 6800 XT": 85,
    "RX 6900 XT": 95,
    "RX 7900 XT": 100,
    "RX 7900 XTX": 100,
    "RTX 5070": 85,
    "RTX 5080": 95,
    "RTX 5090": 100
  };

  const cpuScore = cpuScoreMap[cpu.name] || 80;
  const gpuScore = gpuScoreMap[gpu.name] || 80;

  // Calculate the difference
  const diff = gpuScore - cpuScore;

  if (diff >= 20) return "⚠️ CPU bottleneck detected — GPU is too strong for CPU";
  if (diff <= -20) return "⚠️ GPU bottleneck detected — CPU is too strong for GPU";
  return "✅ Balanced build — no major bottleneck detected";
}
