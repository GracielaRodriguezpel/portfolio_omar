/* ==========================================================================
   PORTFOLIO CONTENT
   Edit this file to update your information. No other file needs to change.
   - To add a project: copy one block inside `projects`, change its `id`
     (used in the URL: project.html?p=<id>) and fill in the fields.
   - Fields left empty ("" or []) are simply not shown.
   - Images live in assets/img/<folder>/. Recommended: JPG, max 1600 px wide.
   ========================================================================== */

window.PORTFOLIO = {
  profile: {
    name: "Omar García Rodríguez",
    shortName: "Omar",
    initials: "OG",
    role: "Aerospace Engineer · Aircraft specialisation",
    tagline:
      "Experimental testing, fatigue and fracture, and advanced composites, backed by numerical simulation. Interested in R&D and space structures.",
    // Put your photo in assets/img/profile.jpg and set the path here.
    // Leave it empty ("") to show the monogram instead.
    photo: "assets/img/profile.jpg",
    location: "", // e.g. "Cantabria, Spain". Left empty: not shown.
    nationality: "Spanish",
    // Based on the CV and the cover letter.
    about: [
      "I'm an Aerospace Engineer from the University of León, where I'm now finishing the Master's in Aeronautical Engineering, the degree that gives the professional engineering qualification in Spain. My Master's thesis studies fatigue crack growth and thermal repair of structural adhesive joints, and has led to a scientific paper expected to be published in the coming months.",
      "What I enjoy most is the full testing loop: preparing specimens, running the tests, troubleshooting the set-up, processing the data and writing the report. I combine it with simulation in Ansys and Abaqus and with my own MATLAB and Python tools, because I like to understand structural behaviour from both sides.",
      "Two internships shaped this profile. At FIDAMC I worked in a composites laboratory, preparing specimens and supporting characterisation tests. At CETEST I helped develop a Python tool for the fatigue assessment of railway structures. I'm responsible, proactive and team-oriented, and I want to build an international career in R&D, testing and space structures."
    ],
    interests: [
      "Experimental testing & validation",
      "Fatigue & fracture mechanics",
      "Structural dynamics & vibrations",
      "Space structures",
      "Advanced composite materials",
      "Adhesive bonding & repair",
      "Numerical simulation: FEA & CFD",
      "Research & development"
    ],
    highlights: [
      { value: "Master's", label: "Aeronautical Engineering, ULE · until Feb 2027" },
      { value: "2 internships", label: "CETEST (fatigue) · FIDAMC (composites lab)" },
      { value: "1 paper", label: "from my Master's thesis, expected to be published soon" },
      { value: "B2", label: "First Certificate in English · Spanish native" }
    ]
  },

  contact: {
    email: "omargarciarodriguezzz@gmail.com",
    linkedin: "https://www.linkedin.com/in/omar-garcia-rodriguez",
    linkedinLabel: "linkedin.com/in/omar-garcia-rodriguez",
    phone: "", // e.g. "+34 601 101 248". Left empty: not shown.
    cv: "" // e.g. "assets/cv/Omar_Garcia_CV.pdf". Left empty: no button.
  },

  /* Technical skills: from the CV, the internships and the projects. */
  skills: [
    {
      area: "Testing & characterisation",
      items: ["DCB Mode I fracture & fatigue tests", "Universal testing machine (Servosis)", "Specimen preparation & machining", "Support on DSC, TGA, TMA, DMA", "Surface roughness (Sa, Sz)", "Technical test reports"]
    },
    {
      area: "Fatigue & fracture",
      items: ["S-N curves & Miner's rule", "Rainflow cycle counting", "Mean stress correction", "EN 17149 (railway structures)", "CBBM & R-curves", "Monte Carlo uncertainty"]
    },
    {
      area: "Simulation: FEA & CFD",
      items: ["Ansys · ANSYS Fluent", "Abaqus (RVE homogenisation)", "OpenFOAM", "XFLR5", "GasTurb", "Mesh convergence (GCI)"]
    },
    {
      area: "Composites & materials",
      items: ["Micromechanics: Halpin–Tsai, Hopkins–Chamis", "Vacuum infusion, prepreg/autoclave, RTM", "AFP, ATL, hot press forming", "Thermoplastic adhesives"]
    },
    {
      area: "Programming & design",
      items: ["Python", "MATLAB", "CATIA (micro-credential)", "Microsoft Office"]
    }
  ],

  /* Soft skills and languages, from the CV. */
  softSkills: ["Multi-tasking & workflow prioritisation", "Fast learning in technical environments", "Adaptability", "Team collaboration", "Responsible & proactive"],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2 · First Certificate (FCE)" }
  ],

  education: [
    {
      period: "Sep 2025 — Feb 2027",
      title: "Master's in Aeronautical Engineering",
      place: "University of León (ULE) · León, Spain",
      text: "Qualifying engineering degree. Thesis: fatigue crack propagation and adhesive repair strategies in structural joints (DCB testing)."
    },
    {
      period: "Sep 2021 — Jul 2025",
      title: "Bachelor's in Aerospace Engineering",
      place: "University of León (ULE) · León, Spain",
      text: "Aircraft specialisation. Thesis: micromechanical modelling of the thermo-mechanical behaviour of composites."
    },
    {
      period: "Feb — Mar 2025",
      title: "Micro-credential in Aeronautical Design with CATIA",
      place: "University of León (ULE)",
      text: ""
    },
    {
      period: "Feb — Jul 2022",
      title: "Flight Simulator Training Course",
      place: "University of León (ULE)",
      text: ""
    }
  ],

  experience: [
    {
      period: "Jul 2026 — Sep 2026",
      title: "Structural Fatigue Engineering Intern",
      place: "CETEST, Testing and Analysis Center · Beasain, Spain",
      text: "Development and improvement of a Python fatigue assessment software for railway structures to EN 17149: S-N curves, Rainflow counting, Miner's rule and mean stress correction, plus Monte Carlo uncertainty analysis in Python and MATLAB."
    },
    {
      period: "Jul 2024 — Aug 2024",
      title: "Composite Laboratory Intern",
      place: "FIDAMC · Getafe, Spain",
      text: "Prepared and machined composite specimens, supported physicochemical characterisation tests (DSC, TGA, TMA, DMA), drafted reports on mechanical, thermal and micrographic results, and documented aerospace composite manufacturing processes."
    }
  ],

  /* ------------------------------------------------------------------------
     PROJECTS
     size: "feature" (large card) | "wide" | "normal"
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "adhesive-joint-fatigue-repair",
      size: "feature",
      title: "Fatigue & thermal repair of structural adhesive joints",
      kicker: "Master's thesis · 2026/27",
      context: "University of León",
      team: "Individual project",
      sectors: ["Structures", "Testing", "Adhesive bonding"],
      cover: "assets/img/dcb/setup-servosis.jpg",
      coverAlt: "DCB specimen mounted in the Servosis universal testing machine",
      coverInset: "assets/img/dcb/max-load-rebonding.jpg",
      caseCover: "assets/img/dcb/case-cover.jpg",
      caseCoverFit: "contain",
      summary:
        "I ran a DCB test campaign on a repairable thermoplastic adhesive: Mode I fracture, fatigue crack growth, and up to four thermal repairs of the same joints.",
      objective:
        "Find out whether a thermoplastic structural adhesive (T-Link) can be repaired by thermal rebonding without losing its fracture and fatigue performance, using Double Cantilever Beam (DCB) specimens under quasi-static and cyclic loading.",
      role:
        "Individual thesis supervised by Víctor Gutiérrez Posada. I manufactured the specimens, set up and ran every quasi-static, fatigue and repair test, and processed and analysed the data.",
      method: [
        "Steel DCB specimens (B = 20 mm, h = 12.7 mm) bonded with two layers of T-Link film (0.254 mm), cured at 140 °C for 20 min.",
        "Manufacturing tuned one variable at a time: thermocouple-controlled curing (the adhesive needed about 40 min to reach the oven set-point), bubble reduction and corundum grit-blasting. Moving from F-120 to F-24 grit raised roughness Sa from 2.9 to 6.4 µm.",
        "Quasi-static Mode I tests on a Servosis universal machine at 0.2 mm/min, after retuning the PID controller to remove load oscillations. Fracture energy from R-curves with the Compliance-Based Beam Method (CBBM).",
        "Fatigue tests at 10 Hz and R = 0.1, with the peak load at 70 % of the static maximum and continuous data logging to follow crack growth.",
        "Four successive thermal rebonding cycles under static and fatigue loading, reducing the bondline by 0.02 mm each time, then fracture-surface analysis."
      ],
      tools: ["Servosis UTM", "DCB Mode I", "CBBM", "Fatigue testing", "Thermocouple-controlled curing", "Surface topography"],
      kpis: [
        { value: "≈1.45 kN", label: "peak load in quasi-static DCB tests, cohesive failure" },
        { value: "0.73 N/mm", label: "mean Mode I fracture energy, G_IC (CBBM)" },
        { value: "4 repairs", label: "successive thermal rebonds on the same joints" },
        { value: "1.4–1.7×", label: "higher energy release rate needed by repaired joints for the same crack growth rate" }
      ],
      results: [
        "Static repair: peak load fell to 64 % of the initial value after the first rebond and recovered to 86 % and 81 % after the third and fourth. Fracture energy at crack initiation stayed close to the original (0.57 N/mm initially, 0.48–0.59 N/mm after repair).",
        "Fatigue repair: no systematic loss of fatigue life could be separated from the experimental scatter.",
        "Failure stayed mainly cohesive even after successive repairs, which supports thermal rebonding as a repair strategy for bonded joints."
      ],
      chart: {
        title: "Static repair: peak load vs fracture energy",
        note: "Mean values from the thesis, as % of the initial test. Fracture energy at crack initiation, initial value 0.57 N/mm. Bars are scaled per row.",
        legend: ["Peak load", "G_I at initiation"],
        rows: [
          { label: "Initial", unit: "%", a: 100, b: 100 },
          { label: "Repair 1", unit: "%", a: 64, b: 84 },
          { label: "Repair 2", unit: "%", a: 68, b: 104 },
          { label: "Repair 3", unit: "%", a: 86, b: 98 },
          { label: "Repair 4", unit: "%", a: 81, b: 95 }
        ]
      },
      gallery: [
        { src: "assets/img/dcb/setup-servosis.jpg", caption: "Test set-up: DCB specimen held by its loading blocks in the Servosis universal testing machine." },
        { src: "assets/img/dcb/topography.jpg", caption: "3D topography maps of the steel adherends after grit-blasting with finer (a) and coarser (b) corundum." },
        { src: "assets/img/dcb/load-displacement.jpg", caption: "Mean load–displacement curve of the quasi-static DCB tests, with a one-standard-deviation band." },
        { src: "assets/img/dcb/max-load-rebonding.jpg", caption: "Maximum load relative to the initial test after each static rebonding cycle (mean ± SD)." },
        { src: "assets/img/dcb/r-curves-rebonding.jpg", caption: "(a) CBBM R-curves of one specimen through successive rebonds. (b) Energy release rate at initiation and during propagation." },
        { src: "assets/img/dcb/fatigue-life-rebonding.jpg", caption: "Fatigue life relative to the initial test after each rebonding cycle (geometric mean, log scale)." },
        { src: "assets/img/dcb/fracture-regions.jpg", caption: "Fracture surface after successive fatigue and rebonding tests: initial quasi-static loading, fatigue crack growth, minimum bondline thickness, with micrographs." },
        { src: "assets/img/dcb/dcb-specimen.jpg", caption: "Schematic of the DCB specimen: load P on the upper arm, lower arm on a fixed support. Drawn from the dimensions in the thesis." }
      ],
      next: "This research led to a scientific paper expected to be published in the coming months. Proposed next steps: more specimens per condition, local instrumentation (LVDT, strain gauges), climatic-chamber ageing and SHM sensors to monitor crack growth in service."
    },

    {
      id: "composite-micromechanics",
      size: "wide",
      title: "Micromechanics of fibre composites: FEM homogenisation",
      kicker: "Bachelor's thesis · 2025",
      context: "University of León",
      team: "Individual project",
      sectors: ["Composites", "FEA", "Materials"],
      cover: "assets/img/micromech/rve-cover.jpg",
      coverFit: "contain",
      summary:
        "I built Abaqus RVE models to predict the stiffness, thermal conductivity and thermal expansion of unidirectional composites, and tested where classical micromechanics stops being enough.",
      objective:
        "Obtain the effective thermo-mechanical properties of continuous, unidirectional fibre composites and identify which properties classical analytical models predict well and which need the microstructure to be simulated.",
      role:
        "Individual thesis supervised by Iván Ubero Martínez: theory, finite element models, Python and MATLAB post-processing, and analysis.",
      method: [
        "Analytical reference models: Voigt–Reuss, Hopkins–Chamis and Halpin–Tsai for stiffness, Maxwell–Eucken for conductivity, Van Fo Fy and Schapery for thermal expansion.",
        "Representative volume elements (RVE) in Abaqus with four architectures: square and hexagonal packing, with circular and square fibres, for fibre volume fractions from 0.1 to 0.7.",
        "Boundary conditions for the six strain cases, thermal gradients and a uniform temperature change, each procedure validated first against reference data.",
        "Python scripts to extract volume-averaged stresses and strains from Abaqus, and MATLAB routines to assemble the stiffness, conductivity and CTE matrices.",
        "Base case: glass fibre in epoxy (E_f = 73 GPa, E_m = 3.5 GPa)."
      ],
      tools: ["Abaqus", "Python", "MATLAB", "RVE homogenisation", "Classical micromechanics"],
      kpis: [
        { value: "4 RVEs", label: "square & hexagonal packing, circular & square fibres" },
        { value: "3 behaviours", label: "mechanical, thermal and thermoelastic" },
        { value: "≤ 6 %", label: "spread between FEM and Voigt–Reuss for E₁" },
        { value: "2.3×", label: "G₂₃ at V_f = 0.7: square-fibre FEM vs Voigt–Reuss" }
      ],
      results: [
        "Longitudinal properties (E₁, ν₁₂, k∥, α₁) depend little on the microstructure and are well predicted by classical models.",
        "Transverse properties (E₂, G₁₂, above all G₂₃, k⊥ and α₂) depend strongly on fibre shape and packing, and square fibres give higher transverse stiffness than circular ones.",
        "The rule of mixtures can give physically inconsistent CTE values when fibre and matrix properties are very different. FEM captures the internal thermal stresses that simple models miss."
      ],
      gallery: [
        { src: "assets/img/micromech/rve-g23-mises.jpg", caption: "Abaqus: von Mises stress in the four RVEs under transverse shear γ₂₃. (a) Hexagonal, circular fibre. (b) Hexagonal, square fibre. (c) Square, circular fibre. (d) Square, square fibre." },
        { src: "assets/img/micromech/e1.jpg", caption: "E₁ vs fibre volume fraction: all geometries follow the rule of mixtures. Re-plotted from the thesis results." },
        { src: "assets/img/micromech/g23.jpg", caption: "G₂₃ vs fibre volume fraction: geometry matters and analytical models underestimate it. Re-plotted from the thesis results." },
        { src: "assets/img/micromech/k-transverse.jpg", caption: "Transverse thermal conductivity: FEM against Voigt–Reuss and Halpin–Tsai. Re-plotted from the thesis results." }
      ],
      next: "Proposed next steps: short or randomly oriented fibres, an explicit fibre–matrix interphase, piezoelectric composites for sensing, and experimental validation at macroscale."
    },

    {
      id: "microchannel-cavitation",
      size: "normal",
      title: "Bubble dynamics & cavitation in microchannels",
      kicker: "Master's · Advanced Fluid Mechanics · 2026",
      context: "University of León",
      team: "Team of 3, with Victoria Pérez Alperi and Miriam Quijano García",
      sectors: ["Bubble dynamics", "Multiphase flow", "Microfluidics"],
      cover: "assets/img/cavitation/venturi-regimes.jpg",
      coverFit: "contain",
      summary:
        "We studied how bubbles nucleate, grow and collapse in microchannels, from the Rayleigh–Plesset equation to the cavitation regimes seen in a micro-Venturi.",
      objective:
        "Understand the physics that governs bubbles at microscale: when they form, how fast they grow, how confinement changes them and why their collapse matters for real devices.",
      role: "",
      method: [
        "Nucleation: homogeneous vs heterogeneous, and the critical radius R = 2σ/(p_l − p_v). In microchannels, wall defects and pre-existing nuclei dominate.",
        "Growth with the Rayleigh–Plesset equation, balancing inertia, viscosity and surface tension: inertially controlled growth (R ∝ t) that becomes thermally controlled (R ∝ √t) after the first critical time.",
        "Confinement: once a bubble is as large as the channel it becomes a slug, separated from the wall by a liquid film (δ/R ~ Ca²ᐟ³), with toroidal recirculation inside and around it. Reynolds, capillary, Weber and cavitation numbers set the regime.",
        "Collapse: liquid compressibility (Herring, Gilmore, Keller–Kolodner), pressure pulses after rebound, thermal effects and the non-spherical break-up of a cavity into a bubble cloud.",
        "Case study of a published micro-Venturi experiment (0.1 mm throat) at inlet pressures of 14.5, 17 and 19 bar.",
        "A short numerical check in a 3D microchannel with a sudden contraction (ANSYS Fluent, mixture model) to see where vapour appears."
      ],
      tools: ["Rayleigh–Plesset", "Nucleation & collapse", "Cavitation number", "ANSYS Fluent"],
      kpis: [
        { value: "3 regimes", label: "transient, periodic attached and fully developed cavitation (14.5 → 19 bar)" },
        { value: "R ∝ t → √t", label: "bubble growth, from inertial to thermal control" },
        { value: "≈100 bar", label: "pressure pulses reported for a bubble collapsing one radius from a wall" },
        { value: "σ ≈ 0.085", label: "cavitation number in our microchannel model: developed cavitation" }
      ],
      results: [
        "Raising the inlet pressure takes the micro-Venturi from transient shed cavitation to a periodically shed attached cavity and then to fully developed cavitation, where shear breaks large bubbles into secondary ones.",
        "The regime is not set by the cavitation number alone: residual nuclei, low-pressure vortices and the flow's ability to hold an attached cavity all decide how cavitation regenerates.",
        "Rayleigh–Plesset captures growth and collapse well, but confinement and wall interaction in microchannels break its spherical, infinite-liquid assumptions.",
        "In the microchannel model, vapour forms right after the contraction and gathers near the walls: partial cavitation. We closed with uses and risks, from microreactors and biomedical devices to erosion and flow instabilities."
      ],
      gallery: [
        { src: "assets/img/cavitation/venturi-regimes.jpg", caption: "Micro-Venturi case study: transient shed cavitation (P1), periodic attached cavity (P2) and fully developed cavitation (P3). Images from the reviewed study." },
        { src: "assets/img/cavitation/nucleation.jpg", caption: "Homogeneous vs heterogeneous nucleation: below the critical radius a nucleus dissolves, above it the bubble grows." },
        { src: "assets/img/cavitation/collapse-cloud.jpg", caption: "Bubble collapse and rebound: a compact cavity breaks up into a cloud of smaller bubbles once it loses spherical stability. From the literature reviewed." },
        { src: "assets/img/cavitation/vapour-2d.jpg", caption: "Our microchannel model: vapour volume fraction, with cavitation starting at the contraction and growing along the walls." }
      ],
      next: ""
    },

    {
      id: "cfd-numerical-aerodynamics",
      size: "normal",
      title: "CFD & numerical aerodynamics",
      kicker: "Computational Fluid Dynamics · 2025/26",
      context: "University of León",
      team: "Individual work",
      sectors: ["CFD", "Aerodynamics"],
      cover: "assets/img/cfd/vortex-sequence.jpg",
      coverFit: "contain",
      summary:
        "Seven practicals, from my own MATLAB solvers for airfoils and wings to OpenFOAM simulations of wall flows, mesh convergence and vortex shedding.",
      objective:
        "Build and check numerical tools for aerodynamics, and learn to judge a CFD result through its scheme, mesh, wall treatment and validation.",
      role: "Individual coursework: codes, simulations, post-processing and report.",
      method: [
        "MATLAB: Hess–Smith panel method (100 panels, α from −10° to 25°) checked with XFLR5, and a Multhopp lifting-line code including aileron deflection.",
        "XFLR5: vortex-lattice analysis of a tandem wing (NACA 2412 front, NACA 0016 rear), validated against experimental data for a 45° swept wing with aspect ratio 5.",
        "Finite-volume convection–diffusion with central and upwind schemes, in MATLAB and OpenFOAM, plus high- vs low-order schemes on the Sod shock tube.",
        "OpenFOAM: low-Re (y+ ≈ 1) vs high-Re wall functions (y+ ≈ 32) in channel flow, compared with the law of the wall.",
        "Mesh convergence for a cylinder at Re = 1 on three grids, and unsteady flow past a cylinder at Re = 600 with k-ω SST."
      ],
      tools: ["MATLAB", "OpenFOAM", "XFLR5", "k-ω SST"],
      kpis: [
        { value: "St = 0.207", label: "Strouhal number at Re = 600 (correlation: 0.191)" },
        { value: "p = 3", label: "observed order of convergence" },
        { value: "Cd ≈ 0.73", label: "Richardson-extrapolated drag, cylinder at Re = 1" },
        { value: "y+ ≈ 1 / 32", label: "low- and high-Re wall meshes" }
      ],
      results: [
        "The panel code gives a linear Cl–α with a slope close to the thin-airfoil value of 2π per radian.",
        "The cylinder case captures vortex shedding: lift oscillates periodically once it starts, and the Strouhal number agrees with the typical value of about 0.2.",
        "The mesh study showed why the coarse grid was unusable (Cd ≈ 9.5) and quantified the discretisation error with the GCI."
      ],
      gallery: [
        { src: "assets/img/cfd/vortex-sequence.jpg", caption: "OpenFOAM, cylinder at Re = 600: velocity magnitude as the vortex forms and detaches (t = 20, 50 and 69.7 s)." },
        { src: "assets/img/cfd/cl-transient.jpg", caption: "Lift coefficient over time: periodic oscillation once vortex shedding develops." },
        { src: "assets/img/cfd/multhopp-aileron.jpg", caption: "Multhopp code: spanwise lift distribution with deflected ailerons." },
        { src: "assets/img/cfd/cl-alpha.jpg", caption: "Hess–Smith panel method: lift coefficient vs angle of attack." },
        { src: "assets/img/cfd/xflr5-tandem.jpg", caption: "XFLR5 vortex-lattice model of the tandem wing, with lift and Cp at α = 0°." }
      ],
      next: ""
    },

    {
      id: "turbofan-gasturb-olympus",
      size: "normal",
      title: "Three-spool turbofan design & micro gas turbine testing",
      kicker: "Master's · Propulsion Systems Development · 2026",
      context: "University of León",
      team: "Team of 2, with Victoria Pérez Alperi",
      sectors: ["Propulsion", "Gas turbines", "Testing"],
      cover: "assets/img/propulsion/thrust-surface.jpg",
      coverFit: "contain",
      summary:
        "We sized a three-spool turbofan in GasTurb for a four-engine transport aircraft, solved an off-design surge problem with bleed, and processed test data from an Olympus HP micro turbine.",
      objective:
        "Design an engine that meets cruise (M 0.89, 11 km) and take-off (M 0.3, 1 km) thrust with turbine-entry temperature below 1600 K, and compare GasTurb with an analytical thrust-lapse model. In a second lab practical, compute thermal and compressor efficiencies of a real micro gas turbine from sensor data.",
      role: "",
      method: [
        "Mission analysis: T/W = 0.43, giving 576 kN of sea-level thrust per engine, 192.7 kN at cruise and 528.1 kN at take-off.",
        "GasTurb on-design: separate-flow three-spool turbofan, Optimize tool for pressure ratios, bypass ratio, burner temperature and turbine stages, with the fan area reduced from 11 to 10 m².",
        "Parametric studies of burner exit temperature, bypass ratio, inner and outer fan pressure ratios and HP turbine stages.",
        "Off-design take-off check on the LPC, IPC and HPC maps. The IPC line entered the surge region, which we fixed with a handling-bleed schedule (up to 30 %).",
        "Thrust surfaces over Mach and altitude compared with the model T = T_SL·δ₀(1 − 0.49√M₀), with a relative-error map.",
        "Olympus HP: seven steady points from 70,500 to 103,000 rpm sampled at 2 Hz. Brayton efficiencies, compressor isentropic efficiency and first-order uncertainty propagation."
      ],
      tools: ["GasTurb", "Compressor maps & bleed", "Olympus HP micro turbine", "Uncertainty analysis"],
      kpis: [
        { value: "193.3 kN", label: "net thrust at cruise (192.7 kN required)" },
        { value: "19.38", label: "TSFC at cruise, g/(kN·s)" },
        { value: "533.8 kN", label: "take-off thrust with T4t = 1509 K" },
        { value: "> 50 %", label: "analytical model error at high altitude and Mach" }
      ],
      results: [
        "Design point: bypass ratio 4.08, overall pressure ratio 24.2, 3.4 m fan and T4t = 1504 K, keeping a margin to the 1600 K limit.",
        "The bleed schedule moved the IPC operating line back into the stable region while still meeting take-off thrust and temperature.",
        "The analytical model underestimated thrust across the whole envelope, with errors growing with altitude and Mach.",
        "Olympus HP: real thermal efficiency went from 3.1 % at the lowest speed to 7.6 % at the highest, compressor efficiency fell from 0.89 to 0.72, and uncertainty peaked at the lowest speed (13.7 %) because of the small temperature rise."
      ],
      gallery: [
        { src: "assets/img/propulsion/ipc-before.jpg", caption: "IPC map before bleed: the take-off operating line approaches surge." },
        { src: "assets/img/propulsion/ipc-after.jpg", caption: "IPC map after adding the bleed schedule: stable operation." },
        { src: "assets/img/propulsion/error-map.jpg", caption: "Relative error between the analytical thrust model and GasTurb over Mach and altitude." },
        { src: "assets/img/propulsion/gasturb-scheme.jpg", caption: "Three-spool turbofan model in GasTurb, with stations and secondary air system." },
        { src: "assets/img/propulsion/mission.jpg", caption: "Mission analysis: minimum thrust-to-weight ratio from the take-off and cruise constraints." },
        { src: "assets/img/propulsion/compressor-eff.jpg", caption: "Olympus HP test: averaged compressor efficiency over the run." }
      ],
      next: ""
    }
  ],

  /* Smaller works shown as a compact list, with a small image. */
  otherWork: [
    {
      title: "CubeSat constellation for cloud computing",
      meta: "Space systems · 2024/25",
      img: "assets/img/other/constellation.jpg",
      alt: "Ground tracks of the constellation simulated in GMAT",
      text: "Preliminary design of 60 CubeSats in 6 near-polar planes (750 km, 95°) modelled in GMAT, with communications, attitude, thermal and power subsystems, mass and cost budgets."
    },
    {
      title: "Helicopter blade vibration modes",
      meta: "Helicopters · 2024/25",
      img: "assets/img/other/blade-modes.jpg",
      alt: "Mode shapes of the rotor blade computed in MATLAB",
      text: "Natural frequencies and mode shapes of the first five modes of a rotor blade with the assumed-modes method in MATLAB, comparing hingeless and articulated blades."
    }
  ]
};
