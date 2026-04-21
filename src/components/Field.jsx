import React from 'react';

/**
 * A labelled form field wrapper.
 *
 * Props:
 *   label      - string
 *   required   - boolean
 *   error      - string | undefined
 *   children   - the actual <input>, <select>, etc.
 *   htmlFor    - id of the input (for the label's for attribute)
 *   hint       - optional small hint text below label
 */
export default function Field({ label, required, error, children, htmlFor, hint }) {
  return (
    <div className="field-group">
      <label htmlFor={htmlFor}>
        {label}
        {required && <span className="required" aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <p style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px', marginTop: '-2px' }}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="field-error" role="alert">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="5.5" stroke="#dc2626" />
            <path d="M6 3.5v3M6 8h.01" stroke="#dc2626" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}
