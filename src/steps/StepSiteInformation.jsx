import React, { useRef } from 'react';
import { useForm } from '../context/FormContext';

export default function StepSiteInformation({ errors, clearError }) {
  const { formData, updateField } = useForm();
  const fileInputRef = useRef(null);

  const locationType = formData.locationType || ''; // '' | 'single' | 'multiple'
  const uploadedFiles = formData.uploadedSiteFiles || [];
  const inputMethod = formData.siteInputMethod || ''; // '' | 'upload' | 'manual'

  function selectLocationType(type) {
    updateField({ locationType: type });
    clearError('locationType');
  }

  function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const fileList = files.map((f) => ({ name: f.name, size: formatSize(f.size), id: Date.now() + Math.random() }));
    updateField({ uploadedSiteFiles: [...uploadedFiles, ...fileList], siteInputMethod: 'upload' });
    e.target.value = '';
  }

  function removeFile(id) {
    updateField({ uploadedSiteFiles: uploadedFiles.filter((f) => f.id !== id) });
  }

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  const cardBase = {
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    padding: '14px 16px',
    cursor: 'pointer',
    flex: 1,
    transition: 'border-color 0.15s, background-color 0.15s',
  };

  const cardSelected = { ...cardBase, borderColor: '#1b2a5e', backgroundColor: '#eff6ff' };

  return (
    <div>
      <h2 className="section-title" style={{ marginBottom: '16px' }}>
        Do you have multiple sites or locations?
      </h2>

      {/* Single / Multiple selector cards */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <div
          role="button"
          tabIndex={0}
          style={locationType === 'single' ? cardSelected : cardBase}
          onClick={() => selectLocationType('single')}
          onKeyDown={(e) => e.key === 'Enter' && selectLocationType('single')}
          aria-pressed={locationType === 'single'}
        >
          <p style={{ fontWeight: '600', fontSize: '14px', color: '#111827', marginBottom: '4px' }}>Single Location</p>
          <p style={{ fontSize: '12px', color: '#6b7280' }}>We operate from one facility only</p>
        </div>

        <div
          role="button"
          tabIndex={0}
          style={locationType === 'multiple' ? cardSelected : cardBase}
          onClick={() => selectLocationType('multiple')}
          onKeyDown={(e) => e.key === 'Enter' && selectLocationType('multiple')}
          aria-pressed={locationType === 'multiple'}
        >
          <p style={{ fontWeight: '600', fontSize: '14px', color: '#111827', marginBottom: '4px' }}>Multiple Locations</p>
          <p style={{ fontSize: '12px', color: '#6b7280' }}>We have multiple facilities or practice locations</p>
        </div>
      </div>

      {errors.locationType && (
        <p className="field-error" role="alert" style={{ marginBottom: '16px' }}>
          Please select Single Location or Multiple Locations.
        </p>
      )}

      {/* CSV upload — shown when Multiple Locations is selected */}
      {locationType === 'multiple' && (
        <div>
          <h3 style={{ fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '12px' }}>
            How would you like to add your site information?
          </h3>

          {/* Method selector */}
          <div
            style={{
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              overflow: 'hidden',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                padding: '10px 16px',
                backgroundColor: inputMethod === 'upload' ? '#eff6ff' : '#f9fafb',
                borderBottom: '1px solid #e5e7eb',
                cursor: 'pointer',
              }}
              onClick={() => updateField({ siteInputMethod: 'upload' })}
            >
              <p style={{ fontWeight: '600', fontSize: '13px', color: '#1b2a5e' }}>Upload CSV / Excel</p>
              <p style={{ fontSize: '12px', color: '#6b7280' }}>Upload a spreadsheet with all site information</p>
            </div>
          </div>

          {/* Drop zone */}
          <div
            style={{
              border: '2px dashed #d1d5db',
              borderRadius: '8px',
              padding: '32px 24px',
              textAlign: 'center',
              backgroundColor: '#fafafa',
              marginBottom: '16px',
            }}
          >
            {/* Upload icon */}
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" style={{ margin: '0 auto 12px', display: 'block' }}>
              <path d="M18 8v14M12 14l6-6 6 6" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 26h24" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p style={{ fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '4px' }}>Upload Site Information</p>
            <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '16px' }}>
              Drag and drop your CSV or Excel file here, or click to select
            </p>

            <button
              type="button"
              className="btn btn--primary"
              style={{ marginBottom: '8px' }}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              Select File
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              style={{ display: 'none' }}
              onChange={handleFileSelect}
              multiple
            />

            <p style={{ marginTop: '8px' }}>
              <a
                href="#"
                style={{ fontSize: '12px', color: '#2563eb', textDecoration: 'underline' }}
                onClick={(e) => e.preventDefault()}
              >
                Download CSV Template
              </a>
            </p>
          </div>

          {/* Uploaded files list */}
          {uploadedFiles.length > 0 && (
            <div>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', marginBottom: '8px' }}>Uploaded</p>
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '5px',
                    marginBottom: '6px',
                    backgroundColor: '#fff',
                  }}
                >
                  {/* File icon */}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                    <rect x="2" y="1" width="10" height="14" rx="1.5" stroke="#2563eb" strokeWidth="1.2" />
                    <path d="M5 5h6M5 8h6M5 11h4" stroke="#2563eb" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                  <span style={{ flex: 1, fontSize: '13px', color: '#111827' }}>{file.name}</span>
                  <span style={{ fontSize: '11px', color: '#9ca3af' }}>{file.size}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(file.id)}
                    style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', padding: '0 4px', fontSize: '16px', lineHeight: 1 }}
                    aria-label={`Remove ${file.name}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
