export const evaluateFormula = (value, data) => {
  if (!value || value[0] !== "=") return value;

  try {
    let formula = value.slice(1);

    formula = formula.replace(/[A-Z][0-9]+/g, (cell) => {
      const col = cell.charCodeAt(0) - 65;
      const row = parseInt(cell.slice(1)) - 1;
      return Number(data[`${row}-${col}`] || 0);
    });

    return eval(formula);
  } catch {
    return "ERROR";
  }
};
