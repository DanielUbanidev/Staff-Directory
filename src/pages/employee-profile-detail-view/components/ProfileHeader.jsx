import React from 'react';
import Icon from '../../../components/AppIcon';
import { getGradeLevelBadge } from '../../../utils/gradeLevelColors.jsx';

const ProfileHeader = ({ employee, onEdit, onChangeGrade }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        {/* Profile Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Profile Image */}
          <div className="relative">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {employee?.avatar ? (
                <Image 
                  src={employee?.avatar} 
                  alt={`${employee?.name} profile`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Icon name="User" size={48} className="text-muted-foreground" />
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-2 border-card flex items-center justify-center">
              <Icon name="CheckCircle" size={16} className="text-success-foreground" />
            </div>
          </div>

          {/* Basic Info */}
          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold text-foreground mb-2">{employee?.name}</h1>
            <p className="text-lg text-muted-foreground mb-3">{employee?.role}</p>
            <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Building2" size={16} />
                <span>{employee?.department}</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="MapPin" size={16} />
                <span>{employee?.country}</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-2">
              <Icon name="Award" size={14} className="text-current" />
              {getGradeLevelBadge(employee?.gradeLevel, employee?.gradeLevels || [])}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto lg:w-48">
          <button
            onClick={onEdit}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            <Icon name="Edit" size={16} />
            <span>Edit Profile</span>
          </button>
          

        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;