import React from 'react';
import { StackRecommendation } from '../types';

interface Props {
  recommendations: StackRecommendation;
  darkMode: boolean;
}

export function RecommendationCard({ recommendations, darkMode }: Props) {
  const renderSection = (title: string, items?: string[]) => {
    if (!items?.length) return null;

    return (
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-medium text-white mb-3">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1.5 bg-white/10 text-gray-200 rounded-lg text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">
        {recommendations.description}
      </p>
      {renderSection('Frontend Framework', recommendations.frontend)}
      {renderSection('Backend Technology', recommendations.backend)}
      {renderSection('Database', recommendations.database)}
      {renderSection('Additional Tools', recommendations.tools)}
    </div>
  );
}