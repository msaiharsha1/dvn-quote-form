import React from 'react';
import { useForm } from '../context/FormContext';

// Exactly matching the Figma radio options
const FACILITY_TYPES = [
  'Short-Term Acute Care',
  'Long-Term Acute Care',
  'Critical Access',
  "Children's",
  'Free-Standing Psychiatric',
  'Other',
];

export default function StepFacilityDetails({ errors, clearError }) {
  const { formData, updateField } = useForm();

  function handleTypeSelect(value) {
    updateField({ facilityType: value });
    clearError('facilityType');
  }

  return (
    <div>
      <h2 className="section-title">Facility and Organization Type</h2>

      <div style={{ marginBottom: '8px' }}>
        <label style={{ fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '12px', display: 'block' }}>
          Facility Type <span style={{ color: '#dc2626' }}>*</span>
        </label>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {FACILITY_TYPES.map((type) => (
            <label
              key={type}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#111827',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="facilityType"
                value={type}
                checked={formData.facilityType === type}
                onChange={() => handleTypeSelect(type)}
                style={{ width: '16px', height: '16px', accentColor: '#1b2a5e', cursor: 'pointer', flexShrink: 0 }}
              />
              {type}
            </label>
          ))}
        </div>

        {errors.facilityType && (
          <p className="field-error" role="alert" style={{ marginTop: '10px' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <circle cx="6" cy="6" r="5.5" stroke="#dc2626" />
              <path d="M6 3.5v3M6 8h.01" stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            {errors.facilityType}
          </p>
        )}
      </div>
    </div>
  );
}
