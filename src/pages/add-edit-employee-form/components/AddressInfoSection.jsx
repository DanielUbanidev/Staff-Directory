import React, { useState, useEffect } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const AddressInfoSection = ({ 
  formData, 
  errors, 
  onChange 
}) => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);
  const [isLoadingStates, setIsLoadingStates] = useState(false);

  // Mock country data - in real app, this would come from world cities API
  const mockCountries = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' },
    { value: 'IN', label: 'India' },
    { value: 'JP', label: 'Japan' },
    { value: 'BR', label: 'Brazil' },
    { value: 'MX', label: 'Mexico' }
  ];

  const mockStates = {
    'US': [
      { value: 'AL', label: 'Alabama' },
      { value: 'AK', label: 'Alaska' },
      { value: 'AZ', label: 'Arizona' },
      { value: 'AR', label: 'Arkansas' },
      { value: 'CA', label: 'California' },
      { value: 'CO', label: 'Colorado' },
      { value: 'CT', label: 'Connecticut' },
      { value: 'DE', label: 'Delaware' },
      { value: 'FL', label: 'Florida' },
      { value: 'GA', label: 'Georgia' },
      { value: 'HI', label: 'Hawaii' },
      { value: 'ID', label: 'Idaho' },
      { value: 'IL', label: 'Illinois' },
      { value: 'IN', label: 'Indiana' },
      { value: 'IA', label: 'Iowa' },
      { value: 'KS', label: 'Kansas' },
      { value: 'KY', label: 'Kentucky' },
      { value: 'LA', label: 'Louisiana' },
      { value: 'ME', label: 'Maine' },
      { value: 'MD', label: 'Maryland' },
      { value: 'MA', label: 'Massachusetts' },
      { value: 'MI', label: 'Michigan' },
      { value: 'MN', label: 'Minnesota' },
      { value: 'MS', label: 'Mississippi' },
      { value: 'MO', label: 'Missouri' },
      { value: 'MT', label: 'Montana' },
      { value: 'NE', label: 'Nebraska' },
      { value: 'NV', label: 'Nevada' },
      { value: 'NH', label: 'New Hampshire' },
      { value: 'NJ', label: 'New Jersey' },
      { value: 'NM', label: 'New Mexico' },
      { value: 'NY', label: 'New York' },
      { value: 'NC', label: 'North Carolina' },
      { value: 'ND', label: 'North Dakota' },
      { value: 'OH', label: 'Ohio' },
      { value: 'OK', label: 'Oklahoma' },
      { value: 'OR', label: 'Oregon' },
      { value: 'PA', label: 'Pennsylvania' },
      { value: 'RI', label: 'Rhode Island' },
      { value: 'SC', label: 'South Carolina' },
      { value: 'SD', label: 'South Dakota' },
      { value: 'TN', label: 'Tennessee' },
      { value: 'TX', label: 'Texas' },
      { value: 'UT', label: 'Utah' },
      { value: 'VT', label: 'Vermont' },
      { value: 'VA', label: 'Virginia' },
      { value: 'WA', label: 'Washington' },
      { value: 'WV', label: 'West Virginia' },
      { value: 'WI', label: 'Wisconsin' },
      { value: 'WY', label: 'Wyoming' }
    ],
    'CA': [
      { value: 'AB', label: 'Alberta' },
      { value: 'BC', label: 'British Columbia' },
      { value: 'MB', label: 'Manitoba' },
      { value: 'NB', label: 'New Brunswick' },
      { value: 'NL', label: 'Newfoundland and Labrador' },
      { value: 'NS', label: 'Nova Scotia' },
      { value: 'ON', label: 'Ontario' },
      { value: 'PE', label: 'Prince Edward Island' },
      { value: 'QC', label: 'Quebec' },
      { value: 'SK', label: 'Saskatchewan' }
    ],
    'UK': [
      { value: 'ENG', label: 'England' },
      { value: 'SCT', label: 'Scotland' },
      { value: 'WLS', label: 'Wales' },
      { value: 'NIR', label: 'Northern Ireland' }
    ]
  };

  useEffect(() => {
    // Simulate API call for countries
    setIsLoadingCountries(true);
    setTimeout(() => {
      setCountries(mockCountries);
      setIsLoadingCountries(false);
    }, 500);
  }, []);

  useEffect(() => {
    if (formData?.country) {
      setIsLoadingStates(true);
      setTimeout(() => {
        setStates(mockStates?.[formData?.country] || []);
        setIsLoadingStates(false);
        // Clear state if country changed
        if (formData?.state && !mockStates?.[formData?.country]?.find(s => s?.value === formData?.state)) {
          onChange('state', '');
        }
      }, 300);
    } else {
      setStates([]);
    }
  }, [formData?.country]);

  const handleSelectChange = (field) => (value) => {
    onChange(field, value);
  };

  const handleInputChange = (field) => (e) => {
    onChange(field, e?.target?.value);
  };

  return (
    <div className="space-y-6 col-span-2">
      <div className="border-b border-border pb-4">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Address Information
        </h3>
        <p className="text-sm text-muted-foreground">
          Employee's residential address details
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Street Address"
          type="text"
          placeholder="123 Main Street"
          value={formData?.streetAddress || ''}
          onChange={handleInputChange('streetAddress')}
          error={errors?.streetAddress}
          className="w-full"
        />

        <Input
          label="Apartment/Unit"
          type="text"
          placeholder="Apt 4B"
          value={formData?.apartment || ''}
          onChange={handleInputChange('apartment')}
          error={errors?.apartment}
          className="w-full"
        />

        <Input
          label="City"
          type="text"
          placeholder="New York"
          value={formData?.city || ''}
          onChange={handleInputChange('city')}
          error={errors?.city}
          required
          className="w-full"
        />

        <Select
          label="Country"
          placeholder="Select country"
          options={countries}
          value={formData?.country || ''}
          onChange={handleSelectChange('country')}
          error={errors?.country}
          required
          loading={isLoadingCountries}
          searchable
          className="w-full"
        />

        <Select
          label="State/Province"
          placeholder="Select state"
          options={states}
          value={formData?.state || ''}
          onChange={handleSelectChange('state')}
          error={errors?.state}
          required={formData?.country && states?.length > 0}
          loading={isLoadingStates}
          disabled={!formData?.country || states?.length === 0}
          searchable
          className="w-full"
        />

        <Input
          label="ZIP/Postal Code"
          type="text"
          placeholder="10001"
          value={formData?.zipCode || ''}
          onChange={handleInputChange('zipCode')}
          error={errors?.zipCode}
          required
          className="w-full"
        />
      </div>
    </div>
  );
};

export default AddressInfoSection;