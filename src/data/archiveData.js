export const INITIAL_ARCHIVED_ITEMS = [
  {
    id: "arch-1",
    question: "How does Lenz's Law relate to the conservation of energy in electromagnetic induction?",
    answer: "Lenz's law states that the direction of induced current is always such that it opposes the change in magnetic flux producing it. If the induced current were to assist the change, mechanical work would not be required to move a magnet towards a coil, creating electrical energy without consuming mechanical energy, which violates the Law of Conservation of Energy. Thus, mechanical work done against the opposing magnetic force is transformed directly into electrical energy (and subsequently dissipated as Joule heat).",
    subject: "Physics",
    unit: "Unit 4: Electromagnetic Induction and AC",
    lesson: "Electromagnetic Induction",
    savedAt: "2026-03-12T10:30:00.000Z",
    isStarred: true,
    citations: [
      {
        id: "cite-1-1",
        citeNum: 1,
        source: "NCERT Class 12 Physics Vol 1",
        chapter: "Chapter 6: Electromagnetic Induction",
        page: 210,
        section: "6.4 Lenz's Law and Conservation of Energy",
        quote: "The polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produces it.",
        confidence: "Verified (98%)"
      },
      {
        id: "cite-1-2",
        citeNum: 2,
        source: "NCERT Class 12 Physics Vol 1",
        chapter: "Chapter 6: Electromagnetic Induction",
        page: 212,
        section: "6.5 Motional Electromotive Force",
        quote: "The mechanical work done in moving the conductor against the magnetic Lorentz force is converted into electrical energy.",
        confidence: "Verified (95%)"
      }
    ]
  },
  {
    id: "arch-2",
    question: "Derive the integrated rate equation for a first order chemical reaction.",
    answer: "For a general first order reaction R -> P, the differential rate equation is given by:\n-d[R]/dt = k[R]\nRearranging: d[R]/[R] = -k dt\nIntegrating both sides: ln[R] = -kt + I\nAt time t = 0, [R] = [R]0, giving I = ln[R]0.\nSubstituting back: ln[R] = -kt + ln[R]0\nln([R]0 / [R]) = kt\nTherefore: k = (2.303 / t) * log10([R]0 / [R]).\nThe half-life t_1/2 is given by t_1/2 = 0.693 / k, independent of initial concentration.",
    subject: "Chemistry",
    unit: "Unit 3: Chemical Kinetics",
    lesson: "Integrated Rate Laws",
    savedAt: "2026-03-10T14:15:00.000Z",
    isStarred: false,
    citations: [
      {
        id: "cite-2-1",
        citeNum: 1,
        source: "NCERT Class 12 Chemistry Part 1",
        chapter: "Chapter 4: Chemical Kinetics",
        page: 104,
        section: "4.3 Integrated Rate Equations",
        quote: "Integrated rate equations are convenient to determine the rate constant k from concentration values measured at different times.",
        confidence: "Verified (99%)"
      }
    ]
  },
  {
    id: "arch-3",
    question: "Explain the working principle and structure of the Lac Operon in E. coli.",
    answer: "The Lac Operon is a transcriptionally regulated polycistronic structural gene complex consisting of a regulatory gene (i gene), a promoter (p), an operator (o), and three structural genes (z, y, and a).\n1. In the absence of inducer (lactose), the repressor protein synthesized by the i gene binds to the operator region, preventing RNA polymerase from transcribing the operon.\n2. When lactose (allolactose) is present, it acts as an inducer and binds to the repressor, inactivating it by conformational change.\n3. RNA polymerase can now bind to the promoter and transcribe lacZ (beta-galactosidase), lacY (permease), and lacA (transacetylase).",
    subject: "Biology",
    unit: "Unit 6: Genetics and Evolution",
    lesson: "Molecular Basis of Inheritance",
    savedAt: "2026-03-08T09:45:00.000Z",
    isStarred: true,
    citations: [
      {
        id: "cite-3-1",
        citeNum: 1,
        source: "NCERT Class 12 Biology",
        chapter: "Chapter 6: Molecular Basis of Inheritance",
        page: 116,
        section: "6.8 Regulation of Gene Expression",
        quote: "Regulation of lac operon by repressor is referred to as negative regulation. Lactose is the substrate for the enzyme beta-galactosidase and it also regulates switching on and off of the operon.",
        confidence: "Verified (97%)"
      }
    ]
  },
  {
    id: "arch-4",
    question: "What is the geometric interpretation of the scalar triple product [a b c]?",
    answer: "The scalar triple product of three vectors a, b, and c is defined as a · (b × c). Geometrically, its absolute value |a · (b × c)| represents the volume of the parallelepiped formed by the vectors a, b, and c as co-terminus edges.\nIf [a b c] = 0, the volume of the parallelepiped is zero, meaning the three vectors are coplanar. The sign of the scalar triple product is positive if the vectors form a right-handed triad and negative if they form a left-handed triad.",
    subject: "Mathematics",
    unit: "Unit 4: Vectors and 3D Geometry",
    lesson: "Vector Algebra",
    savedAt: "2026-03-05T16:20:00.000Z",
    isStarred: false,
    citations: [
      {
        id: "cite-4-1",
        citeNum: 1,
        source: "NCERT Class 12 Mathematics Part 2",
        chapter: "Chapter 10: Vector Algebra",
        page: 450,
        section: "10.7 Scalar Triple Product",
        quote: "The volume of the parallelepiped whose three coterminous edges are represented by vectors a, b, c is given by |a · (b × c)|.",
        confidence: "Verified (96%)"
      }
    ]
  },
  {
    id: "arch-5",
    question: "What is the difference between SN1 and SN2 reaction mechanisms in alkyl halides?",
    answer: "1. Kinetics & Order: SN1 is unimolecular (first order) where rate depends only on alkyl halide concentration. SN2 is bimolecular (second order) depending on both substrate and nucleophile concentrations.\n2. Intermediate: SN1 proceeds via a planar carbocation intermediate in two steps, leading to partial or complete racemization. SN2 proceeds through a single-step concerted transition state with Walden inversion (inversion of configuration).\n3. Substrate Reactivity: SN1 order is 3° > 2° > 1° (governed by carbocation stability). SN2 order is 1° > 2° > 3° (governed by steric hindrance).\n4. Solvents: SN1 is favored by polar protic solvents (H2O, alcohol); SN2 is favored by polar aprotic solvents (acetone, DMSO).",
    subject: "Chemistry",
    unit: "Unit 6: Haloalkanes and Haloarenes",
    lesson: "Nucleophilic Substitution Reactions",
    savedAt: "2026-03-01T11:10:00.000Z",
    isStarred: true,
    citations: [
      {
        id: "cite-5-1",
        citeNum: 1,
        source: "NCERT Class 12 Chemistry Part 2",
        chapter: "Chapter 10: Haloalkanes and Haloarenes",
        page: 300,
        section: "10.4 Reactions of Haloalkanes",
        quote: "Tertiary alkyl halides react by SN1 mechanism through the formation of a stable carbocation, while primary halides favor SN2.",
        confidence: "Verified (99%)"
      }
    ]
  },
  {
    id: "arch-6",
    question: "How do Binary Search and Linear Search compare in worst-case time complexity?",
    answer: "Linear Search sequentially scans elements from start to end, taking O(n) comparisons in the worst case on an array of n items.\nBinary Search repeatedly halves a sorted search interval by comparing the target with the middle element, achieving O(log n) worst-case time complexity.\nPrerequisite: Binary Search strictly requires the input array to be sorted.",
    subject: "Computer Science",
    unit: "Unit 1: Algorithmic Strategies",
    lesson: "Searching & Complexity Analysis",
    savedAt: "2026-02-26T15:40:00.000Z",
    isStarred: true,
    citations: [
      {
        id: "cite-6-1",
        citeNum: 1,
        source: "Class 12 Computer Science Textbook",
        chapter: "Unit 1: Problem Solving Techniques",
        page: 32,
        section: "4.3 Big-O Notation and Time Complexity",
        quote: "Big-O notation, denoted as O(n), is used to describe the upper bound of an algorithm's running time in the worst-case scenario.",
        confidence: "Verified (97%)"
      }
    ]
  },
  {
    id: "arch-7",
    question: "If a metallic wire of resistance R is stretched to double its length, what happens to its resistance?",
    answer: "Since the wire's volume (V = A · L) remains constant during stretching, doubling the length (L' = 2L) halves the cross-sectional area (A' = A / 2).\nResistivity ρ is an intrinsic material property and remains constant at fixed temperature.\nUsing R = ρ · (L / A), the new resistance is R' = ρ · (2L) / (A / 2) = 4 · ρ · (L / A) = 4R.",
    subject: "Science 10th",
    unit: "Chapter 12: Electricity",
    lesson: "Ohm's Law & Resistivity",
    savedAt: "2026-02-21T13:05:00.000Z",
    isStarred: false,
    citations: [
      {
        id: "cite-7-1",
        citeNum: 1,
        source: "NCERT Class 10 Science",
        chapter: "Chapter 12: Electricity",
        page: 205,
        section: "12.5 Factors on which Resistance Depends",
        quote: "The resistance of a uniform metallic conductor is directly proportional to its length (l) and inversely proportional to the area of cross-section (A).",
        confidence: "Verified (98%)"
      }
    ]
  }
];

const STORAGE_KEY = "edurag_archived_items_v1";

export function loadArchivedItems() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Failed to read archived items from localStorage:", e);
  }
  return INITIAL_ARCHIVED_ITEMS;
}

export function saveArchivedItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn("Failed to persist archived items to localStorage:", e);
  }
}
