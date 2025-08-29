import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterBar = ({ 
  searchTerm, 
  onSearchChange, 
  selectedGradeLevel, 
  onGradeLevelChange,
  onClearFilters,
  gradeLevels,
  employeeCount,
  totalCount
}) => {
  const gradeLevelOptions = [
    { value: '', label: 'All Grade Levels' },
    ...gradeLevels?.map(level => ({ 
      value: level.id, 
      label: `LVL${level.id}` 
    })) || []
  ];

  const hasActiveFilters = searchTerm || selectedGradeLevel;

  return (
    <div className="bg-card rounded-lg border border-border p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 flex-1">
          {/* Search Input */}
          <div className="flex-1 sm:max-w-xs">
            <Input
              type="search"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="w-full"
            />
          </div>

          {/* Grade Level Filter */}
          <div className="sm:w-48">
            <Select
              options={gradeLevelOptions}
              value={selectedGradeLevel}
              onChange={onGradeLevelChange}
              placeholder="Filter by grade"
              className="border border-border rounded-md"
            />
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              className="sm:w-auto"
            >
              Clear
            </Button>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} />
            <span>
              {employeeCount === totalCount 
                ? `${totalCount} employees`
                : `${employeeCount} of ${totalCount} employees`
              }
            </span>
          </div>
        </div>
      </div>
      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          
          {searchTerm && (
            <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
              <Icon name="Search" size={12} />
              <span>"{searchTerm}"</span>
              <button
                onClick={() => onSearchChange('')}
                className="hover:bg-primary/20 rounded-sm p-0.5 ml-1"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {selectedGradeLevel && (
            <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-sm">
              <Icon name="GraduationCap" size={12} />
              <span>LVL{selectedGradeLevel}</span>
              <button
                onClick={() => onGradeLevelChange('')}
                className="hover:bg-accent/20 rounded-sm p-0.5 ml-1"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;