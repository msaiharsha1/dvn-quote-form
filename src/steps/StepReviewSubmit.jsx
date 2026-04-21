import React, { useState } from 'react';
import { useForm } from '../context/FormContext';

// ── Collapsible accordion section ─────────────────────────────────────────────
function AccordionSection({ title, stepIndex, onEdit, children }) {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: '6px', marginBottom: '12px', overflow: 'hidden' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          backgroundColor: '#1b2a5e',
          cursor: 'pointer',
        }}
        onClick={() => setOpen((o) => !o)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: '400' }}>
            {open ? '∧' : '∨'}
          </span>
          <span style={{ color: '#fff', fontSize: '13px', fontWeight: '600' }}>{title}</span>
        </div>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onEdit(stepIndex); }}
          style={{
            background: 'none', border: 'none', color: '#93c5fd',
            fontSize: '12px', cursor: 'pointer', fontFamily: "'Source Sans 3', sans-serif",
            fontWeight: '500',
          }}
        >
          Edit
        </button>
      </div>

      {/* Body */}
      {open && (
        <div style={{ padding: '16px', fontSize: '13px', color: '#374151' }}>
          {children}
        </div>
      )}
    </div>
  );
}

// A simple label-value row
function Row({ label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '6px' }}>
      <span style={{ color: '#6b7280', fontSize: '12px' }}>{label}</span>
      <span style={{ color: '#111827', fontSize: '13px', fontWeight: '400', wordBreak: 'break-word' }}>{value}</span>
    </div>
  );
}

// Info box (for contacts, sites)
function InfoBox({ children }) {
  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '5px',
      padding: '10px 12px',
      marginBottom: '8px',
      fontSize: '13px',
      color: '#374151',
      lineHeight: '1.6',
    }}>
      {children}
    </div>
  );
}

// Chip tag
function Chip({ label }) {
  return (
    <span style={{
      display: 'inline-block',
      background: '#eff6ff', color: '#1d4ed8',
      fontSize: '11px', padding: '2px 10px',
      borderRadius: '10px', border: '1px solid #bfdbfe',
      marginRight: '5px', marginBottom: '5px',
    }}>
      {label}
    </span>
  );
}

export default function StepReviewSubmit({ errors, onJumpToStep }) {
  const { formData, updateField } = useForm();
  const contacts = formData.leadershipContacts || {};
  const billing = formData.invoicingBilling || {};
  const ceo = contacts.ceo || {};
  const doq = contacts.directorOfQuality || {};
  const inv = contacts.invoicingContact || {};

  return (
    <div>
      <h2 className="section-title">Review &amp; Submit</h2>
      <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '16px', fontStyle: 'italic' }}>
        Step 6 of 6
      </p>

      <p style={{ fontSize: '14px', fontWeight: '600', color: '#1b2a5e', marginBottom: '12px' }}>
        Hospital Information
      </p>

      {/* ── Basic Information ─────────────────────────────────── */}
      <AccordionSection title="Basic Information" stepIndex={0} onEdit={onJumpToStep}>
        <Row label="Legal Entity Name" value={formData.legalEntityName} />
        <Row label="d/b/a Name" value={formData.dbaSameAsLegal ? formData.legalEntityName : formData.dbaName} />
        <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '6px' }}>
          <span style={{ color: '#6b7280', fontSize: '12px' }}>Primary Contact</span>
          <InfoBox>
            <p style={{ fontWeight: '600' }}>{`${formData.primaryFirstName || ''} ${formData.primaryLastName || ''}`.trim() || '—'}</p>
            {formData.primaryTitle && <p>{formData.primaryTitle}</p>}
            {formData.primaryWorkPhone && <p>Work: {formData.primaryWorkPhone}{formData.primaryCellPhone ? ` | Cell: ${formData.primaryCellPhone}` : ''}</p>}
            {formData.primaryEmail && (
              <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Email: {formData.primaryEmail}
                {formData.emailVerified && (
                  <span style={{ fontSize: '11px', background: '#dcfce7', color: '#15803d', padding: '1px 8px', borderRadius: '10px', fontWeight: '600' }}>Verified</span>
                )}
              </p>
            )}
          </InfoBox>
        </div>
      </AccordionSection>

      {/* ── Facility Details ──────────────────────────────────── */}
      <AccordionSection title="Facility Details" stepIndex={1} onEdit={onJumpToStep}>
        <Row label="Facility Type" value={formData.facilityType ? `${formData.facilityType}${formData.numberOfBeds ? ` (with ${formData.numberOfBeds} Beds)` : ''}` : '—'} />
      </AccordionSection>

      {/* ── Leadership Contacts ───────────────────────────────── */}
      <AccordionSection title="Leadership Contacts" stepIndex={2} onEdit={onJumpToStep}>
        {ceo.firstName && (
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '6px' }}>
            <span style={{ color: '#6b7280', fontSize: '12px' }}>CEO</span>
            <InfoBox>
              <p>{`${ceo.firstName} ${ceo.lastName}`.trim()}</p>
              {ceo.phone && <p>Phone: {ceo.phone}</p>}
              {ceo.email && <p>Email: {ceo.email}</p>}
            </InfoBox>
          </div>
        )}
        {doq.firstName && (
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '6px' }}>
            <span style={{ color: '#6b7280', fontSize: '12px' }}>Director of Quality</span>
            <InfoBox>
              <p>{`${doq.firstName} ${doq.lastName}`.trim()}</p>
              {doq.phone && <p>Phone: {doq.phone}</p>}
              {doq.email && <p>Email: {doq.email}</p>}
            </InfoBox>
          </div>
        )}
        {inv.firstName && (
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '6px' }}>
            <span style={{ color: '#6b7280', fontSize: '12px' }}>Invoicing Contact</span>
            <InfoBox>
              <p>{`${inv.firstName} ${inv.lastName}`.trim()}</p>
              {inv.phone && <p>Phone: {inv.phone}</p>}
              {inv.email && <p>Email: {inv.email}</p>}
              {billing.streetAddress && (
                <p>Billing Address: {billing.streetAddress}, {billing.city}, {billing.state} {billing.zip}</p>
              )}
            </InfoBox>
          </div>
        )}
      </AccordionSection>

      {/* ── Site Information ──────────────────────────────────── */}
      <AccordionSection title="Site Information" stepIndex={3} onEdit={onJumpToStep}>
        <Row
          label="Site Configuration"
          value={
            formData.locationType === 'single' ? 'Single Location' :
            formData.locationType === 'multiple' ? `Multiple Locations (${(formData.uploadedSiteFiles || []).length} site${(formData.uploadedSiteFiles || []).length !== 1 ? 's' : ''})` : '—'
          }
        />
        <Row
          label="Input Method"
          value={
            formData.siteInputMethod === 'upload' ? 'File Upload' :
            formData.locationType === 'single' ? 'Single Location' : '—'
          }
        />
        {(formData.uploadedSiteFiles || []).map((file, i) => (
          <InfoBox key={file.id}>
            <p style={{ fontWeight: '600' }}>Uploaded File {i + 1}</p>
            <p>{file.name} ({file.size})</p>
          </InfoBox>
        ))}
      </AccordionSection>

      {/* ── Services & Certifications ─────────────────────────── */}
      <AccordionSection title="Services & Certifications" stepIndex={4} onEdit={onJumpToStep}>
        <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '8px' }}>
          <span style={{ color: '#6b7280', fontSize: '12px' }}>Services Provided</span>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {(formData.certifications || []).length > 0
              ? (formData.certifications || []).map((s) => <Chip key={s} label={s} />)
              : <span style={{ color: '#9ca3af', fontSize: '13px' }}>—</span>
            }
            {(formData.otherServicesList || []).map((s) => <Chip key={s} label={s} />)}
          </div>
        </div>
        {(formData.selectedStandards || []).length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: '8px', marginBottom: '8px' }}>
            <span style={{ color: '#6b7280', fontSize: '12px' }}>Standards to Apply</span>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {(formData.selectedStandards || []).map((s) => <Chip key={s} label={s} />)}
            </div>
          </div>
        )}
        {formData.dateOfApplication && <Row label="Date of Application" value={formData.dateOfApplication} />}
        {formData.strokeExpiry && <Row label="Stroke Cert. Expiry" value={formData.strokeExpiry} />}
        {formData.thrombolyticDates && <Row label="Thrombolytic Dates" value={formData.thrombolyticDates} />}
        {formData.thrombectomyDates && <Row label="Thrombectomy Dates" value={formData.thrombectomyDates} />}
      </AccordionSection>

      {/* ── Ready to Submit ───────────────────────────────────── */}
      <div style={{
        border: '1px solid #e5e7eb', borderRadius: '6px', padding: '20px',
        marginTop: '20px', backgroundColor: '#fafafa',
      }}>
        <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
          Ready to Submit?
        </p>

        <div className="checkbox-row" style={{ alignItems: 'flex-start', marginBottom: '12px' }}>
          <input
            id="agreeToTerms"
            type="checkbox"
            checked={formData.agreeToTerms || false}
            onChange={(e) => updateField({ agreeToTerms: e.target.checked })}
            style={{ marginTop: '2px' }}
          />
          <label htmlFor="agreeToTerms" style={{ fontSize: '13px', color: '#374151', lineHeight: '1.5' }}>
            I certify that all information provided is accurate and complete to the best of my knowledge
          </label>
        </div>

        {errors.agreeToTerms && (
          <p className="field-error" role="alert" style={{ marginBottom: '8px' }}>
            {errors.agreeToTerms}
          </p>
        )}

        <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '0', lineHeight: '1.5' }}>
          By submitting this form, you agree to our terms and conditions. DNV will review your application and contact you within 2–3 business days.
        </p>

        {/* Export buttons */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
          <button
            type="button"
            className="btn btn--secondary"
            style={{ fontSize: '12px', height: '32px', padding: '0 14px' }}
            onClick={() => window.print()}
          >
            Download as PDF
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            style={{ fontSize: '12px', height: '32px', padding: '0 14px' }}
            onClick={() => {
              console.log('[DNV Form] Export to CSV triggered');
              alert('CSV export triggered — check the console.');
            }}
          >
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
}
