// src/services/aiService.js
export function categorizeExpense(expense) {
  const text = expense.description.toLowerCase();

  if (text.includes("uber") || text.includes("ola") || text.includes("bus") || text.includes("train")) {
    return { category: "Transport", suggestion: "Try using a monthly pass to save money." };
  }
  if (text.includes("pizza") || text.includes("burger") || text.includes("kfc") || text.includes("dominos")) {
    return { category: "Food", suggestion: "Consider cooking at home 3x a week to cut costs." };
  }
  if (text.includes("movie") || text.includes("netflix") || text.includes("prime")) {
    return { category: "Entertainment", suggestion: "Switch to a family subscription plan to save." };
  }

  return { category: "Other", suggestion: "No specific suggestion available." };
}
