// src/components/Suggestions.jsx
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Suggestions({ expenses }) {
  if (!expenses || expenses.length === 0) {
    return <p className="text-gray-500">No expenses to analyze yet.</p>;
  }

  // Collect AI suggestions
  const suggestions = expenses.map((e) => ({
    id: e.id,
    description: e.description,
    suggestion: e.aiMeta?.suggestion || "No suggestion",
  }));

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-3">💡 AI Suggestions</h2>
      <div className="grid gap-4">
        {suggestions.map((s) => (
          <Card key={s.id} className="shadow-md rounded-2xl">
            <CardContent className="p-4">
              <p className="font-semibold">{s.description}</p>
              <p className="text-sm text-gray-600">{s.suggestion}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
