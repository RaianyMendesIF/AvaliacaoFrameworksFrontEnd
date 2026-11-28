export async function fetchQuickMetrics() {
 
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    activeStudents: 4820,
    activeClasses: 142,
    approvalRate: 87.4,
  };
}

export async function fetchDropoutHistory() {
  // Simula consulta pesada/agregação histórica (3 segundos)
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return [
    { semester: '2024.1', enrolled: 4510, dropouts: 315, rate: '6.9%' },
    { semester: '2024.2', enrolled: 4630, dropouts: 287, rate: '6.2%' },
    { semester: '2025.1', enrolled: 4700, dropouts: 244, rate: '5.2%' },
    { semester: '2025.2', enrolled: 4780, dropouts: 210, rate: '4.4%' },
    { semester: '2026.1', enrolled: 4820, dropouts: 183, rate: '3.8%' },
  ];
}