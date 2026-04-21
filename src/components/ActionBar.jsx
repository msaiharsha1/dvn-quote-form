import React from 'react';

export default function ActionBar({ currentStep, onExit, onBack, onSave, onContinue, isLastStep, isSubmitting }) {
  // Step 3 (Site Information) shows "Exit" on the left per Figma
  const showExit = currentStep === 3;
  const showPrevious = currentStep > 0;

  return (
    <div className="action-bar">
      {/* Left side */}
      <div className="action-bar__left">
        {showExit && (
          <button type="button" className="btn btn--exit" onClick={onExit}>
            Exit
          </button>
        )}
        {!showExit && showPrevious && (
          <button type="button" className="btn btn--secondary" onClick={onBack}>
            Previous
          </button>
        )}
        {!showExit && !showPrevious && <span />}
      </div>

      {/* Right side */}
      <div className="action-bar__right" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Back shown separately on steps where Exit is shown */}
        {showExit && showPrevious && (
          <button type="button" className="btn btn--secondary" onClick={onBack}>
            Previous
          </button>
        )}

        <button type="button" className="btn btn--primary" onClick={onSave} style={{ backgroundColor: '#1b2a5e' }}>
          Save
        </button>

        <button
          type="button"
          className="btn btn--primary"
          onClick={onContinue}
          disabled={isSubmitting}
          style={{ backgroundColor: '#1b2a5e', minWidth: '110px' }}
        >
          {isSubmitting ? 'Submitting…' : isLastStep ? 'Submit Application' : 'Continue'}
        </button>

        {/* Support Chat bubble — fixed bottom right in Figma, we show inline on mobile, fixed on desktop */}
        <a
          href="#support"
          className="btn btn--primary"
          onClick={(e) => e.preventDefault()}
          style={{
            backgroundColor: '#1b2a5e',
            borderRadius: '20px',
            fontSize: '12px',
            gap: '6px',
            padding: '0 16px',
          }}
          aria-label="Open support chat"
        >
          {/* Chat icon */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 2h10a1 1 0 011 1v6a1 1 0 01-1 1H5l-3 2V3a1 1 0 011-1z" stroke="#fff" strokeWidth="1.2" fill="none" />
          </svg>
          Support Chat
        </a>
      </div>
    </div>
  );
}
