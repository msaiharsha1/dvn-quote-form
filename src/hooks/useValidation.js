import { useState } from 'react';

const isBlank = (v) => !v || String(v).trim() === '';
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v) => /^[\d\s\-().+]{7,20}$/.test(v);

function validateStep0(data) {
  const errs = {};
  if (isBlank(data.legalEntityName)) errs.legalEntityName = 'Legal Entity Name is required.';
  if (!data.dbaSameAsLegal && isBlank(data.dbaName)) errs.dbaName = 'DBA Name is required (or check "Same as Legal Entity Name").';
  if (isBlank(data.primaryFirstName)) errs.primaryFirstName = 'First name is required.';
  if (isBlank(data.primaryLastName)) errs.primaryLastName = 'Last name is required.';
  if (isBlank(data.primaryTitle)) errs.primaryTitle = 'Title is required.';
  if (isBlank(data.primaryWorkPhone)) errs.primaryWorkPhone = 'Work phone is required.';
  else if (!isPhone(data.primaryWorkPhone)) errs.primaryWorkPhone = 'Enter a valid phone number.';
  if (isBlank(data.primaryEmail)) errs.primaryEmail = 'Email is required.';
  else if (!isEmail(data.primaryEmail)) errs.primaryEmail = 'Enter a valid email address.';
  return errs;
}

function validateStep1(data) {
  const errs = {};
  if (isBlank(data.facilityType)) errs.facilityType = 'Please select a facility type.';
  return errs;
}

function validateStep2(data) {
  const errs = {};
  const contacts = data.leadershipContacts || {};
  const requiredRoles = [
    { key: 'ceo', label: 'CEO' },
    { key: 'invoicingContact', label: 'Invoicing Contact' },
  ];
  requiredRoles.forEach(({ key }) => {
    const c = contacts[key] || {};
    if (!c.sameAsPrimary) {
      if (isBlank(c.firstName)) errs[`${key}_firstName`] = 'First name is required.';
      if (isBlank(c.lastName)) errs[`${key}_lastName`] = 'Last name is required.';
      if (isBlank(c.phone)) errs[`${key}_phone`] = 'Phone is required.';
      else if (!isPhone(c.phone)) errs[`${key}_phone`] = 'Enter a valid phone number.';
      if (isBlank(c.email)) errs[`${key}_email`] = 'Email is required.';
      else if (!isEmail(c.email)) errs[`${key}_email`] = 'Enter a valid email.';
    }
  });
  // Billing address required for invoicing contact
  const billing = data.invoicingBilling || {};
  if (isBlank(billing.streetAddress)) errs['billing_streetAddress'] = 'Billing address is required.';
  if (isBlank(billing.city)) errs['billing_city'] = 'City is required.';
  if (isBlank(billing.state)) errs['billing_state'] = 'State is required.';
  if (isBlank(billing.zip)) errs['billing_zip'] = 'ZIP code is required.';
  return errs;
}

function validateStep3(data) {
  const errs = {};
  if (isBlank(data.locationType)) errs.locationType = 'Please select Single Location or Multiple Locations.';
  return errs;
}

function validateStep4(data) {
  const errs = {};
  if ((data.certifications || []).length === 0 && (data.otherServicesList || []).length === 0)
    errs.certifications = 'Please select at least one service or certification.';
  return errs;
}

function validateStep5(data) {
  const errs = {};
  if (!data.agreeToTerms) errs.agreeToTerms = 'You must certify the information is accurate before submitting.';
  return errs;
}

const VALIDATORS = [validateStep0, validateStep1, validateStep2, validateStep3, validateStep4, validateStep5];

export function useValidation() {
  const [errors, setErrors] = useState({});

  function validate(step, data) {
    const fn = VALIDATORS[step];
    if (!fn) return true;
    const errs = fn(data);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function clearError(key) {
    setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
  }

  function clearAllErrors() { setErrors({}); }

  return { errors, validate, clearError, clearAllErrors };
}
