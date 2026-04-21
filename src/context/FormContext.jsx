import React, { createContext, useContext, useState } from 'react';

// ─── Initial State ───────────────────────────────────────────────────────────
const initialFormData = {
  // Step 1 – DNV Quote Request
  legalEntityName: '',
  dbaName: '',
  dbaSameAsLegal: false,
  primaryFirstName: '',
  primaryLastName: '',
  primaryTitle: '',
  primaryWorkPhone: '',
  primaryCellPhone: '',
  primaryEmail: '',
  emailVerified: false,

  // Step 2 – Facility Details
  facilityType: '',
  numberOfBeds: '',
  accreditationBodies: [],
  facilityAddress: '',
  facilityCity: '',
  facilityState: '',
  facilityZip: '',
  facilityPhone: '',
  hasMultipleLocations: false,

  // Step 3 – Leadership Contacts
  contacts: [
    {
      id: Date.now(),
      role: '',
      firstName: '',
      lastName: '',
      title: '',
      email: '',
      phone: '',
    },
  ],

  // Step 4 – Site Information
  sites: [
    {
      id: Date.now() + 1,
      siteName: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      bedCount: '',
      siteType: '',
    },
  ],

  // Step 5 – Services & Certifications
  certifications: [],
  additionalServices: '',

  // Meta
  agreeToTerms: false,
};

// ─── Context ─────────────────────────────────────────────────────────────────
const FormContext = createContext(null);

export function FormProvider({ children }) {
  const [formData, setFormData] = useState(initialFormData);
  const [currentStep, setCurrentStep] = useState(0);

  // Generic updater — merges a partial object into formData
  function updateField(fields) {
    setFormData((prev) => ({ ...prev, ...fields }));
  }

  // Leadership contacts helpers
  function addContact() {
    setFormData((prev) => ({
      ...prev,
      contacts: [
        ...prev.contacts,
        {
          id: Date.now(),
          role: '',
          firstName: '',
          lastName: '',
          title: '',
          email: '',
          phone: '',
        },
      ],
    }));
  }

  function removeContact(id) {
    setFormData((prev) => ({
      ...prev,
      contacts: prev.contacts.filter((c) => c.id !== id),
    }));
  }

  function updateContact(id, fields) {
    setFormData((prev) => ({
      ...prev,
      contacts: prev.contacts.map((c) => (c.id === id ? { ...c, ...fields } : c)),
    }));
  }

  // Site information helpers
  function addSite() {
    setFormData((prev) => ({
      ...prev,
      sites: [
        ...prev.sites,
        {
          id: Date.now(),
          siteName: '',
          address: '',
          city: '',
          state: '',
          zip: '',
          bedCount: '',
          siteType: '',
        },
      ],
    }));
  }

  function removeSite(id) {
    setFormData((prev) => ({
      ...prev,
      sites: prev.sites.filter((s) => s.id !== id),
    }));
  }

  function updateSite(id, fields) {
    setFormData((prev) => ({
      ...prev,
      sites: prev.sites.map((s) => (s.id === id ? { ...s, ...fields } : s)),
    }));
  }

  // Certification toggle
  function toggleCertification(cert) {
    setFormData((prev) => {
      const already = prev.certifications.includes(cert);
      return {
        ...prev,
        certifications: already
          ? prev.certifications.filter((c) => c !== cert)
          : [...prev.certifications, cert],
      };
    });
  }

  return (
    <FormContext.Provider
      value={{
        formData,
        updateField,
        currentStep,
        setCurrentStep,
        addContact,
        removeContact,
        updateContact,
        addSite,
        removeSite,
        updateSite,
        toggleCertification,
      }}
    >
      {children}
    </FormContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useForm() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useForm must be used inside FormProvider');
  return ctx;
}
