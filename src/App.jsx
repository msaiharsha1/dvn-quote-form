import React, { useState } from 'react';
import { FormProvider, useForm } from './context/FormContext';
import { useValidation } from './hooks/useValidation';
import ProgressBar from './components/ProgressBar';
import ActionBar from './components/ActionBar';

import StepQuoteRequest from './steps/StepQuoteRequest';
import StepFacilityDetails from './steps/StepFacilityDetails';
import StepLeadershipContacts from './steps/StepLeadershipContacts';
import StepSiteInformation from './steps/StepSiteInformation';
import StepServicesCertifications from './steps/StepServicesCertifications';
import StepReviewSubmit from './steps/StepReviewSubmit';

const TOTAL_STEPS = 6;

function MultiStepForm() {
  const { formData, currentStep, setCurrentStep } = useForm();
  const { errors, validate, clearError, clearAllErrors } = useValidation();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLastStep = currentStep === TOTAL_STEPS - 1;

  function handleContinue() {
    const valid = validate(currentStep, formData);
    if (!valid) {
      const firstError = document.querySelector('.error, [role="alert"]');
      if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (isLastStep) {
      handleSubmit();
    } else {
      clearAllErrors();
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleBack() {
    clearAllErrors();
    setCurrentStep((s) => Math.max(0, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleJumpToStep(stepIndex) {
    clearAllErrors();
    setCurrentStep(stepIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSave() {
    console.log('[DNV Form] Draft saved:', JSON.stringify(formData, null, 2));
    alert('Draft saved. Check the browser console for the payload.');
  }

  function handleExit() {
    const confirmed = window.confirm('Exit the form? Unsaved progress will be lost.');
    if (confirmed) { setCurrentStep(0); window.scrollTo({ top: 0 }); }
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    const contacts = formData.leadershipContacts || {};

    const payload = {
      submittedAt: new Date().toISOString(),
      organization: {
        legalEntityName: formData.legalEntityName,
        dbaName: formData.dbaSameAsLegal ? formData.legalEntityName : formData.dbaName,
      },
      primaryContact: {
        firstName: formData.primaryFirstName,
        lastName: formData.primaryLastName,
        title: formData.primaryTitle,
        workPhone: formData.primaryWorkPhone,
        cellPhone: formData.primaryCellPhone,
        email: formData.primaryEmail,
      },
      facility: {
        type: formData.facilityType,
      },
      leadershipContacts: {
        ceo: contacts.ceo || {},
        directorOfQuality: contacts.directorOfQuality || {},
        invoicingContact: {
          ...(contacts.invoicingContact || {}),
          billingAddress: formData.invoicingBilling || {},
        },
      },
      siteInformation: {
        locationType: formData.locationType,
        inputMethod: formData.siteInputMethod,
        uploadedFiles: (formData.uploadedSiteFiles || []).map((f) => f.name),
      },
      services: {
        selected: formData.certifications || [],
        other: formData.otherServicesList || [],
        standardsToApply: formData.selectedStandards || [],
        strokeCertExpiry: formData.strokeExpiry,
        dateOfApplication: formData.dateOfApplication,
        thrombolyticDates: formData.thrombolyticDates,
        thrombectomyDates: formData.thrombectomyDates,
      },
    };

    console.log('[DNV Form] ✅ Submitted payload:', JSON.stringify(payload, null, 2));

    await new Promise((r) => setTimeout(r, 900));
    setIsSubmitting(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submitted) {
    return (
      <div className="app-shell">
        <nav className="top-nav"><span className="top-nav__brand">DNV Healthcare</span></nav>
        <main className="page-content">
          <div className="form-container">
            <div className="form-card">
              <div className="success-screen">
                <div className="success-icon" aria-hidden="true">✓</div>
                <h2>Application Submitted</h2>
                <p>Your DVN Healthcare accreditation quote request has been received. A member of our team will contact you within 2–3 business days.</p>
                <p style={{ fontSize: '12px', color: '#9ca3af' }}>Full payload logged to the browser console.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const STEP_COMPONENTS = [
    <StepQuoteRequest errors={errors} clearError={clearError} />,
    <StepFacilityDetails errors={errors} clearError={clearError} />,
    <StepLeadershipContacts errors={errors} clearError={clearError} />,
    <StepSiteInformation errors={errors} clearError={clearError} />,
    <StepServicesCertifications errors={errors} clearError={clearError} />,
    <StepReviewSubmit errors={errors} onJumpToStep={handleJumpToStep} />,
  ];

  const STEP_TITLES = [
    'New DNV Quote Request',
    'Facility Details',
    'Leadership Contacts',
    'Site Information',
    'Services & Certifications',
    'Review & Submit',
  ];

  return (
    <div className="app-shell">
      <nav className="top-nav" aria-label="Site header">
        <span className="top-nav__brand">DNV Healthcare</span>
        <div className="top-nav__user">
          <div className="top-nav__avatar" aria-hidden="true">KM</div>
          <span>Katherine Martinez</span>
        </div>
      </nav>

      <main className="page-content" id="main-content">
        <div className="form-container">
          {/* Title row */}
          <div className="form-header">
            <h1 className="form-title">{STEP_TITLES[currentStep]}</h1>
            <span className="step-counter" aria-live="polite">Step {currentStep + 1} of {TOTAL_STEPS}</span>
          </div>

          {/* Progress bar */}
          <ProgressBar currentStep={currentStep} />

          {/* Form card */}
          <div className="form-card">
            {STEP_COMPONENTS[currentStep]}

            <ActionBar
              currentStep={currentStep}
              totalSteps={TOTAL_STEPS}
              onExit={handleExit}
              onBack={handleBack}
              onSave={handleSave}
              onContinue={handleContinue}
              isLastStep={isLastStep}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </main>

      {/* Floating support chat — always visible, matching Figma */}
      <button
        type="button"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          backgroundColor: '#1b2a5e',
          color: '#fff',
          border: 'none',
          borderRadius: '24px',
          height: '44px',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '13px',
          fontWeight: '500',
          cursor: 'pointer',
          fontFamily: "'Source Sans 3', sans-serif",
          boxShadow: '0 4px 12px rgba(27,42,94,0.25)',
          zIndex: 100,
        }}
        onClick={() => alert('Support chat coming soon.')}
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
          <path d="M2 2h11a1 1 0 011 1v7a1 1 0 01-1 1H5.5l-3.5 2.5V3a1 1 0 011-1z" stroke="#fff" strokeWidth="1.3" fill="rgba(255,255,255,0.15)" />
        </svg>
        Support Chat
      </button>
    </div>
  );
}

export default function App() {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
}
