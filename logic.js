function checkBuild() {
  const cpu = CPUs[document.getElementById("cpuSelect").value];
  const mb = Motherboards[document.getElementById("mbSelect").value];
  const ram = RAM[document.getElementById("ramSelect").value];
  const gpu = GPUs[document.getElementById("gpuSelect").value];
  const psu = PSUs[document.getElementById("psuSelect").value];
  const pcCase = Cases[document.getElementById("caseSelect").value];

  let message = "Compatible build ✅";

  if (cpu.socket !== mb.socket) {
    message = "❌ CPU socket does not match motherboard";
  } else if (ram.type !== mb.ramType) {
    message = "❌ RAM type not supported by motherboard";
  } else {
    const neededPower = (cpu.power + gpu.power) * 1.3;
    if (psu.wattage < neededPower) {
      message = "❌ PSU wattage too low";
    }
  }

  document.getElementById("result").innerText = message;
  // Get selected CPU/GPU indices
const cpuIndex = document.getElementById("cpuSelect").value;
const gpuIndex = document.getElementById("gpuSelect").value;

// Run bottleneck checker
const bottleneckMessage = checkBottleneck(cpuIndex, gpuIndex);

// Display bottleneck below your compatibility result
const resultDiv = document.getElementById("result");
resultDiv.innerHTML += "<br><br>" + bottleneckMessage;

}
