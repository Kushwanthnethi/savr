// src/services/aiApi.js
import { categorizeExpense } from "./aiService";

// Mock: call local AI logic
export async function analyzeExpense(expense) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categorizeExpense(expense));
    }, 500); // fake delay
  });
}
