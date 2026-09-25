// Math symbols and LaTeX replacement utility for clean educational typography
export const cleanMathText = (str) => {
  if (!str) return "";
  let res = str;
  res = res.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1 / $2)");
  res = res
    .replace(/\\mathcal\{E\}/g, "ℰ")
    .replace(/\\mathcal\{O\}/g, "𝒪")
    .replace(/\\Phi_B/g, "Φ_B")
    .replace(/\\Phi/g, "Φ")
    .replace(/\\varepsilon_0/g, "ε₀")
    .replace(/\\pi/g, "π")
    .replace(/\\theta/g, "θ")
    .replace(/\\mu_0/g, "μ₀")
    .replace(/\\mu/g, "μ")
    .replace(/\\lambda/g, "λ")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\vec\{([^}]+)\}/g, "$1")
    .replace(/\\cdot/g, "·")
    .replace(/\\times/g, "×")
    .replace(/\\pm/g, "±")
    .replace(/\\approx/g, "≈")
    .replace(/\\implies/g, "⟹")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\log_\{10\}/g, "log₁₀")
    .replace(/\\log_10/g, "log₁₀")
    .replace(/\\log/g, "log")
    .replace(/\\sin/g, "sin")
    .replace(/\\cos/g, "cos")
    .replace(/\\tan/g, "tan")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\sqrt/g, "√")
    .replace(/\\xrightarrow\[(.*?)\]\{(.*?)\}/g, " ──[$2]──> ")
    .replace(/\\xrightarrow\{(.*?)\}/g, " ──[$1]──> ")
    .replace(/\\/g, "");
  return res;
};
