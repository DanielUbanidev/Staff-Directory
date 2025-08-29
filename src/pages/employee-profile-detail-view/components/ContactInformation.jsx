import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactInformation = ({ employee }) => {
  const handleAddressClick = () => {
    const addressQuery = encodeURIComponent(`${employee?.address}, ${employee?.state}, ${employee?.country}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${addressQuery}`, '_blank');
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Contact" size={20} className="text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Contact Information</h2>
      </div>
      <div className="space-y-4">
        {/* Full Name */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="User" size={18} className="text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground mb-1">Full Name</p>
            <p className="text-sm text-muted-foreground">{employee?.name || 'Not specified'}</p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="MapPin" size={18} className="text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground mb-1">Address</p>
            <button
              onClick={handleAddressClick}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
            >
              <div>{employee?.address || 'Not specified'}</div>
              <div>{employee?.state || 'Not specified'}, {employee?.country || 'Not specified'}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInformation;