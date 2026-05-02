// ============================================================
// Smart Study Platform - Backend Server
// Node.js + Express REST API
// ============================================================
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── Study Materials Data ──────────────────────────────────────
const studyMaterials = {
  biology: {
    label: "Biology", icon: "🧬", color: "#22c55e",
    topics: [
      { id: "bio-1", title: "Cell Structure & Function", type: "notes", content: `# Cell Structure & Function\n\n## What is a Cell?\nThe cell is the **basic structural and functional unit** of all living organisms. Robert Hooke first observed cells in 1665.\n\n## Types of Cells\n### 1. Prokaryotic Cells\n- No membrane-bound nucleus\n- Found in bacteria and archaea\n- Examples: *E. coli*, *Streptococcus*\n\n### 2. Eukaryotic Cells\n- Have a true nucleus enclosed by a nuclear membrane\n- Found in plants, animals, fungi\n\n## Key Cell Organelles\n| Organelle | Function |\n|-----------|----------|\n| Nucleus | Controls cell activities; contains DNA |\n| Mitochondria | Powerhouse — produces ATP |\n| Ribosome | Protein synthesis |\n| Golgi Apparatus | Sorting & packaging of proteins |\n| Lysosome | Intracellular digestion |\n| Chloroplast | Photosynthesis (plant cells only) |\n| Cell Wall | Provides rigidity (plant/bacterial cells) |\n\n## Cell Theory\n1. All living things are made of cells.\n2. The cell is the basic unit of life.\n3. All cells arise from pre-existing cells.\n\n## Exam Facts\n- **Largest cell**: Ostrich egg\n- **Smallest cell**: *Mycoplasma*\n- **Longest cell**: Nerve cell (up to 1 metre)` },
      { id: "bio-2", title: "Photosynthesis", type: "notes", content: `# Photosynthesis\n\n## Definition\nPhotosynthesis is the process by which **green plants** convert light energy into chemical energy stored as glucose.\n\n## Overall Equation\n**6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂**\n\n## Two Stages\n\n### Stage 1: Light Reactions (Thylakoid)\n- Capture sunlight using **chlorophyll**\n- Split water molecules: 2H₂O → 4H⁺ + O₂\n- Produce **ATP** and **NADPH**\n\n### Stage 2: Calvin Cycle (Stroma)\n- Use ATP and NADPH from light reactions\n- Fix CO₂ into organic molecules\n- Produce **glucose**\n\n## Factors Affecting Rate\n1. **Light intensity** — increases rate until saturation\n2. **CO₂ concentration** — higher CO₂ = faster rate\n3. **Temperature** — optimal ~25–35°C\n4. **Water availability**\n\n## Key Terms\n- **Chlorophyll**: Green pigment absorbing red and blue light\n- **Stroma**: Fluid-filled space of chloroplast\n- **Thylakoid**: Membrane sacs stacked into grana` },
      { id: "bio-3", title: "Human Digestive System", type: "notes", content: `# Human Digestive System\n\n## Overview\nDigestion breaks down food into small, absorbable molecules.\n\n## Organs of Digestion\n1. **Mouth** — Mechanical & chemical digestion; salivary amylase breaks starch\n2. **Oesophagus** — Peristalsis moves food downward\n3. **Stomach** — HCl denatures proteins; pepsin digests proteins\n4. **Small Intestine** — Main site of digestion & absorption (villi)\n5. **Large Intestine** — Water absorption; formation of faeces\n6. **Rectum & Anus** — Storage and elimination\n\n## Digestive Enzymes\n| Enzyme | Source | Substrate | Product |\n|--------|--------|-----------|--------|\n| Salivary Amylase | Salivary glands | Starch | Maltose |\n| Pepsin | Stomach | Proteins | Peptides |\n| Trypsin | Pancreas | Proteins | Amino acids |\n| Lipase | Pancreas | Fats | Fatty acids + Glycerol |\n\n## Absorption\n- Villi and microvilli increase surface area\n- Glucose → blood → portal vein → liver\n- Fatty acids → lacteals (lymph)` }
    ]
  },
  physics: {
    label: "Physics", icon: "⚛️", color: "#3b82f6",
    topics: [
      { id: "phy-1", title: "Laws of Motion", type: "notes", content: `# Newton's Laws of Motion\n\n## First Law (Law of Inertia)\n"An object at rest stays at rest unless acted upon by an unbalanced force."\n\n**Examples:**\n- Passenger thrown forward when car brakes suddenly\n- A ball rolling on a frictionless surface continues forever\n\n## Second Law (F = ma)\n"Acceleration is directly proportional to net force and inversely proportional to mass."\n\n**Formula:** **F = ma**\n- F = Net Force (Newtons)\n- m = Mass (kg)\n- a = Acceleration (m/s²)\n\n**Example:** 5 kg box pushed with 20 N → a = 20/5 = 4 m/s²\n\n## Third Law (Action-Reaction)\n"For every action, there is an equal and opposite reaction."\n\n**Examples:**\n- Rocket propulsion\n- Swimming: hands push water back → body moves forward\n\n## Momentum\n- **p = mv**\n- **Conservation of Momentum**: Total momentum in a closed system is constant\n- **Impulse** = F × t = Δp` },
      { id: "phy-2", title: "Work, Energy & Power", type: "notes", content: `# Work, Energy & Power\n\n## Work\n**W = F × d × cos θ**\n- W = Work (Joules)\n- F = Force (N), d = Displacement (m)\n- θ = Angle between force and displacement\n\n**If θ = 90°: W = 0** (carrying a bag horizontally = no work)\n\n## Energy\n\n### Kinetic Energy\n**KE = ½mv²**\n\n### Potential Energy\n**PE = mgh**\n\n### Conservation of Energy\nEnergy cannot be created or destroyed — only converted.\n\n**Total Mechanical Energy = KE + PE = constant** (no friction)\n\n## Power\n**P = W/t = Fv**\n- Unit: Watt (W) = J/s\n- 1 horsepower = 746 W\n\n## Efficiency\n**η = (Useful output / Total input) × 100%**\n\n## Example\n2 kg ball falls from 10 m:\n- PE = 2 × 9.8 × 10 = 196 J\n- KE at bottom = 196 J\n- Speed: v = √(2 × 196 / 2) = 14 m/s` }
    ]
  },
  chemistry: {
    label: "Chemistry", icon: "🧪", color: "#f59e0b",
    topics: [
      { id: "chem-1", title: "Atomic Structure", type: "notes", content: `# Atomic Structure\n\n## Subatomic Particles\n| Particle | Charge | Mass (amu) | Location |\n|----------|--------|------------|----------|\n| Proton | +1 | 1 | Nucleus |\n| Neutron | 0 | 1 | Nucleus |\n| Electron | –1 | ~0 | Shells |\n\n## Key Terms\n- **Atomic Number (Z)**: Number of protons\n- **Mass Number (A)**: Protons + Neutrons\n- **Isotopes**: Same element, different neutrons (e.g., C-12 and C-14)\n\n## Bohr's Model\n- Electrons orbit in fixed energy levels (shells)\n- Shells: K(2), L(8), M(18), N(32)\n\n## Electronic Configuration\n- Write electrons shell by shell: 2, 8, 8, 2 (Calcium, Z=20)\n- **Valence electrons**: Outermost shell electrons (determine reactivity)\n\n## Rules\n- **Aufbau**: Fill lowest energy orbitals first\n- **Pauli**: Max 2 electrons per orbital, opposite spins\n- **Hund's**: Fill each orbital singly before pairing` },
      { id: "chem-2", title: "Chemical Bonding", type: "notes", content: `# Chemical Bonding\n\n## Why Do Atoms Bond?\nAtoms bond to achieve **stable electron configuration** (octet rule — 8 electrons).\n\n## Types of Bonds\n\n### 1. Ionic Bond\n- **Transfer** of electrons: metal → non-metal\n- Forms cations (+) and anions (–)\n- Example: NaCl — Na⁺ and Cl⁻\n- **Properties**: High melting point, conducts when dissolved\n\n### 2. Covalent Bond\n- **Sharing** of electron pairs between non-metals\n- Single (H–H), Double (O=O), Triple (N≡N)\n- **Properties**: Low melting point, poor conductors\n\n### 3. Metallic Bond\n- Sea of delocalised electrons\n- **Properties**: Good conductors, malleable, ductile\n\n## Electronegativity & Polarity\n- ΔEN > 1.7 → Ionic\n- ΔEN 0.4–1.7 → Polar covalent\n- ΔEN < 0.4 → Non-polar covalent\n\n## VSEPR Theory (Molecular Shapes)\n- 2 bond pairs: Linear (180°)\n- 3 bond pairs: Trigonal planar (120°)\n- 4 bond pairs: Tetrahedral (109.5°)\n- 4 pairs (2 lone): V-shaped (H₂O, ~104.5°)` }
    ]
  },
  mathematics: {
    label: "Mathematics", icon: "📐", color: "#8b5cf6",
    topics: [
      { id: "math-1", title: "Quadratic Equations", type: "notes", content: `# Quadratic Equations\n\n## Standard Form\n**ax² + bx + c = 0** (where a ≠ 0)\n\n## Methods of Solving\n\n### 1. Factorisation\nExample: x² + 5x + 6 = 0 → (x+2)(x+3) = 0 → x = –2 or –3\n\n### 2. Completing the Square\nExample: x² + 6x + 5 = 0 → (x+3)² = 4 → x = –1 or –5\n\n### 3. Quadratic Formula\n**x = (–b ± √(b² – 4ac)) / 2a**\n\nWorks for ALL quadratic equations!\n\n## Discriminant (D = b² – 4ac)\n| Value of D | Nature of Roots |\n|------------|-----------------|\n| D > 0 | Two distinct real roots |\n| D = 0 | Two equal real roots |\n| D < 0 | No real roots (complex) |\n\n## Sum & Product of Roots\nIf α and β are roots:\n- **α + β = –b/a**\n- **α × β = c/a**\n\n## Formation of Equation\nGiven roots α and β:\n**x² – (α+β)x + αβ = 0**` },
      { id: "math-2", title: "Trigonometry", type: "notes", content: `# Trigonometry\n\n## Basic Ratios (Right Triangle)\n- **sin θ = Opposite / Hypotenuse**\n- **cos θ = Adjacent / Hypotenuse**\n- **tan θ = Opposite / Adjacent**\n\n**Memory aid**: SOH-CAH-TOA\n\n## Standard Values\n| Angle | 0° | 30° | 45° | 60° | 90° |\n|-------|----|-----|-----|-----|-----|\n| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |\n| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |\n| tan | 0 | 1/√3 | 1 | √3 | ∞ |\n\n## Key Identities\n- **sin²θ + cos²θ = 1**\n- 1 + tan²θ = sec²θ\n- sin(A+B) = sinA cosB + cosA sinB\n- cos(A+B) = cosA cosB – sinA sinB\n\n## Double Angle Formulas\n- **sin 2A = 2 sinA cosA**\n- **cos 2A = cos²A – sin²A**\n- tan 2A = 2tanA / (1 – tan²A)\n\n## ASTC Rule (Signs in Quadrants)\n- Q1: All positive\n- Q2: Sin positive\n- Q3: Tan positive\n- Q4: Cos positive` }
    ]
  }
};

// ── Quiz Questions Bank ───────────────────────────────────────
const quizBank = {
  biology: [
    { q: "Which organelle is known as the 'powerhouse of the cell'?", options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Apparatus"], answer: 1, explanation: "Mitochondria produce ATP through cellular respiration, providing energy for all cellular activities." },
    { q: "What is the overall equation for photosynthesis?", options: ["6O₂ + 6H₂O → C₆H₁₂O₆ + 6CO₂", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O", "6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂", "6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O"], answer: 2, explanation: "Photosynthesis uses CO₂ and H₂O with light energy to produce glucose and oxygen." },
    { q: "Which enzyme in saliva begins the digestion of starch?", options: ["Pepsin", "Lipase", "Salivary Amylase", "Trypsin"], answer: 2, explanation: "Salivary amylase (ptyalin) breaks down starch into maltose in the mouth." },
    { q: "What is the basic unit of life?", options: ["Atom", "Tissue", "Cell", "Organ"], answer: 2, explanation: "The cell is the basic structural and functional unit of all living organisms." },
    { q: "Where does the Calvin Cycle occur in a chloroplast?", options: ["Thylakoid membrane", "Stroma", "Granum", "Outer membrane"], answer: 1, explanation: "The Calvin Cycle occurs in the stroma, where CO₂ is fixed using ATP and NADPH." },
    { q: "Which blood type is the universal donor?", options: ["A", "B", "AB", "O"], answer: 3, explanation: "Blood type O negative lacks A, B, and Rh antigens so can donate to any blood type." },
    { q: "What is the function of the ribosome?", options: ["Energy production", "Protein synthesis", "DNA replication", "Lipid storage"], answer: 1, explanation: "Ribosomes translate mRNA into polypeptide chains (proteins)." },
    { q: "Which gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, explanation: "Plants absorb carbon dioxide (CO₂) through stomata during photosynthesis." },
    { q: "The human digestive system's main site of nutrient absorption is the:", options: ["Stomach", "Large intestine", "Small intestine", "Oesophagus"], answer: 2, explanation: "The small intestine with villi and microvilli is the primary site of nutrient absorption." },
    { q: "Which of the following is NOT a prokaryote?", options: ["E. coli", "Streptococcus", "Amoeba", "Mycoplasma"], answer: 2, explanation: "Amoeba is a eukaryote with a true nucleus. The others are prokaryotic bacteria." },
    { q: "Insulin is produced by which organ?", options: ["Liver", "Kidney", "Pancreas", "Spleen"], answer: 2, explanation: "Insulin is produced by the beta cells of the islets of Langerhans in the pancreas." },
    { q: "Cell division producing two identical daughter cells is called:", options: ["Meiosis", "Mitosis", "Cytokinesis", "Apoptosis"], answer: 1, explanation: "Mitosis produces two genetically identical daughter cells for growth and repair." },
    { q: "DNA stands for:", options: ["Deoxyribonucleic Acid", "Diribonucleic Acid", "Deoxyribose Nucleotide Acid", "Dinucleic Acid"], answer: 0, explanation: "DNA = Deoxyribonucleic Acid, the double-helix molecule carrying genetic information." },
    { q: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], answer: 3, explanation: "Vitamin D is synthesized in the skin upon UV-B radiation exposure." },
    { q: "The outer protective layer of a plant cell is called the:", options: ["Cell membrane", "Cell wall", "Cytoplasm", "Vacuole"], answer: 1, explanation: "The cell wall is a rigid cellulose layer providing structural support in plant cells." },
    { q: "How many chambers does the human heart have?", options: ["2", "3", "4", "6"], answer: 2, explanation: "The human heart has 4 chambers: right atrium, right ventricle, left atrium, left ventricle." },
    { q: "Osmosis is the movement of water from:", options: ["High concentration to low", "Low solute to high solute through semipermeable membrane", "High solute to low solute", "Any region to any other"], answer: 1, explanation: "Osmosis is water moving from lower solute concentration to higher through a semipermeable membrane." },
    { q: "Which part of the brain controls balance and coordination?", options: ["Cerebrum", "Cerebellum", "Medulla oblongata", "Hypothalamus"], answer: 1, explanation: "The cerebellum coordinates voluntary movements, balance, and fine motor control." },
    { q: "Hemoglobin transports:", options: ["Carbon dioxide only", "Oxygen only", "Both oxygen and carbon dioxide", "Nutrients"], answer: 2, explanation: "Hemoglobin transports O₂ from lungs to tissues and CO₂ from tissues back to lungs." },
    { q: "Which kingdom do mushrooms belong to?", options: ["Plantae", "Animalia", "Fungi", "Protista"], answer: 2, explanation: "Mushrooms are Fungi — they have cell walls made of chitin (not cellulose like plants)." }
  ],
  physics: [
    { q: "Newton's first law of motion is also known as the law of:", options: ["Gravitation", "Inertia", "Acceleration", "Conservation"], answer: 1, explanation: "Newton's first law: objects resist changes in motion — this resistance is inertia." },
    { q: "The formula for kinetic energy is:", options: ["mgh", "½mv²", "mv", "Fd"], answer: 1, explanation: "Kinetic energy KE = ½mv², where m = mass (kg) and v = velocity (m/s)." },
    { q: "What is the SI unit of force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: 2, explanation: "The SI unit of force is the Newton (N), equal to kg·m/s²." },
    { q: "Which law: for every action there is an equal and opposite reaction?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"], answer: 2, explanation: "Newton's Third Law: forces always come in equal and opposite pairs." },
    { q: "Acceleration due to gravity on Earth is approximately:", options: ["9.8 m/s", "9.8 m/s²", "98 m/s²", "0.98 m/s²"], answer: 1, explanation: "Standard gravitational acceleration g = 9.8 m/s² (≈10 m/s² for quick calculations)." },
    { q: "Power is defined as:", options: ["Force × displacement", "Mass × acceleration", "Work done per unit time", "Energy × time"], answer: 2, explanation: "Power = Work/Time (measured in Watts, where 1 W = 1 J/s)." },
    { q: "Conservation of energy states that energy:", options: ["Can be created from nothing", "Can be destroyed completely", "Cannot be created or destroyed, only converted", "Decreases over time"], answer: 2, explanation: "Energy can only be transformed from one form to another, never created or destroyed." },
    { q: "If F = ma, mass = 5 kg, acceleration = 4 m/s², what is the force?", options: ["1.25 N", "9 N", "20 N", "20 kg"], answer: 2, explanation: "F = ma = 5 × 4 = 20 N (units must be Newtons, not kg)." },
    { q: "Potential energy at height h is given by:", options: ["½mv²", "mgh", "mv", "Fh"], answer: 1, explanation: "GPE = mgh (mass × gravitational acceleration × height)." },
    { q: "Speed of light in vacuum:", options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"], answer: 1, explanation: "Speed of light c = 299,792,458 m/s ≈ 3 × 10⁸ m/s." },
    { q: "Which wave does NOT require a medium to travel?", options: ["Sound waves", "Water waves", "Electromagnetic waves", "Seismic waves"], answer: 2, explanation: "Electromagnetic waves (light, radio, X-rays) travel through vacuum without a medium." },
    { q: "Ohm's Law states that V =", options: ["I/R", "IR", "I²R", "R/I"], answer: 1, explanation: "Ohm's Law: V = IR (voltage = current × resistance)." },
    { q: "In uniform circular motion:", options: ["Constant velocity and speed", "Changing speed, constant direction", "Constant speed but changing velocity", "Zero acceleration"], answer: 2, explanation: "Speed is constant but velocity direction changes → centripetal acceleration exists." },
    { q: "The unit of electrical resistance is:", options: ["Ampere", "Volt", "Watt", "Ohm"], answer: 3, explanation: "Electrical resistance is measured in Ohms (Ω), named after Georg Simon Ohm." },
    { q: "Which mirror always forms virtual, erect, diminished images?", options: ["Concave mirror", "Convex mirror", "Plane mirror", "Parabolic mirror"], answer: 1, explanation: "Convex (diverging) mirrors always form virtual, erect, diminished images — used as rear-view mirrors." }
  ],
  chemistry: [
    { q: "Atomic number equals the number of:", options: ["Neutrons", "Electrons", "Protons", "Both protons and electrons"], answer: 2, explanation: "Atomic number Z = number of protons (and electrons in a neutral atom)." },
    { q: "An ionic bond is formed by:", options: ["Sharing of electrons between non-metals", "Transfer of electrons from metal to non-metal", "Sharing of protons", "Attraction between two metals"], answer: 1, explanation: "Ionic bonds form when a metal transfers electrons to a non-metal, creating ions." },
    { q: "pH 7 indicates a solution is:", options: ["Acidic", "Neutral", "Basic", "Strongly basic"], answer: 1, explanation: "pH 7 = neutral (pure water). pH < 7 = acidic, pH > 7 = basic." },
    { q: "Isotopes have different numbers of:", options: ["Protons", "Electrons", "Neutrons", "Quarks"], answer: 2, explanation: "Isotopes: same atomic number (protons) but different mass numbers due to different neutrons." },
    { q: "Which of the following is a noble gas?", options: ["Chlorine", "Nitrogen", "Argon", "Fluorine"], answer: 2, explanation: "Argon (Ar) is a noble gas (Group 18) with a full outer electron shell." },
    { q: "The chemical formula for water is:", options: ["HO", "H₂O₂", "H₂O", "HO₂"], answer: 2, explanation: "Water is H₂O — two hydrogen atoms bonded to one oxygen atom." },
    { q: "Avogadro's number is approximately:", options: ["6.022 × 10²¹", "6.022 × 10²³", "6.022 × 10²⁵", "3.14 × 10²³"], answer: 1, explanation: "Avogadro's number = 6.022 × 10²³ mol⁻¹ (particles per mole)." },
    { q: "Which state has definite volume but no definite shape?", options: ["Solid", "Liquid", "Gas", "Plasma"], answer: 1, explanation: "Liquids have definite volume but take the shape of their container." },
    { q: "Solid changing directly to gas is called:", options: ["Evaporation", "Condensation", "Sublimation", "Deposition"], answer: 2, explanation: "Sublimation: solid → gas directly (e.g., dry ice, iodine, camphor)." },
    { q: "An exothermic reaction:", options: ["Absorbs heat from surroundings", "Releases heat to surroundings", "Has no energy change", "Only occurs at high temperature"], answer: 1, explanation: "Exothermic reactions release energy (heat) to surroundings. Examples: combustion, neutralisation." },
    { q: "Which bond involves sharing of electrons?", options: ["Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond"], answer: 1, explanation: "Covalent bonds form when atoms share electron pairs (typically between two non-metals)." },
    { q: "Molar mass of CO₂ is:", options: ["28 g/mol", "32 g/mol", "44 g/mol", "56 g/mol"], answer: 2, explanation: "CO₂: C=12 + O₂=32 → total = 44 g/mol." }
  ],
  mathematics: [
    { q: "Discriminant of x² + 5x + 6 = 0?", options: ["1", "4", "–1", "24"], answer: 0, explanation: "D = b²–4ac = 25–24 = 1. D > 0 → two distinct real roots." },
    { q: "sin²θ + cos²θ = ?", options: ["0", "2", "1", "sin 2θ"], answer: 2, explanation: "Fundamental Pythagorean identity: sin²θ + cos²θ = 1." },
    { q: "The quadratic formula is x = ?", options: ["(b ± √(b²–4ac))/2a", "(–b ± √(b²–4ac))/2a", "(–b ± √(b²+4ac))/2a", "(–b ± √(4ac–b²))/2a"], answer: 1, explanation: "x = (–b ± √(b²–4ac)) / 2a solves any quadratic equation." },
    { q: "tan 45° = ?", options: ["0", "1/√2", "√3", "1"], answer: 3, explanation: "tan 45° = sin 45°/cos 45° = 1. Standard value to memorise." },
    { q: "If α and β are roots of ax²+bx+c=0, then α+β = ?", options: ["b/a", "–b/a", "c/a", "–c/a"], answer: 1, explanation: "By Vieta's formulas: sum of roots α+β = –b/a, product αβ = c/a." },
    { q: "Value of sin 30°?", options: ["0", "1", "√3/2", "1/2"], answer: 3, explanation: "sin 30° = 1/2. From the 30-60-90 special right triangle." },
    { q: "How many real roots does x² + 4 = 0 have?", options: ["0", "1", "2", "Infinite"], answer: 0, explanation: "D = 0–16 = –16 < 0 → no real roots, only complex roots." },
    { q: "cos 0° = ?", options: ["0", "1", "–1", "∞"], answer: 1, explanation: "cos 0° = 1. As angle → 0°, adjacent/hypotenuse → 1." },
    { q: "Double angle formula for sin 2A:", options: ["2 sin A", "sin A cos A", "2 sin A cos A", "cos²A – sin²A"], answer: 2, explanation: "sin 2A = 2 sinA cosA, from sin(A+A) = sinA cosA + cosA sinA." },
    { q: "If one root of x²–5x+k=0 is 2, what is k?", options: ["3", "4", "6", "10"], answer: 2, explanation: "Substituting x=2: 4–10+k=0 → k=6. Verify: (x–2)(x–3)=0 ✓" },
    { q: "Period of sin x:", options: ["π", "2π", "π/2", "4π"], answer: 1, explanation: "Sine and cosine have period 2π radians (360°) — one complete cycle." },
    { q: "Solve: 2x²–8=0. Values of x?", options: ["x = ±4", "x = ±2", "x = 2 only", "x = –2 only"], answer: 1, explanation: "2x²=8 → x²=4 → x=±2. Both +2 and –2 are solutions." }
  ]
};

// ── Answer Key ────────────────────────────────────────────────
const answerKey = {
  "What is photosynthesis?": {
    correct: "Photosynthesis is the process by which green plants use sunlight, water, and carbon dioxide to produce glucose and oxygen. The equation is: 6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂. It occurs in two stages: light reactions (thylakoid) and the Calvin cycle (stroma) inside chloroplasts.",
    keywords: ["plants", "sunlight", "light", "carbon dioxide", "CO₂", "water", "H₂O", "glucose", "oxygen", "chloroplast", "energy", "chlorophyll"]
  },
  "Explain Newton's second law of motion.": {
    correct: "Newton's second law states that the acceleration of an object is directly proportional to the net force and inversely proportional to its mass. The formula is F = ma (Force = mass × acceleration). A larger force produces greater acceleration; a larger mass results in less acceleration for the same force.",
    keywords: ["force", "mass", "acceleration", "F = ma", "proportional", "inversely", "net force", "newton"]
  },
  "What is an ionic bond?": {
    correct: "An ionic bond forms by the transfer of electrons from a metal to a non-metal, creating positively charged cations and negatively charged anions. The electrostatic attraction between these ions forms the bond. Example: NaCl — Na gives one electron to Cl, forming Na⁺ and Cl⁻.",
    keywords: ["transfer", "electrons", "metal", "non-metal", "cation", "anion", "positive", "negative", "electrostatic", "NaCl"]
  },
  "Explain the quadratic formula.": {
    correct: "The quadratic formula x = (–b ± √(b²–4ac)) / 2a finds roots of ax²+bx+c=0. The discriminant b²–4ac determines root types: positive = two real roots, zero = one repeated root, negative = no real roots.",
    keywords: ["formula", "roots", "quadratic", "discriminant", "b²", "4ac", "2a", "positive", "negative", "real"]
  }
};

// ── Routes ────────────────────────────────────────────────────

app.get("/api/subjects", (req, res) => {
  const subjects = Object.entries(studyMaterials).map(([key, val]) => ({
    id: key, label: val.label, icon: val.icon, color: val.color, topicCount: val.topics.length
  }));
  res.json({ success: true, subjects });
});

app.get("/api/subjects/:id", (req, res) => {
  const subject = studyMaterials[req.params.id];
  if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });
  res.json({ success: true, subject });
});

app.get("/api/topics/:id", (req, res) => {
  for (const subject of Object.values(studyMaterials)) {
    const topic = subject.topics.find(t => t.id === req.params.id);
    if (topic) return res.json({ success: true, topic });
  }
  res.status(404).json({ success: false, message: "Topic not found" });
});

app.post("/api/check-answer", (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer) return res.status(400).json({ success: false, message: "Question and answer required." });

  const reference = answerKey[question];
  if (!reference) {
    return res.json({ success: true, score: null, feedback: "Custom question: No reference answer available. Check with your teacher.", highlights: [], correctAnswer: "No reference answer for this question.", correctPoints: [], incorrectPoints: [] });
  }

  const { keywords, correct: correctAnswer } = reference;
  const foundKeywords = keywords.filter(kw => answer.toLowerCase().includes(kw.toLowerCase()));
  const missedKeywords = keywords.filter(kw => !answer.toLowerCase().includes(kw.toLowerCase()));
  const score = Math.round((foundKeywords.length / keywords.length) * 100);

  let feedback = score >= 80 ? "Excellent! Your answer covers the key concepts very well."
    : score >= 60 ? "Good attempt! You included many important points."
    : score >= 40 ? "Decent effort, but several key concepts are missing."
    : "Your answer needs improvement. Study the model answer below.";

  res.json({
    success: true, score, feedback, correctAnswer,
    correctPoints: foundKeywords.map(k => `✅ You mentioned: "${k}"`),
    incorrectPoints: missedKeywords.map(k => `❌ Missing: "${k}"`)
  });
});

app.get("/api/quiz", (req, res) => {
  const { subject, count } = req.query;
  const num = Math.min(parseInt(count) || 5, 20);
  if (!subject || !quizBank[subject]) return res.status(400).json({ success: false, message: "Invalid subject." });

  const shuffled = [...quizBank[subject]].sort(() => Math.random() - 0.5).slice(0, Math.min(num, quizBank[subject].length));
  const questions = shuffled.map((q, i) => ({ id: i, question: q.q, options: q.options }));

  res.json({ success: true, subject, count: questions.length, questions });
});

app.post("/api/quiz/submit", (req, res) => {
  const { subject, answers, questionTexts } = req.body;
  if (!subject || !answers || !quizBank[subject]) return res.status(400).json({ success: false, message: "Invalid submission." });

  const bank = quizBank[subject];
  let correct = 0;
  const results = answers.map((selected, i) => {
    const qText = questionTexts ? questionTexts[i] : null;
    const bankQ = qText ? bank.find(b => b.q === qText) : bank[i];
    if (!bankQ) return { question: qText || "?", selected, correct: 0, isCorrect: null, explanation: "Question not found.", options: [] };
    const isCorrect = selected === bankQ.answer;
    if (isCorrect) correct++;
    return { question: bankQ.q, selected, correct: bankQ.answer, isCorrect, explanation: bankQ.explanation, options: bankQ.options };
  });

  const score = Math.round((correct / answers.length) * 100);
  const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "F";

  res.json({ success: true, score, grade, correct, total: answers.length, results, message: score >= 70 ? "Great job! You passed!" : "Keep studying! Review the explanations." });
});

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => {
  console.log(`\n🎓 Smart Study Platform running at http://localhost:${PORT}\n`);
});
