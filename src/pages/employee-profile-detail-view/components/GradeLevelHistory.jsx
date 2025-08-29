import React from 'react';
import { getGradeLevelColorClasses } from '../../../utils/gradeLevelColors.jsx';

const GradeLevelHistory = ({ gradeHistory = [] }) => {
  // Sort history by effectiveDate descending to get the latest grade
  const sortedHistory = [...gradeHistory].sort(
    (a, b) => new Date(b.effectiveDate) - new Date(a.effectiveDate)
  );
  const currentGradeEntry = sortedHistory[0];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="border-b border-border pb-4 mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Grade Level History
        </h3>
        <p className="text-sm text-muted-foreground">
          Track employee grade level changes and progression over time
        </p>
      </div>

      {/* Current Grade Level */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-md font-medium text-foreground">Current Grade Level</h4>
          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getGradeLevelColorClasses(currentGradeEntry?.grade)}`}>
            {currentGradeEntry?.grade || 'Unknown'}
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          Effective since: {currentGradeEntry?.effectiveDate || 'N/A'}
        </div>
      </div>

      {/* Grade History Timeline */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-foreground mb-4">Grade Level Progression</h4>
        {sortedHistory.map((entry, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
            {/* Grade Badge */}
            <div className={`px-2 py-1 rounded text-xs font-medium border ${getGradeLevelColorClasses(entry?.grade)}`}>
              {entry?.grade}
            </div>
            {/* Entry Details */}
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{entry?.reason}</span>
                <span className="text-xs text-muted-foreground">{entry?.effectiveDate}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Assigned by:</span> {entry?.assignedBy}
              </div>
              {entry?.notes && (
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">Notes:</span> {entry?.notes}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GradeLevelHistory;