import React from 'react';
import { useForm } from '../context/FormContext';
import Field from '../components/Field';

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
];

const FIXED_ROLES = [
  { key: 'ceo', label: 'Chief Executive Officer (CEO)', required: true },
  { key: 'directorOfQuality', label: 'Director of Quality', required: false },
  { key: 'invoicingContact', label: 'Invoicing Contact', required: true, hasBilling: true },
];

const EMPTY_CONTACT = { sameAsPrimary: false, firstName: '', lastName: '', phone: '', email: '' };
const EMPTY_BILLING = { streetAddress: '', city: '', state: '', zip: '' };

export default function StepLeadershipContacts({ errors, clearError }) {
  const { formData, updateField } = useForm();

  const contacts = formData.leadershipContacts || {
    ceo: { ...EMPTY_CONTACT },
    directorOfQuality: { ...EMPTY_CONTACT },
    invoicingContact: { ...EMPTY_CONTACT },
  };
  const billing = formData.invoicingBilling || { ...EMPTY_BILLING };

  function updateContact(roleKey, field, value) {
    updateField({ leadershipContacts: { ...contacts, [roleKey]: { ...contacts[roleKey], [field]: value } } });
    clearError(`${roleKey}_${field}`);
  }

  function updateBilling(field, value) {
    updateField({ invoicingBilling: { ...billing, [field]: value } });
    clearError(`billing_${field}`);
  }

  function handleSameAsPrimary(roleKey, checked) {
    const patch = checked
      ? { sameAsPrimary: true, firstName: formData.primaryFirstName || '', lastName: formData.primaryLastName || '', phone: formData.primaryWorkPhone || '', email: formData.primaryEmail || '' }
      : { sameAsPrimary: false, firstName: '', lastName: '', phone: '', email: '' };
    updateField({ leadershipContacts: { ...contacts, [roleKey]: { ...contacts[roleKey], ...patch } } });
  }

  return (
    <div>
      <h2 className="section-title">Contact Information</h2>

      {FIXED_ROLES.map((role) => {
        const c = contacts[role.key] || { ...EMPTY_CONTACT };
        const dis = c.sameAsPrimary;
        const disStyle = dis ? { backgroundColor: '#f3f4f6', cursor: 'not-allowed' } : {};

        return (
          <div className="contact-card" key={role.key} style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '10px' }}>
              {role.label}
            </h3>

            <div className="checkbox-row" style={{ marginBottom: '14px' }}>
              <input
                type="checkbox"
                id={`${role.key}_same`}
                checked={!!c.sameAsPrimary}
                onChange={(e) => handleSameAsPrimary(role.key, e.target.checked)}
              />
              <label htmlFor={`${role.key}_same`} style={{ fontSize: '13px', color: '#374151' }}>
                Same as Primary Contact entered in Step 1
              </label>
            </div>

            <div className="field-row field-row--2">
              <Field label="First Name" required={role.required} htmlFor={`${role.key}_fn`} error={errors[`${role.key}_firstName`]}>
                <input id={`${role.key}_fn`} type="text" className={errors[`${role.key}_firstName`] ? 'error' : ''} value={c.firstName} disabled={dis} onChange={(e) => updateContact(role.key, 'firstName', e.target.value)} style={disStyle} />
              </Field>
              <Field label="Last Name" required={role.required} htmlFor={`${role.key}_ln`} error={errors[`${role.key}_lastName`]}>
                <input id={`${role.key}_ln`} type="text" className={errors[`${role.key}_lastName`] ? 'error' : ''} value={c.lastName} disabled={dis} onChange={(e) => updateContact(role.key, 'lastName', e.target.value)} style={disStyle} />
              </Field>
            </div>

            <Field label="Phone" required={role.required} htmlFor={`${role.key}_ph`} error={errors[`${role.key}_phone`]}>
              <input id={`${role.key}_ph`} type="tel" className={errors[`${role.key}_phone`] ? 'error' : ''} value={c.phone} disabled={dis} onChange={(e) => updateContact(role.key, 'phone', e.target.value)} placeholder="(555) 000-0000" style={disStyle} />
            </Field>

            <Field label="Email" required={role.required} htmlFor={`${role.key}_em`} error={errors[`${role.key}_email`]}>
              <input id={`${role.key}_em`} type="email" className={errors[`${role.key}_email`] ? 'error' : ''} value={c.email} disabled={dis} onChange={(e) => updateContact(role.key, 'email', e.target.value)} placeholder="name@organization.org" style={disStyle} />
            </Field>

            {role.hasBilling && (
              <div style={{ marginTop: '16px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Billing Address</h4>
                <Field label="Street Address" required htmlFor="bill_st" error={errors['billing_streetAddress']}>
                  <input id="bill_st" type="text" className={errors['billing_streetAddress'] ? 'error' : ''} value={billing.streetAddress} onChange={(e) => updateBilling('streetAddress', e.target.value)} placeholder="456 Financial Plaza, Suite 200" />
                </Field>
                <div className="field-row field-row--3">
                  <Field label="City" required htmlFor="bill_city" error={errors['billing_city']}>
                    <input id="bill_city" type="text" className={errors['billing_city'] ? 'error' : ''} value={billing.city} onChange={(e) => updateBilling('city', e.target.value)} />
                  </Field>
                  <Field label="State" required htmlFor="bill_state" error={errors['billing_state']}>
                    <select id="bill_state" className={errors['billing_state'] ? 'error' : ''} value={billing.state} onChange={(e) => updateBilling('state', e.target.value)}>
                      <option value="">Select State</option>
                      {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="ZIP Code" required htmlFor="bill_zip" error={errors['billing_zip']}>
                    <input id="bill_zip" type="text" className={errors['billing_zip'] ? 'error' : ''} value={billing.zip} onChange={(e) => updateBilling('zip', e.target.value)} maxLength={10} placeholder="00000" />
                  </Field>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
