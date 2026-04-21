import React, { useState } from 'react';
import { useForm } from '../context/FormContext';
import Field from '../components/Field';

export default function StepQuoteRequest({ errors, clearError }) {
  const { formData, updateField } = useForm();
  const [verifyStatus, setVerifyStatus] = useState('idle'); // idle | sent

  function handleChange(key, value) {
    updateField({ [key]: value });
    clearError(key);
  }

  function handleDbaCheck(e) {
    const checked = e.target.checked;
    updateField({
      dbaSameAsLegal: checked,
      dbaName: checked ? formData.legalEntityName : formData.dbaName,
    });
    clearError('dbaName');
  }

  function handleSendVerification() {
    // In production this would hit an API endpoint.
    // For demo purposes we simulate a "sent" state.
    if (!formData.primaryEmail) return;
    setVerifyStatus('sent');
  }

  return (
    <div>
      {/* ── Section: Identify Healthcare Organization ───────────── */}
      <h2 className="section-title">Identify Healthcare Organization</h2>

      <Field
        label="Legal Entity Name"
        required
        htmlFor="legalEntityName"
        error={errors.legalEntityName}
      >
        <input
          id="legalEntityName"
          type="text"
          className={errors.legalEntityName ? 'error' : ''}
          value={formData.legalEntityName}
          onChange={(e) => handleChange('legalEntityName', e.target.value)}
          autoComplete="organization"
          placeholder="Enter the registered legal entity name"
        />
      </Field>

      <Field
        label="Doing Business As (d/b/a) Name"
        required={!formData.dbaSameAsLegal}
        htmlFor="dbaName"
        error={errors.dbaName}
      >
        <input
          id="dbaName"
          type="text"
          className={errors.dbaName ? 'error' : ''}
          value={formData.dbaSameAsLegal ? formData.legalEntityName : formData.dbaName}
          disabled={formData.dbaSameAsLegal}
          onChange={(e) => handleChange('dbaName', e.target.value)}
          placeholder="Trade name or DBA"
          style={formData.dbaSameAsLegal ? { backgroundColor: '#f3f4f6', cursor: 'not-allowed' } : {}}
        />
      </Field>

      <div className="checkbox-row" style={{ marginTop: '-8px' }}>
        <input
          id="dbaSameAsLegal"
          type="checkbox"
          checked={formData.dbaSameAsLegal}
          onChange={handleDbaCheck}
        />
        <label htmlFor="dbaSameAsLegal">Same as Legal Entity Name</label>
      </div>

      {/* ── Section: Primary Contact Information ────────────────── */}
      <h2 className="section-title mt-20">Primary Contact Information</h2>
      <p className="section-subtitle">
        Primary contact receives all DNV Healthcare official communications.
      </p>

      <div className="field-row field-row--2">
        <Field label="First Name" required htmlFor="primaryFirstName" error={errors.primaryFirstName}>
          <input
            id="primaryFirstName"
            type="text"
            className={errors.primaryFirstName ? 'error' : ''}
            value={formData.primaryFirstName}
            onChange={(e) => handleChange('primaryFirstName', e.target.value)}
            autoComplete="given-name"
          />
        </Field>

        <Field label="Last Name" required htmlFor="primaryLastName" error={errors.primaryLastName}>
          <input
            id="primaryLastName"
            type="text"
            className={errors.primaryLastName ? 'error' : ''}
            value={formData.primaryLastName}
            onChange={(e) => handleChange('primaryLastName', e.target.value)}
            autoComplete="family-name"
          />
        </Field>
      </div>

      <Field label="Title" required htmlFor="primaryTitle" error={errors.primaryTitle}>
        <input
          id="primaryTitle"
          type="text"
          className={errors.primaryTitle ? 'error' : ''}
          value={formData.primaryTitle}
          onChange={(e) => handleChange('primaryTitle', e.target.value)}
          placeholder="e.g. Chief Quality Officer"
        />
      </Field>

      <div className="field-row field-row--2">
        <Field label="Work Phone" required htmlFor="primaryWorkPhone" error={errors.primaryWorkPhone}>
          <input
            id="primaryWorkPhone"
            type="tel"
            className={errors.primaryWorkPhone ? 'error' : ''}
            value={formData.primaryWorkPhone}
            onChange={(e) => handleChange('primaryWorkPhone', e.target.value)}
            autoComplete="tel"
            placeholder="(555) 000-0000"
          />
        </Field>

        <Field label="Cell Phone" htmlFor="primaryCellPhone">
          <input
            id="primaryCellPhone"
            type="tel"
            value={formData.primaryCellPhone}
            onChange={(e) => handleChange('primaryCellPhone', e.target.value)}
            autoComplete="tel"
            placeholder="(555) 000-0000"
          />
        </Field>
      </div>

      {/* Email with verification button – matching Figma */}
      <Field label="Email" required htmlFor="primaryEmail" error={errors.primaryEmail}>
        <div className="email-verify-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', width: '100%', gap: '12px', alignItems: 'center' }}>
            <input
              id="primaryEmail"
              type="email"
              className={errors.primaryEmail ? 'error' : ''}
              value={formData.primaryEmail}
              onChange={(e) => {
                handleChange('primaryEmail', e.target.value);
                setVerifyStatus('idle');
              }}
              autoComplete="email"
              placeholder="name@organization.org"
              style={{ flex: 1 }}
            />
            <span
              className={`verify-status ${
                verifyStatus === 'sent'
                  ? 'verify-status--sent'
                  : 'verify-status--unverified'
              }`}
            >
              {verifyStatus === 'sent' ? 'Email sent' : 'Not verified'}
            </span>
          </div>

          <button
            type="button"
            className="btn btn--outline-blue"
            onClick={handleSendVerification}
            disabled={!formData.primaryEmail || verifyStatus === 'sent'}
          >
            {verifyStatus === 'sent' ? '✓ Verification Sent' : 'Send Verification Email'}
          </button>
        </div>
      </Field>
    </div>
  );
}
