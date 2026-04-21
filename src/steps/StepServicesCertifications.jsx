import React, { useState } from 'react';
import { useForm } from '../context/FormContext';

// Matching the Figma service categories exactly
const SERVICE_CATEGORIES = [
  {
    name: 'Emergency & Critical Care',
    services: [
      'Emergency Department',
      'Neonatal Intensive Care Services',
      'Pediatric Intensive Care Services',
      'Pediatric Intensive Care Services (PICU)',
    ],
  },
  {
    name: 'Cardiac Services',
    services: ['Cardiac Catheterization Laboratory', 'Open Heart'],
  },
  {
    name: 'Diagnostic Services',
    services: ['Magnetic Resonance Imaging (MRI)', 'Diagnostic Radioisotope Facility', 'Lithotripsy'],
  },
  {
    name: 'Rehabilitation Services',
    services: ['Physical Rehabilitation Services', 'Physical Therapy', 'Occupational Therapy', 'Speech/Language Therapy', 'Audiology'],
  },
];

const STANDARDS_OPTIONS = ['Emergency Department', 'Inpatient Acute Care', 'General Anesthesiology Location', 'Diagnostic Services', 'Therapy Services'];

const ALL_TABS = ['All Services', 'Clinical', 'Surgical', 'Diagnostic', 'Rehabilitation', 'Specialty'];

export default function StepServicesCertifications({ errors, clearError }) {
  const { formData, updateField } = useForm();

  const selectedServices = formData.certifications || [];
  const selectedStandards = formData.selectedStandards || [];
  const strokeExpiry = formData.strokeExpiry || '';
  const dateOfApplication = formData.dateOfApplication || '';
  const thrombolyticDates = formData.thrombolyticDates || '';
  const thrombectomyDates = formData.thrombectomyDates || '';
  const otherServices = formData.otherServicesList || [];
  const showOtherInput = formData.showOtherServiceInput || false;
  const otherServiceText = formData.otherServiceText || '';
  const [activeTab, setActiveTab] = useState('All Services');
  const [searchQuery, setSearchQuery] = useState('');

  function toggleService(svc) {
    const updated = selectedServices.includes(svc)
      ? selectedServices.filter((s) => s !== svc)
      : [...selectedServices, svc];
    updateField({ certifications: updated });
    clearError('certifications');
  }

  function toggleStandard(std) {
    const updated = selectedStandards.includes(std)
      ? selectedStandards.filter((s) => s !== std)
      : [...selectedStandards, std];
    updateField({ selectedStandards: updated });
  }

  function removeStandard(std) {
    updateField({ selectedStandards: selectedStandards.filter((s) => s !== std) });
  }

  function addOtherService() {
    if (!otherServiceText.trim()) return;
    updateField({
      otherServicesList: [...otherServices, otherServiceText.trim()],
      otherServiceText: '',
      showOtherServiceInput: false,
    });
  }

  // Filter services by search
  function getFilteredCategories() {
    if (!searchQuery) return SERVICE_CATEGORIES;
    const q = searchQuery.toLowerCase();
    return SERVICE_CATEGORIES.map((cat) => ({
      ...cat,
      services: cat.services.filter((s) => s.toLowerCase().includes(q)),
    })).filter((cat) => cat.services.length > 0);
  }

  const filtered = getFilteredCategories();

  return (
    <div>
      <h2 className="section-title">Services &amp; Certifications</h2>

      {/* ── Service Offering section ───────────────────────────── */}
      <div style={{ marginBottom: '8px' }}>
        <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '12px' }}>
          Primary Site Service offering
        </p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', borderBottom: '1px solid #e5e7eb', marginBottom: '12px', overflowX: 'auto' }}>
          {ALL_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 14px',
                fontSize: '13px',
                fontWeight: activeTab === tab ? '600' : '400',
                color: activeTab === tab ? '#1b2a5e' : '#6b7280',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab ? '2px solid #1b2a5e' : '2px solid transparent',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                fontFamily: "'Source Sans 3', sans-serif",
                marginBottom: '-1px',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '16px' }}>
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', paddingRight: '36px' }}
          />
          <svg
            width="14" height="14" viewBox="0 0 14 14" fill="none"
            style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          >
            <circle cx="6" cy="6" r="5" stroke="#9ca3af" strokeWidth="1.4" />
            <path d="M10 10l2.5 2.5" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>

        {errors.certifications && (
          <p className="field-error" role="alert" style={{ marginBottom: '12px' }}>
            {errors.certifications}
          </p>
        )}

        {/* Service grid — two columns of categories */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid #e5e7eb', borderRadius: '6px', overflow: 'hidden', marginBottom: '12px' }}>
          {filtered.map((cat) => (
            <div
              key={cat.name}
              style={{ padding: '14px 16px', borderRight: '1px solid #e5e7eb', borderBottom: '1px solid #e5e7eb' }}
            >
              <p style={{ fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                {cat.name}
              </p>
              {cat.services.map((svc) => (
                <label
                  key={svc}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '7px', fontSize: '13px', color: '#374151', cursor: 'pointer', lineHeight: '1.4' }}
                >
                  <input
                    type="checkbox"
                    checked={selectedServices.includes(svc)}
                    onChange={() => toggleService(svc)}
                    style={{ width: '13px', height: '13px', accentColor: '#1b2a5e', marginTop: '2px', flexShrink: 0, cursor: 'pointer' }}
                  />
                  {svc}
                </label>
              ))}
            </div>
          ))}
        </div>

        {/* Add Other Service */}
        {!showOtherInput && (
          <button
            type="button"
            className="add-block-btn"
            onClick={() => updateField({ showOtherServiceInput: true })}
            style={{ marginBottom: '16px' }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6.5" stroke="#2563eb" />
              <path d="M7 4v6M4 7h6" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            + Add Other Service
          </button>
        )}

        {showOtherInput && (
          <div style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '6px' }}>Other Service</p>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="text"
                value={otherServiceText}
                onChange={(e) => updateField({ otherServiceText: e.target.value })}
                placeholder="Specify other service"
                style={{ flex: 1 }}
                autoFocus
              />
              <button
                type="button"
                onClick={addOtherService}
                style={{ background: 'none', border: 'none', color: '#dc2626', fontSize: '18px', cursor: 'pointer', padding: '0 4px', lineHeight: 1 }}
                aria-label="Confirm other service"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Added other services tags */}
        {otherServices.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
            {otherServices.map((s, i) => (
              <span
                key={i}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#eff6ff', color: '#1d4ed8', fontSize: '12px', padding: '3px 10px', borderRadius: '12px', border: '1px solid #bfdbfe' }}
              >
                {s}
                <button
                  type="button"
                  onClick={() => updateField({ otherServicesList: otherServices.filter((_, idx) => idx !== i) })}
                  style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: 0, lineHeight: 1, fontSize: '14px' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <hr className="divider" />

      {/* ── Standards to Apply ────────────────────────────────── */}
      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Standards to Apply</p>
        <select
          value=""
          onChange={(e) => { if (e.target.value) toggleStandard(e.target.value); }}
          style={{ marginBottom: '10px' }}
        >
          <option value="">Select Standard(s)</option>
          {STANDARDS_OPTIONS.map((s) => (
            <option key={s} value={s} disabled={selectedStandards.includes(s)}>{s}</option>
          ))}
        </select>

        {selectedStandards.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {selectedStandards.map((std) => (
              <span
                key={std}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#eff6ff', color: '#1d4ed8', fontSize: '12px', padding: '3px 10px', borderRadius: '12px', border: '1px solid #bfdbfe' }}
              >
                {std}
                <button
                  type="button"
                  onClick={() => removeStandard(std)}
                  style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: 0, lineHeight: 1, fontSize: '14px' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Date Fields ───────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
        <div className="field-group">
          <label htmlFor="strokeExpiry" style={{ fontSize: '13px', color: '#374151', fontWeight: '500' }}>
            Expiration Date of Current Stroke Certification
          </label>
          <input
            id="strokeExpiry"
            type="date"
            value={strokeExpiry}
            onChange={(e) => updateField({ strokeExpiry: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="dateOfApplication" style={{ fontSize: '13px', color: '#374151', fontWeight: '500' }}>
            Date of Application
          </label>
          <input
            id="dateOfApplication"
            type="date"
            value={dateOfApplication}
            onChange={(e) => updateField({ dateOfApplication: e.target.value })}
          />
        </div>
      </div>

      <div className="field-group" style={{ marginBottom: '16px' }}>
        <label htmlFor="thrombolyticDates" style={{ fontSize: '13px', color: '#374151', fontWeight: '500' }}>
          Dates of last twenty-five thrombolytic administrations
        </label>
        <input
          id="thrombolyticDates"
          type="text"
          value={thrombolyticDates}
          onChange={(e) => updateField({ thrombolyticDates: e.target.value })}
          placeholder="mm/dd/yyyy, mm/dd/yyyy (comma separated)"
        />
      </div>

      <div className="field-group">
        <label htmlFor="thrombectomyDates" style={{ fontSize: '13px', color: '#374151', fontWeight: '500' }}>
          Dates of last fifteen thrombectomies
        </label>
        <input
          id="thrombectomyDates"
          type="text"
          value={thrombectomyDates}
          onChange={(e) => updateField({ thrombectomyDates: e.target.value })}
          placeholder="mm/dd/yyyy, mm/dd/yyyy (comma separated)"
        />
      </div>
    </div>
  );
}
