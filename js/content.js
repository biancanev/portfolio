/* ============================================================
   ALL SITE CONTENT LIVES HERE. Edit this file, save, refresh.

   Add a project:  copy one { ... } block in `projects`, change it.
   Add a job:      copy one { ... } block in `experience`.
   Add a photo:    drop the file in /images, then set
                   src: "images/your-file.jpg" on a photo slot.
                   Add or delete slots freely.
   Add a video:    same slots, same way: src: "images/demo.mp4"
                   (.mp4 is safest). Optional extras on the slot:
                   loop: true                  silent, repeats like a GIF
                   poster: "images/still.jpg"  picture shown before it plays
   The hero board, timeline and skills code redraw themselves.
   ============================================================ */

const SITE = {
  name: "Ryan Kwong",
  intro: "I'm an EECS graduate from UC Berkeley. I work on chips from RTL to GDSII, the boards that carry them, and the devices inside them.",
  email: "ryan.kwong.04@berkeley.edu",
  github: "https://github.com/biancanev",
  linkedin: "https://www.linkedin.com/in/ryan-kw0ng/", // paste a URL and the link appears
  resume: "Resume_Generic_RTL.pdf",

  // true  = photo slots without a photo show as empty footprints
  // false = they are hidden (use this if you go live before adding photos)
  showEmptyPhotoSlots: true,

  portrait: { src: "images/headshot.jpg", alt: "Portrait of Ryan Kwong", caption: "Portrait" },

  // id: used in links, no spaces. short: label on the hero board (about 12 characters).
  // specs: optional [value, label] pairs. links: optional { label, url } list.
  projects: [
    {
      id: "scum",
      short: "SCuM SoC",
      title: "Single-Chip Micro Mote (SCuM) 16nm SoC bringup",
      org: "Berkeley Wireless Research Center",
      specs: [["16nm", "SoC"], ["ISO 15693", "NFC boot packets"], ["FPGA", "test harness"]],
      points: [
        "Prototyped custom envelope detector and clock recovery circuit to provide baseline data to ensure the chip met ISO 18000.",
        "Designed a custom test harness on an FPGA to test digital core of SoC, including chip boot, digital signal processing and modem control for RF baseband.",
        "Developed C firmware to deliver the boot sequence as ISO 15693 NFC packets carrying TileLink transactions. Verified boot with FPGA-based signal processing.",
        "Used probe station to characterize power, antenna and oscillator performance by sweeping voltages and measuring output waveforms via SoC bumps.",
      ],
      tags: ["Bringup", "Characterization", "FPGA", "Python", "C", "Oscilloscope"],
      links: [],
      photos: [
        { src: "images/probe.png", alt: "probe", caption: "Probe station setup" },
        { src: "images/fpga_uart_tsi.png", alt: "fpga_uart", caption: "FPGA test harness - Wireless boot via NFC" },
        { src: "images/mod_demod.jpg", alt: "mod/demod", caption: "Oscillator waveforms" },
      ],
    },
    {
      id: "levitas",
      short: "LeviTAS PCB",
      title: "LeviTAS MEMS Accelerometer PCB",
      org: "Berkeley Sensor and Actuator Center",
      specs: [["4-layer", "PCB in KiCad"], ["6-axis", "MEMS accelerometer"], ["pF-level", "capacitance sensing"]],
      points: [
        "Designed a 4-layer PCB for a 6-axis MEMS accelerometer in KiCad, covering schematic capture, component selection, floorplanning, and routing.",
        "Designed the electrical architecture for picofarad-level capacitance sensing, with LC-tank front ends feeding TI FDC2112 converters read by an RP2350, plus a high-voltage electrode driver built around a MAX5716 DAC.",
        "Kept parasitic capacitance on the sense traces low by keeping electrode-to-tank traces short, routing differential pairs symmetrically, and keeping high-voltage drive lines away from sensitive analog nodes.",
        "Implemented PD control architecture for the 6-DoF proof and measured error between the commanded and sensed position.",
      ],
      tags: ["PCB Design", "KiCad", "Schematic", "Layout", "Capacitive Sensing"],
      links: [],
      photos: [
        { src: "images/levitas_demo.mp4", alt: "demo", caption: "Assembled board demo" },
        { src: "images/levitas_layout.png", alt: "layout", caption: "Layout in KiCad" },
        { src: "images/levitas_3d.png", alt: "3d", caption: "3D Model" },
      ],
    },
    {
      id: "riscv",
      short: "RISC-V CPU",
      title: "130nm RISC-V CPU",
      org: "",
      specs: [["3-stage", "RV32I pipeline"], ["4KB", "L1 cache"], ["SKY130", "PDK"]],
      points: [
        "Designed and implemented a 3-stage pipelined RISC-V RV32I processor with 4KB L1 cache in Verilog with full ISA and F extension support with BIOS, UART, and memory-mapped I/O peripherals for Xilinx FPGA prototyping, enabling external serial communication.",
        "Synthesized design targeting the SKY130 PDK and performed place-and-route in Cadence Innovus to generate a complete ASIC floorplan, including power distribution network planning and clock tree synthesis.",
        "Drove area and timing closure across the RTL-to-GDSII flow by iterating on floorplan macro placement, pin assignment, and routing congestion to meet frequency targets.",
      ],
      tags: ["Verilog", "Cadence Genus/Innovus", "Cadence Virtuoso", "Xilinx FPGA", "SKY130 PDK"],
      links: [],
      photos: [
        { src: "images/fpga_cpu_block_diagram.svg", alt: "pipeline", caption: "Pipeline diagram" },
        { src: "images/asic_par.png", alt: "par", caption: "Innovus floorplan" },
        { src: "images/fpga_pynq.png", alt: "pynq", caption: "FPGA board" },
      ],
    },
  ],

  // Dates are "YYYY-MM". Use end: "present" for a current role. Newest first.
  experience: [
    {
      id: "tetramem",
      short: "Tetramem",
      company: "Tetramem",
      role: "Device Engineering Intern",
      place: "San Jose, CA",
      start: "2026-05",
      end: "present",
      result: { before: "29%", after: "<1%", label: "memristor retention bit error rate" }, // optional
      points: [
        "Developed memristor treatment methodology, reducing memristor retention bit error rate from 29% to under 1%.",
        "Characterized transistor drive strength performance to determine the feasibility of a wider access transistor gate, informing area/performance tradeoffs at the device level.",
        "Characterized memristor SET/RESET behavior using voltage sweeps and PID-based programming control, identifying methods to compensate for conductance drift caused by Joule heating and oxygen vacancy diffusion.",
        "Built Python, C, and JMP tooling to improve 3-bit MLC cell KPIs and streamline the characterization workflow.",
      ],
      photos: [{ src: "images/tetramem_logo.png", alt: "tetramem_logo", caption: "Tetramem" }],
    },
    {
      id: "mizuho",
      short: "Mizuho OSI",
      company: "Mizuho OSI",
      role: "Systems Engineering Intern",
      place: "Union City, CA",
      start: "2025-06",
      end: "2026-05",
      points: [
        "Characterized magnetic positioning sensor performance and enhanced company-wide standard operating procedures for sensor calibration during testing protocols, improving measurement accuracy and consistency verified against a hand-calculated magnetic field model.",
        "Designed and prototyped a surgical table manipulator arm accessory for use in cadaver laboratory validation testing, demonstrating clinical viability for future accessory releases.",
        "Executed comprehensive verification and validation testing protocols for surgical table systems, ensuring compliance with FDA regulations and contributing to product quality assurance processes.",
      ],
      photos: [{ src: "images/mizuho_logo.jpg", alt: "mizuho_logo", caption: "Mizuho OSI" }],
    },
  ],

  education: [
    {
      school: "University of California, Berkeley",
      degree: "BS in Electrical Engineering and Computer Science",
      short: "BS",
      schoolShort: "UC Berkeley", // timeline label
      date: "2026-12",
      expected: false, // set to false once the degree is awarded
      gpa: "3.7/4.0",
      courses: ["Digital Design (ASIC & FPGA Lab)", "Linear Integrated Circuits", "Microelectronics"],
    },
    {
      school: "Diablo Valley College",
      degree: "AS in Computer Science",
      short: "AS",
      schoolShort: "Diablo Valley College",
      schoolPhone: "DVC", // optional: used on phones, where space is tight
      date: "2024-05",
      expected: false,
      gpa: "4.0/4.0",
      courses: [],
    },
  ],

  skills: {
    "Design tools": ["KiCAD", "LTSpice", "AMD Vivado", "TCL", "Cadence Virtuoso", "Cadence Spectre"],
    "Physical design": ["Cadence Innovus", "Cadence Genus", "SKY130 PDK", "STA"],
    "Languages": ["Verilog", "SystemVerilog", "C", "C++", "Python", "Bash", "JMP", "Chisel"],
  },
};
