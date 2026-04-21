import React from 'react';

const STEPS = [
  'DNV Quote Request',
  'Facility Details',
  'Leadership Contacts',
  'Site Information',
  'Services & Certifications',
  'Review & Submit',
];

export default function ProgressBar({ currentStep }) {
  return (
    <div style={{ marginBottom: '8px' }}>
      {/* Segmented line bar — exact Figma match */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '6px' }}>
        {STEPS.map((_, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              height: '4px',
              borderRadius: '2px',
              backgroundColor: idx <= currentStep ? '#1b2a5e' : '#d1d5db',
              transition: 'background-color 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Step labels */}
      <div style={{ display: 'flex' }}>
        {STEPS.map((label, idx) => {
          const isActive = idx === currentStep;
          const isDone = idx < currentStep;
          return (
            <div
              key={label}
              style={{
                flex: 1,
                fontSize: '10px',
                textAlign: 'center',
                color: isActive ? '#1b2a5e' : isDone ? '#1b2a5e' : '#9ca3af',
                fontWeight: isActive ? '600' : '400',
                borderBottom: isActive ? '2px solid #2563eb' : '2px solid transparent',
                paddingBottom: '2px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                paddingLeft: '2px',
                paddingRight: '2px',
              }}
              aria-current={isActive ? 'step' : undefined}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
