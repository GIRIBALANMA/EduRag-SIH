import React, { useState, useEffect } from "react";
import SideNav from "./components/Navigation/SideNav.jsx";
import TopHeader from "./components/Navigation/TopHeader.jsx";
import SupportModal from "./components/Navigation/SupportModal.jsx";
import ChatCanvas from "./components/Chat/ChatCanvas.jsx";
import SourceRail from "./components/Sources/SourceRail.jsx";
import LibraryPage from "./components/Library/LibraryPage.jsx";
import ArchivePage from "./components/Library/ArchivePage.jsx";
import KnowledgeExtractorPage from "./components/Library/KnowledgeExtractorPage.jsx";
import AddSubjectModal from "./components/Subject/AddSubjectModal.jsx";
import SettingsModal from "./components/Settings/SettingsModal.jsx";
import RagQueryTester from "./components/Chat/RagQueryTester.jsx";
import PyqModal from "./components/Chat/PyqModal.jsx";
import QuizModal from "./components/Chat/QuizModal.jsx";
import { USER_PROFILE } from "./data/mockData";
import { queryVectorStore } from "./data/ragRetriever";
import { useCourseState } from "./hooks/useCourseState.js";

export default function App() {
  const [activeTab, setActiveTab] = useState("active-course"); // "active-course" | "library" | "extractor" | "archive"
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isGraphViewOpen, setIsGraphViewOpen] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  // Responsive Drawers & Grounded Sources Sidebar
  const [isSourceRailOpen, setIsSourceRailOpen] = useState(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isMobileSourceRailOpen, setIsMobileSourceRailOpen] = useState(false);

  // High School Modals
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isRagTesterOpen, setIsRagTesterOpen] = useState(false);
  const [isPyqsOpen, setIsPyqsOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // RAG Engine State
  const [selectedRagModel, setSelectedRagModel] = useState("qwen2.5:3b");
  const [isSentenceDesignerEnabled, setIsSentenceDesignerEnabled] = useState(true);

  const {
    courses,
    setCourses,
    setCurrentCourseId,
    currentCourse,
    handleAddCourse,
    handleImportExtractorRecord
  } = useCourseState();

  // Dark Mode Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Handle Q&A Submission with Vector Retrieval and Pedagogical Principles
  const handleSendMessage = (text, aiMode = "cbse") => {
    const userMsg = {
      id: `m-user-${Date.now()}`,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      text: text,
    };

    setCourses((prevCourses) =>
      prevCourses.map((c) => {
        if (c.id === currentCourse.id) {
          return { ...c, messages: [...c.messages, userMsg] };
        }
        return c;
      })
    );

    setIsLoadingAi(true);

    // Vector retrieval query
    const matches = queryVectorStore(text, 3, currentCourse.sources, {
      courseId: currentCourse.courseId || null,
      unitId: currentCourse.unitId || null
    });

    let citations = [];
    let newSources = [];

    if (matches && matches.length > 0) {
      matches.forEach((chunk, index) => {
        const citeNum = index + 1;
        const rawPage = String(chunk.page_start || chunk.page || 47).replace(/^pg\.?\s*/i, "");
        const sourceObj = {
          id: chunk.id || `s-${Date.now()}-${index}`,
          citationNum: citeNum,
          page: `Page ${rawPage}`,
          book: currentCourse.textbook || "NCERT Textbook",
          chapter: chunk.chapter || "Chapter 1",
          author: "NCERT Editorial Board",
          confidence: chunk.confidence || (index === 0 ? "high" : index === 1 ? "high" : "partial"),
          verified: true,
          similarityScore: chunk.relevanceScore || (0.96 - index * 0.03),
          excerpt: chunk.excerpt || chunk.answerText || chunk.summary || chunk.text || "",
          fullText: chunk.fullText || chunk.text || chunk.summary || ""
        };
        newSources.push(sourceObj);
        citations.push({ id: citeNum, sourceId: sourceObj.id, page: rawPage });
      });
    }

    // High School Direct Answers & Fallbacks grounded in 4-Pillar Pedagogical Framework
    setTimeout(() => {
      let aiText = "";
      const queryLower = text.toLowerCase();

      // Case 0: Student requested "High-Yield Formulas & Equations Sheet"
      if (
        queryLower.includes("formula") ||
        queryLower.includes("formulas") ||
        queryLower.includes("equation") ||
        queryLower.includes("cheat-sheet") ||
        queryLower.includes("cheat sheet") ||
        queryLower.includes("laws")
      ) {
        if (currentCourse.code.includes("PHY") || queryLower.includes("physics")) {
          aiText = `### 📐 High-Yield NCERT Formulas & Equations: Physics (Class 12th)\nHere is the curated formula cheat-sheet grounded in your **NCERT Physics Class XII** syllabus: [1]\n\n1. **Coulomb's Electrostatic Force**:\n$$F = (1 / 4πε₀) · (|q₁ · q₂| / r²)$$\nForce between two stationary point charges in vacuum ($k = 1/(4πε₀) = 8.99 × 10⁹\\text{ N·m²/C²}$). [1]\n\n2. **Gauss's Law for Infinitely Long Charged Wire**:\n$$E = \\frac{λ}{2πε₀r}$$\nElectric field $E$ at distance $r$ from an infinite wire with linear charge density $λ$. [2]\n\n3. **Faraday-Lenz Law of EMI**:\n$$ℰ = -N · \\frac{dΦ_B}{dt} = -N · \\frac{d(B · A · \\cos θ)}{dt}$$\nInduced electromotive force opposing the rate of change of magnetic flux through $N$ turns. [3]\n\n4. **Lens Maker's Formula (Ray Optics)**:\n$$\\frac{1}{f} = (μ - 1) \\left( \\frac{1}{R₁} - \\frac{1}{R₂} \\right)$$\nRelates focal length $f$ with refractive index $μ$ and radii of curvature $R₁, R₂$. [1]\n\n5. **Transformer Turns & Voltage Ratio**:\n$$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k$$\nVoltage, turn count, and current relation in ideal step-up/step-down transformer. [2]\n\n💡 Board Exam Tip: In CBSE numericals, always convert all quantities to standard SI units ($r$ in meters, $q$ in Coulombs) and follow Cartesian sign convention strictly for focal length and radii!`;
          citations = [
            { id: 1, sourceId: "phy-src-1", page: "10" },
            { id: 2, sourceId: "phy-src-2", page: "35" },
            { id: 3, sourceId: "phy-src-3", page: "208" }
          ];
        } else if (currentCourse.code.includes("CHEM") || queryLower.includes("chem")) {
          aiText = `### 🧪 High-Yield NCERT Formulas & Equations: Chemistry (Class 12th)\nHere is the curated formula cheat-sheet grounded in **NCERT Chemistry Class XII**: [1]\n\n1. **Nernst Equation (at 298 K)**:\n$$E_{\\text{cell}} = E°_{\\text{cell}} - \\frac{0.0591}{n} \\log_{10}\\left( \\frac{[\\text{Anode}]}{[\\text{Cathode}]} \\right)$$\nCalculates cell potential at $298\\text{ K}$ under non-standard conditions. [1]\n\n2. **Arrhenius Rate Equation (Chemical Kinetics)**:\n$$\\log_{10}\\left(\\frac{k₂}{k₁}\\right) = \\frac{E_a}{2.303R} \\left( \\frac{T₂ - T₁}{T₁ · T₂} \\right)$$\nTemperature dependence of reaction rate constant $k$ and activation energy $E_a$. [2]\n\n3. **Raoult's Law (Solutions)**:\n$$P_{\\text{total}} = P°_A · x_A + P°_B · x_B$$\nTotal vapor pressure of a binary ideal solution of volatile liquids. [1]\n\n4. **Kohlrausch's Law of Independent Migration**:\n$$Λ°_m = ν₊ · λ°₊ + ν₋ · λ°₋$$\nLimiting molar conductivity of an electrolyte at infinite dilution. [2]\n\n5. **Depression in Freezing Point (Colligative Property)**:\n$$ΔT_f = i · K_f · m = i · K_f · \\frac{w_B \\times 1000}{M_B \\times w_A}$$\nCalculates molecular mass of solute using cryoscopic constant $K_f$ and Van 't Hoff factor $i$. [3]\n\n💡 Board Exam Tip: Always express temperature $T$ in Kelvin ($\\text{K} = °\\text{C} + 273.15$) and remember that pure solid electrodes $[M(s)] = 1$ in reaction quotients!`;
          citations = [
            { id: 1, sourceId: "chem-src-1", page: "70" },
            { id: 2, sourceId: "chem-src-2", page: "112" },
            { id: 3, sourceId: "chem-src-3", page: "45" }
          ];
        } else if (currentCourse.code.includes("MATH") || queryLower.includes("math")) {
          aiText = `### 📐 High-Yield NCERT Formulas & Theorems: Mathematics (Class 12th)\nHere is the curated formula cheat-sheet grounded in **NCERT Mathematics Class XII**: [1]\n\n1. **Integration by Parts (ILATE Rule)**:\n$$\\int u · v \\, dx = u \\int v \\, dx - \\int \\left( \\frac{du}{dx} \\int v \\, dx \\right) dx$$\nPriority: Inverse Trig (I) > Logarithmic (L) > Algebraic (A) > Trigonometric (T) > Exponential (E). [1]\n\n2. **Shortest Distance between 2 Skew Lines (3D Space)**:\n$$d = \\frac{| (\\vec{a}₂ - \\vec{a}₁) · (\\vec{b}₁ \\times \\vec{b}₂) |}{| \\vec{b}₁ \\times \\vec{b}₂ |}$$\nGuaranteed 5-Mark CBSE question for lines $\\vec{r} = \\vec{a}₁ + λ\\vec{b}₁$ and $\\vec{r} = \\vec{a}₂ + μ\\vec{b}₂$. [2]\n\n3. **Bayes' Theorem (Conditional Probability)**:\n$$P(E_i | A) = \\frac{P(E_i) · P(A | E_i)}{\\sum_{j=1}^n P(E_j) · P(A | E_j)}$$\nStandard formula for calculating posterior probability across partition events. [3]\n\n4. **Vector Cross Product & Area of Triangle**:\n$$\\text{Area} = \\frac{1}{2} | \\vec{a} \\times \\vec{b} | \\quad \\text{and} \\quad |\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin θ$$\nVector product magnitude and geometric area between vectors in 3D. [1]\n\n💡 Board Exam Tip: Never omit the constant of integration $+ C$ in indefinite integrals, and always evaluate the cross product $\\vec{b}₁ \\times \\vec{b}₂$ with a $3\\times3$ matrix determinant!`;
          citations = [
            { id: 1, sourceId: "math-src-1", page: "330" },
            { id: 2, sourceId: "math-src-2", page: "475" },
            { id: 3, sourceId: "math-src-3", page: "542" }
          ];
        } else if (currentCourse.code.includes("BIO") || queryLower.includes("bio")) {
          aiText = `### 🧬 High-Yield NCERT Formulas & Equations: Biology (Class 12th)\nHere is the curated formula sheet grounded in **NCERT Biology Class XII**: [1]\n\n1. **Hardy-Weinberg Equilibrium Principle**:\n$$p² + 2pq + q² = 1 \\quad \\text{and} \\quad p + q = 1$$\nAllele frequencies ($p, q$) and genotype frequencies ($p², 2pq, q²$) remain constant across generations in absence of evolutionary forces. [1]\n\n2. **Exponential Population Growth Equation**:\n$$\\frac{dN}{dt} = (b - d)N = rN \\quad \\implies \\quad N_t = N₀ · e^{rt}$$\nPopulation growth under unlimited resources with intrinsic rate of natural increase $r$. [2]\n\n3. **Logistic Population Growth (Verhulst-Pearl)**:\n$$\\frac{dN}{dt} = rN \\left( \\frac{K - N}{K} \\right)$$\nRealistic sigmoid growth curve incorporating environmental carrying capacity $K$. [3]\n\n💡 Board Exam Tip: In Genetics numericals, $p$ is dominant allele frequency while $p²$ is homozygous dominant individual frequency—never confuse alleles with individuals!`;
          citations = [
            { id: 1, sourceId: "bio-src-1", page: "137" },
            { id: 2, sourceId: "bio-src-2", page: "230" },
            { id: 3, sourceId: "bio-src-3", page: "231" }
          ];
        } else if (currentCourse.grade === "10" || queryLower.includes("10th")) {
          aiText = `### 📐 High-Yield NCERT Formulas: Class 10th (Science & Maths)\nHere is the high-yield formula cheat-sheet grounded in **NCERT Class 10**: [1]\n\n1. **Ohm's Law & Resistance**:\n$$V = I · R \\quad \\text{and} \\quad R = ρ · \\left( \\frac{L}{A} \\right)$$\nPotential difference $V$, current $I$, resistance $R$, and resistivity $ρ$. [1]\n\n2. **Mirror & Lens Formulas**:\n$$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u} \\text{ (Mirror)} \\quad | \\quad \\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} \\text{ (Lens)} \\quad | \\quad m = -\\frac{v}{u} = \\frac{h'}{h}$$\nFocal length, object distance, image distance, and magnification. [2]\n\n3. **Quadratic Equation Roots (Sridharacharya Formula)**:\n$$x = \\frac{-b \\pm \\sqrt{b² - 4ac}}{2a} \\quad \\text{where } D = b² - 4ac$$\nNature of roots: $D > 0$ (2 real distinct), $D = 0$ (2 real equal), $D < 0$ (no real roots). [3]\n\n💡 Board Exam Tip: For concave mirrors and convex lenses, always assign correct negative/positive signs to $u$, $v$, and $f$ before calculating!`;
          citations = [
            { id: 1, sourceId: "sci-src-1", page: "200" },
            { id: 2, sourceId: "sci-src-2", page: "165" },
            { id: 3, sourceId: "math10-src-1", page: "85" }
          ];
        } else {
          aiText = `### 📐 High-Yield NCERT Formulas & Equations: ${currentCourse.title}\nHere is the curated formula cheat-sheet grounded in **${currentCourse.title}** (${currentCourse.textbook}): [1]\n\n1. **Governing Equation & Formula**:\n$$${currentCourse.code.includes("CS") ? "T(n) = \\mathcal{O}(\\log_2 n) \\quad \\text{(Binary Search)}" : "F = m · a"}$$\nStandard syllabus formula for board examinations. [1]\n\n2. **Key Mathematical Relationship**:\n$$${currentCourse.code.includes("CS") ? "\\text{Index} = \\lfloor (low + high) / 2 \\rfloor" : "P = \\frac{W}{t} = V · I"}$$\nDirect application for numerical calculations and board questions. [2]\n\n💡 Board Exam Tip: Write the governing formula first with clear parameter definitions for guaranteed step marks in board exams!`;
          citations = [
            { id: 1, sourceId: "gen-src-1", page: "42" },
            { id: 2, sourceId: "gen-src-2", page: "43" }
          ];
        }
      }
      // Case 1: Student requested "Explain Simpler (ELI10)"
      else if (queryLower.includes("simple terms") || queryLower.includes("real-life analogy") || aiMode === "eli10") {
        if (queryLower.includes("lenz") || queryLower.includes("electromagnetic") || currentCourse.code.includes("PHY")) {
          aiText = "### 🐣 Everyday Analogy: The Stubborn Door (Lenz's Law)\nImagine pushing a heavy revolving door. The harder and faster you push, the more resistance and drag you feel pushing back against your hands. [1]\n\n$$\\text{Nature's Rule: Nature hates sudden changes in magnetic flux}$$\n\n### Why it happens in 3 Simple Points:\n1. **Pushing Magnet Towards Coil**: The coil creates a magnetic shield (North pole) that pushes right back to stop your magnet.\n2. **Pulling Magnet Away**: The coil suddenly switches its magnetic face (South pole) to pull the magnet back and stop it from leaving!\n3. **Energy Rule**: The muscle energy you spend pushing against that magnetic resistance gets converted into electricity (current in the wire). [2]\n\n💡 Board Exam Tip: In CBSE 1-Mark reasoning questions, always remember: Lenz's Law acts like inertia for magnetic flux—it resists whatever you are trying to change!";
          citations = [{ id: 1, sourceId: "phy-src-1", page: "210" }, { id: 2, sourceId: "phy-src-2", page: "211" }];
        } else if (queryLower.includes("aldol") || currentCourse.code.includes("CHEM")) {
          aiText = "### 🐣 Everyday Analogy: The Molecular Handshake (Aldol Condensation)\nThink of two identical puzzle pieces. One piece gets its handle activated by a base ($\\text{OH}^-$), making it stick to the second piece to form a single double-sized molecule. [1]\n\n$$\\text{Aldol} = \\text{Aldehyde (-CHO) + Alcohol (-OH)}$$\n\n### Simple 3-Step Flow:\n1. **Activation**: Base steals a proton from the carbon next to carbonyl ($\\alpha$-carbon).\n2. **Joining**: Activated molecule connects with the carbon of the next molecule.\n3. **Heating**: Heating kicks out a water molecule ($\\text{H}_2\\text{O}$) to form a stable double bond (But-2-enal). [2]\n\n💡 Board Exam Tip: An aldehyde without $\\alpha$-hydrogen (like Formaldehyde $\\text{HCHO}$ or Benzaldehyde) **cannot** undergo Aldol condensation—it gives Cannizzaro reaction instead!";
          citations = [{ id: 1, sourceId: "chem-src-1", page: "365" }, { id: 2, sourceId: "chem-src-2", page: "366" }];
        } else {
          aiText = `### 🐣 Intuitive Conceptual Summary\nLet's break down this concept from **${currentCourse.textbook}** in plain English:\n\n1. **The Big Idea**: Every physical system seeks minimum energy and maximum stability. [1]\n2. **How to Remember**: Connect the formula directly to everyday observations.\n\n💡 Board Exam Tip: In your answers, always write the core textbook definition first before elaborating. [2]`;
        }
      }
      // Case 2: Student requested "Step-by-Step Derivation / Proof"
      else if (queryLower.includes("derivation") || queryLower.includes("proof") || queryLower.includes("derive")) {
        if (queryLower.includes("lens maker") || (currentCourse.code.includes("PHY") && queryLower.includes("lens"))) {
          aiText = "### Lens Maker's Formula Derivation (5 Marks CBSE Guaranteed)\nConsider a thin double convex lens of refractive index $\\mu_2$ placed in a medium of refractive index $\\mu_1$. [1]\n\n$$\\frac{1}{f} = \\left(\\frac{\\mu_2}{\\mu_1} - 1\\right) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)$$\n\n### Step-by-Step Mathematical Proof:\n1. **Refraction at 1st Surface (Radius $R_1$)**:\n$$\\frac{\\mu_2}{v_1} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R_1} \\quad \\text{--- (Eq. 1)}$$\n2. **Refraction at 2nd Surface (Radius $R_2$)** with virtual object at $v_1$:\n$$\\frac{\\mu_1}{v} - \\frac{\\mu_2}{v_1} = \\frac{\\mu_1 - \\mu_2}{R_2} = -\\frac{\\mu_2 - \\mu_1}{R_2} \\quad \\text{--- (Eq. 2)}$$\n3. **Adding Eq. 1 and Eq. 2**:\n$$\\mu_1 \\left( \\frac{1}{v} - \\frac{1}{u} \\right) = (\\mu_2 - \\mu_1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)$$\n4. Using Thin Lens formula $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ and dividing by $\\mu_1$: [2]\n$$\\frac{1}{f} = (\\mu - 1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right)$$\n\n💡 Board Exam Tip: In 5-Mark derivations, 1 mark is strictly awarded for the ray diagram showing $R_1$ and $R_2$ signs under standard Cartesian sign convention!";
          citations = [{ id: 1, sourceId: "phy-src-1", page: "326" }, { id: 2, sourceId: "phy-src-3", page: "328" }];
        } else if (queryLower.includes("gauss") || queryLower.includes("wire")) {
          aiText = "### Electric Field of an Infinitely Long Charged Wire (Gauss's Law)\nLet a straight wire have linear charge density $\\lambda = \\frac{q}{L}$. Consider a cylindrical Gaussian surface of radius $r$ and length $l$ coaxial with the wire. [1]\n\n$$E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$$\n\n### Step-by-Step Marking Scheme Breakdown:\n1. **Flux through End Caps**: $\\Phi_{\\text{caps}} = \\vec{E} \\cdot \\vec{A} = E A \\cos(90^\\circ) = 0$ (electric field is radially outward).\n2. **Flux through Curved Surface**: $\\Phi = E \\cdot (2\\pi r l) \\cos(0^\\circ) = E (2\\pi r l)$.\n3. **Enclosed Charge**: $q_{\\text{enc}} = \\lambda l$.\n4. **Applying Gauss's Law**: $\\Phi = \\frac{q_{\\text{enc}}}{\\varepsilon_0} \\implies E (2\\pi r l) = \\frac{\\lambda l}{\\varepsilon_0} \\implies E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$. [2]\n\n💡 Board Exam Tip: Clearly state that the electric flux through circular planar caps is zero because $\\vec{E} \\perp \\vec{dA}$.";
          citations = [{ id: 1, sourceId: "phy-src-1", page: "35" }, { id: 2, sourceId: "phy-src-2", page: "37" }];
        } else {
          aiText = `### Step-by-Step Mathematical Derivation\nBased on the NCERT syllabus in **${currentCourse.textbook}**:\n\n1. **Starting Principle**: State the governing fundamental theorem or law. [1]\n2. **Mathematical Formulation**: Set up boundary conditions and differential relations.\n3. **Final Result**: Substitute standard constants to arrive at the textbook proof. [2]\n\n💡 Board Exam Tip: Write all intermediate algebraic steps—CBSE examiners award partial step marks for correct formula substitution!`;
        }
      }
      // Case 3: Student requested "Solve 3M / 5M Board Numerical"
      else if (queryLower.includes("numerical") || queryLower.includes("solved board") || queryLower.includes("problem")) {
        if (currentCourse.code.includes("PHY")) {
          aiText = "### Solved 3-Mark CBSE Board Numerical (Electromagnetic Induction)\n**Question**: A square loop of side $10\\text{ cm}$ and resistance $0.5\\,\\Omega$ is placed vertically in the east-west plane. A uniform magnetic field of $0.10\\text{ T}$ is set up across the plane in the north-east direction. The magnetic field is decreased to zero in $0.70\\text{ s}$ at a steady rate. Find the induced emf and current. [1]\n\n### Step-by-Step Solution & Marking Scheme:\n1. **Area of Loop ($A$)**: $A = 0.1\\text{ m} \\times 0.1\\text{ m} = 10^{-2}\\text{ m}^2$ *(0.5 Mark)*.\n2. **Initial Flux ($\\Phi_1$)**: Angle between field and normal is $\\theta = 45^\\circ$:\n$$\\Phi_1 = B A \\cos(45^\\circ) = 0.10 \\times 10^{-2} \\times \\frac{1}{\\sqrt{2}} = 0.707 \\times 10^{-3}\\text{ Wb} \\quad \\text{(1 Mark)}$$\n3. **Induced EMF ($\\mathcal{E}$)**:\n$$\\mathcal{E} = \\frac{\\Delta\\Phi}{\\Delta t} = \\frac{0.707 \\times 10^{-3} - 0}{0.70} = 1.0 \\times 10^{-3}\\text{ V} = 1.0\\text{ mV} \\quad \\text{(1 Mark)}$$\n4. **Induced Current ($I$)**: $I = \\frac{\\mathcal{E}}{R} = \\frac{1.0\\text{ mV}}{0.5\\,\\Omega} = 2.0\\text{ mA}$ *(0.5 Mark)*. [2]\n\n💡 Board Exam Tip: Always write the final answer in standard SI units (mA or mV) in a highlighted box!";
          citations = [{ id: 1, sourceId: "phy-src-1", page: "215" }, { id: 2, sourceId: "phy-src-3", page: "216" }];
        } else if (currentCourse.code.includes("CHEM")) {
          aiText = "### Solved 3-Mark CBSE Board Numerical (Electrochemistry)\n**Question**: Calculate the emf of the cell at $298\\text{ K}$ for $\\text{Mg}(s) | \\text{Mg}^{2+}(0.001\\text{ M}) || \\text{Cu}^{2+}(0.0001\\text{ M}) | \\text{Cu}(s)$. Given: $E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\text{ V}$, $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$. [1]\n\n### Step-by-Step Solution & Marking Scheme:\n1. **Standard Cell Potential ($E^\\circ_{\\text{cell}}$)**:\n$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.34 - (-2.37) = 2.71\\text{ V} \\quad \\text{(1 Mark)}$$\n2. **Applying Nernst Equation** ($n=2$ electrons):\n$$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n} \\log_{10} \\left( \\frac{[\\text{Mg}^{2+}]}{[\\text{Cu}^{2+}]} \\right) \\quad \\text{(1 Mark)}$$\n3. **Calculation**:\n$$E_{\\text{cell}} = 2.71 - \\frac{0.0591}{2} \\log_{10} \\left( \\frac{10^{-3}}{10^{-4}} \\right) = 2.71 - 0.02955 \\log_{10}(10) = 2.71 - 0.02955 = 2.68\\text{ V} \\quad \\text{(1 Mark)}$$ [2]\n\n💡 Board Exam Tip: Remember that pure solids $[\\text{Mg}(s)]$ and $[\\text{Cu}(s)]$ have unit concentration $= 1$ and are omitted from the reaction quotient!";
          citations = [{ id: 1, sourceId: "chem-src-1", page: "72" }, { id: 2, sourceId: "chem-src-2", page: "73" }];
        } else {
          aiText = `### Solved Board Numerical Practice\nHere is a high-yield numerical problem from **${currentCourse.textbook}** with complete step-wise marks distribution. [1]\n\n1. **Formula Identification**: State the relevant governing equation.\n2. **Substitution with Units**: Plug in given quantities with SI units.\n3. **Final Result**: Calculate with precision.\n\n💡 Board Exam Tip: Never skip the formula step—CBSE allocates 1 full mark just for stating the formula! [2]`;
        }
      }
      // Case 4: Standard subject queries
      else if (queryLower.includes("lenz") || queryLower.includes("electromagnetic induction")) {
        aiText = "### Lenz's Law Statement\nAccording to **Lenz's Law**, the polarity of the induced electromotive force (emf) is such that it produces a current whose magnetic field opposes the change in magnetic flux that produces it. [1]\n\n$$\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$$\n\n### Conservation of Energy Breakdown\n1. When the North pole of a bar magnet is moved towards a closed coil, the induced current flows in an anticlockwise direction, making that face a **North pole** to repel the approaching magnet. [2]\n2. Mechanical work must be done against this repulsive force to move the magnet.\n3. This mechanical work is converted into electrical energy (induced current) and subsequently into thermal energy ($I^2Rt$).\n4. If the induced polarity attracted the magnet instead, the magnet would accelerate without any external work, creating energy from nothing and violating the **First Law of Thermodynamics**. Hence, Lenz's law is a direct consequence of the **Conservation of Energy**. [3]\n\n💡 Board Exam Tip: In CBSE 3-Mark questions, always draw the magnetic dipole direction and state that work done against repulsive magnetic force equals electrical energy.";
        if (citations.length === 0) {
          citations = [{ id: 1, sourceId: "phy-src-1", page: "210" }, { id: 2, sourceId: "phy-src-2", page: "211" }, { id: 3, sourceId: "phy-src-3", page: "212" }];
        }
      } else if (queryLower.includes("aldol")) {
        aiText = "### Aldol Condensation Reaction\nAldehydes and ketones having **at least one $\\alpha$-hydrogen** undergo condensation in the presence of dilute alkali (dil. $\\text{NaOH}$) to form $\\beta$-hydroxy aldehydes (aldol) or $\\beta$-hydroxy ketones (ketol). [1]\n\n$$\\text{2 CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3-\\text{CH(OH)}-\\text{CH}_2-\\text{CHO} \\xrightarrow{\\Delta, -\\text{H}_2\\text{O}} \\text{CH}_3-\\text{CH}=\\text{CH}-\\text{CHO}$$\n\n### Step-by-Step Mechanism\n1. **Enolate Ion Formation**: The base ($\\text{OH}^-$) removes an acidic $\\alpha$-hydrogen from acetaldehyde to form a resonance-stabilized enolate carbanion ($:\\text{CH}_2\\text{CHO}$). [2]\n2. **Nucleophilic Attack**: The enolate ion attacks the electrophilic carbonyl carbon of a second acetaldehyde molecule.\n3. **Protonation**: The alkoxide ion captures a proton from water to form 3-hydroxybutanal (Aldol).\n4. **Dehydration on Heating**: On heating with acid or base, it undergoes elimination of water to yield an $\\alpha,\\beta$-unsaturated aldehyde (**But-2-enal**). [3]\n\n💡 Board Exam Tip: In CBSE exams, always state the reagent condition 'dilute NaOH' and the presence of at least one $\\alpha$-hydrogen.";
        if (citations.length === 0) {
          citations = [{ id: 1, sourceId: "chem-src-1", page: "365" }, { id: 2, sourceId: "chem-src-2", page: "366" }, { id: 3, sourceId: "chem-src-3", page: "367" }];
        }
      } else if (queryLower.includes("parts") || queryLower.includes("ilate")) {
        aiText = "### Integration by Parts & ILATE Rule\nThe integral of the product of two differentiable functions $u(x)$ and $v(x)$ is evaluated as: [1]\n\n$$\\int u \\cdot v \\, dx = u \\int v \\, dx - \\int \\left( \\frac{du}{dx} \\int v \\, dx \\right) dx$$\n\n### Step-by-Step for $\\int x \\sin(x) \\, dx$\n1. Let $u = x$ (Algebraic) and $v = \\sin(x)$ (Trigonometric) according to **ILATE** priority.\n2. Differentiating $u$: $u' = 1$, and integrating $v$: $\\int \\sin(x) dx = -\\cos(x)$.\n3. Applying formula: [2]\n$$\\int x \\sin(x) dx = -x \\cos(x) + \\int \\cos(x) dx = -x \\cos(x) + \\sin(x) + C$$\n\n💡 Board Exam Tip: In CBSE 4-mark Calculus questions, always specify the ILATE priority order and never forget the integration constant $+ C$!";
        if (citations.length === 0) {
          citations = [{ id: 1, sourceId: "math-src-1", page: "330" }, { id: 2, sourceId: "math-src-2", page: "331" }, { id: 3, sourceId: "math-src-3", page: "332" }];
        }
      } else if (queryLower.includes("binary search")) {
        aiText = "### Binary Search Algorithm\nBinary search is an efficient search algorithm on a sorted list. It repeatedly divides the search interval into half: [1]\n\n$$T(n) = \\mathcal{O}(\\log_2 n)$$\n\n### Step-by-Step Working:\n1. Find middle element $mid = \\lfloor (low + high) / 2 \\rfloor$.\n2. If $key == A[mid]$, return index $mid$.\n3. If $key < A[mid]$, search left half: $high = mid - 1$.\n4. If $key > A[mid]$, search right half: $low = mid + 1$. [2]\n\n💡 Board Exam Tip: State the pre-requisite that the array **must be sorted** before applying binary search!";
      } else if (matches.length > 0) {
        aiText = `### Grounded NCERT Explanation\nBased on your course materials in **${currentCourse.textbook}**:\n\n${matches[0].summary || matches[0].text} [1]\n\n### Key Board Exam Points:\n1. **Core Law**: Matches direct syllabus requirements for Class 10-12.\n2. **Application**: Essential for conceptual 3-Mark and 5-Mark board questions. [2]\n\n💡 Board Exam Tip: Always highlight key terminology and underline standard NCERT keywords for maximum marks.`;
      } else {
        aiText = `### Concept Summary & NCERT Blueprint\nBased on indexed material in **${currentCourse.title}** (${currentCourse.textbook}), this concept is grounded in your board syllabus. You can review formulas or practice 10-year past year questions (PYQs) using the student mastery tools.\n\n💡 Board Exam Tip: Review NCERT Exemplar problems for this chapter to master both conceptual reasoning and board numericals.`;
      }

      const aiMsg = {
        id: `m-ai-${Date.now()}`,
        sender: "assistant",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        grounded: true,
        model: `${selectedRagModel} (${aiMode.toUpperCase()} Mode)`,
        text: aiText,
        citations: citations
      };

      setCourses((prevCourses) =>
        prevCourses.map((c) => {
          if (c.id === currentCourse.id) {
            const combinedSources = newSources.length > 0 ? newSources : c.sources;
            return {
              ...c,
              messages: [...c.messages, aiMsg],
              sources: combinedSources
            };
          }
          return c;
        })
      );

      setIsLoadingAi(false);
      if (citations.length > 0) {
        setActiveCitationId(citations[0].sourceId);
      }
    }, 500);
  };

  // Direct In-Stream Formula Sheet Generator in Study Room
  const handleOpenFormulasInChat = () => {
    setActiveTab("active-course");
    handleSendMessage(`Provide all high-yield NCERT formulas, equations, and laws for ${currentCourse?.title || "Physics"}`);
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden relative bg-[var(--background)] text-[var(--ink)] font-sans select-none">
      {/* 6. Persistent Left Navigation Rail */}
      <SideNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsMobileNavOpen(false);
        }}
        onOpenAddSubject={() => setIsAddSubjectOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        onOpenFormulas={handleOpenFormulasInChat}
        onOpenPyqs={() => setIsPyqsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        userProfile={USER_PROFILE}
      />

      {/* Main Workspace Frame (Offset by sidebar on desktop) */}
      <div className="flex-1 flex flex-col h-full ml-[var(--sidebar-width)] overflow-hidden">
        {/* 7. Top Header Control Bar */}
        <TopHeader
          currentCourse={currentCourse}
          courses={courses}
          onSelectCourse={(c) => setCurrentCourseId(c.id)}
          onToggleGraphView={() => setIsGraphViewOpen(!isGraphViewOpen)}
          isGraphViewOpen={isGraphViewOpen}
          onOpenRagTester={() => setIsRagTesterOpen(true)}
          onOpenFormulas={handleOpenFormulasInChat}
          onOpenPyqs={() => setIsPyqsOpen(true)}
          onOpenQuiz={() => setIsQuizOpen(true)}
          selectedRagModel={selectedRagModel}
          onSelectRagModel={setSelectedRagModel}
          isSentenceDesignerEnabled={isSentenceDesignerEnabled}
          onToggleSentenceDesigner={setIsSentenceDesignerEnabled}
          onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
          onToggleSourceRail={() => setIsSourceRailOpen(!isSourceRailOpen)}
          isSourceRailOpen={isSourceRailOpen}
          sourceCount={currentCourse?.sources?.length || 0}
        />

        {/* 2. Main Content Stage */}
        <main className="flex-1 flex mt-[var(--header-height)] h-[calc(100vh-var(--header-height))] overflow-hidden relative">
          {/* TAB 1: Course Workspace (ChatCanvas + SourceRail) */}
          {activeTab === "active-course" && (
            <div className="flex-1 flex h-full overflow-hidden relative">
              <ChatCanvas
                course={currentCourse}
                activeCitationId={activeCitationId}
                onSelectCitation={(id) => {
                  setActiveCitationId(id);
                  setIsSourceRailOpen(true);
                  setIsMobileSourceRailOpen(true);
                }}
                onSendMessage={handleSendMessage}
                isLoading={isLoadingAi}
                onToggleSourceRail={() => setIsSourceRailOpen(!isSourceRailOpen)}
                isSourceRailOpen={isSourceRailOpen}
                onOpenFormulas={handleOpenFormulasInChat}
                onOpenPyqs={() => setIsPyqsOpen(true)}
                onOpenQuiz={() => setIsQuizOpen(true)}
              />

              <SourceRail
                sources={currentCourse?.sources}
                activeCitationId={activeCitationId}
                onSelectCitation={(id) => setActiveCitationId(id)}
                isOpen={isSourceRailOpen}
                onToggleOpen={() => setIsSourceRailOpen(!isSourceRailOpen)}
                isMobileOpen={isMobileSourceRailOpen}
                onCloseMobile={() => setIsMobileSourceRailOpen(false)}
              />
            </div>
          )}

          {/* TAB 2: Knowledge Library Page */}
          {activeTab === "library" && (
            <LibraryPage
              courses={courses}
              onSelectCourse={(c) => setCurrentCourseId(c.id)}
              onOpenAddSubject={() => setIsAddSubjectOpen(true)}
              onNavigateToCourse={() => setActiveTab("active-course")}
              onNavigateToExtractor={() => setActiveTab("extractor")}
            />
          )}

          {/* TAB 3: Knowledge Base Extractor Page */}
          {activeTab === "extractor" && (
            <KnowledgeExtractorPage
              onImportToCourse={handleImportExtractorRecord}
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}

          {/* TAB 4: Archive Page */}
          {activeTab === "archive" && (
            <ArchivePage
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}
        </main>
      </div>

      {/* 36. Concept Knowledge Graph Overlay Modal */}
      {isGraphViewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-6 animate-entrance"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-xl text-indigo-500">
                  account_tree
                </span>
                <h3 className="font-heading font-bold text-base text-[var(--ink)]">
                  {currentCourse?.title} — Concept Knowledge Graph
                </h3>
              </div>
              <button
                onClick={() => setIsGraphViewOpen(false)}
                className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Knowledge Graph Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-heading text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">
                  ROOT NODE • NCERT Subject
                </div>
                <h4 className="font-heading font-bold text-sm text-[var(--ink)]">{currentCourse?.code}</h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  {currentCourse?.textbook}
                </p>
                <div className="pt-2 text-[10px] font-mono text-indigo-600">
                  Edge: contains {currentCourse?.chapters?.length || 8} Chapters
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-heading text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                  ACTIVE CHAPTER • High Yield
                </div>
                <h4 className="font-heading font-bold text-sm text-[var(--ink)]">
                  {currentCourse?.topic || "Core Concepts"}
                </h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  Grounded in Board Blueprint, Derivations, and NCERT Exemplar.
                </p>
                <div className="pt-2 text-[10px] font-mono text-emerald-600">
                  Edge: High Weightage (7–9 Marks)
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-heading text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase">
                  NCERT EVIDENCE LEAF
                </div>
                <h4 className="font-heading font-bold text-sm text-[var(--ink)]">Textbook Passages</h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  Grounded chunk similarity score: &gt; 94% (Strict Verification).
                </p>
                <div className="pt-2 text-[10px] font-mono text-amber-600">
                  Edge: verified-by NCERT Class 10-12
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[var(--border)]">
              <button
                onClick={() => setIsGraphViewOpen(false)}
                className="px-4 py-2 rounded-xl bg-[var(--surface-soft)] hover:bg-[var(--border)] text-xs font-heading font-semibold text-[var(--ink)] cursor-pointer"
              >
                Close Graph
              </button>
            </div>
          </div>
        </div>
      )}

      {/* High School Tools Modals */}
      <PyqModal
        isOpen={isPyqsOpen}
        onClose={() => setIsPyqsOpen(false)}
        currentSubject={currentCourse?.title}
      />

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        courseTitle={currentCourse?.title}
      />

      {/* Add Subject Modal */}
      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onAddCourse={(c) => {
          handleAddCourse(c);
          setActiveTab("active-course");
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Support Modal */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      {/* RAG Query Tester Modal */}
      <RagQueryTester
        isOpen={isRagTesterOpen}
        onClose={() => setIsRagTesterOpen(false)}
      />
    </div>
  );
}
