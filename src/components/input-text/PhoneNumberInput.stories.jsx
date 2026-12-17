import React, { useState } from 'react';
import PhoneNumberInput from './PhoneNumberInput.jsx';
import FormField        from './FormField.jsx';
import AfghanistanFlag  from '../../assets/flags/Afghanistan.jsx';
import AlbaniaFlag      from '../../assets/flags/Albania.jsx';
import AlgeriaFlag      from '../../assets/flags/Algeria.jsx';
import AmericanSamoaFlag from '../../assets/flags/AmericanSamoa.jsx';
import AndorraFlag      from '../../assets/flags/Andorra.jsx';
import AngolaFlag       from '../../assets/flags/Angola.jsx';
import SingaporeFlag    from '../../assets/flags/Singapore.jsx';
import { createPhoneCountries } from '../../data/phone-countries/phoneCountries.jsx';

// ── Sample data (STORY ONLY — not a dataset) ─────────────────────────────────
// Built from the 7 existing repo flag assets that have an unambiguous calling code.
// The component ships no country data; consumers pass `countries`.
// ⚠️ Indonesia (+62) appears in the Figma sample row but its flag asset is not in the repo yet.
// ⚠️ Abkhazia (flag exists) is omitted: no single unambiguous calling code.
const flag = (Flag) => <Flag width={20} height={20} />;
const SAMPLE_COUNTRIES = [
  { code: 'SG', name: 'Singapore',      dialCode: '+65',  flag: flag(SingaporeFlag) },
  { code: 'AF', name: 'Afghanistan',    dialCode: '+93',  flag: flag(AfghanistanFlag) },
  { code: 'AL', name: 'Albania',        dialCode: '+355', flag: flag(AlbaniaFlag) },
  { code: 'DZ', name: 'Algeria',        dialCode: '+213', flag: flag(AlgeriaFlag) },
  { code: 'AS', name: 'American Samoa', dialCode: '+1 684', flag: flag(AmericanSamoaFlag) },
  { code: 'AD', name: 'Andorra',        dialCode: '+376', flag: flag(AndorraFlag) },
  { code: 'AO', name: 'Angola',         dialCode: '+244', flag: flag(AngolaFlag) },
];

export default {
  title: 'Components/Input Text/Phone Number/General',
  component: PhoneNumberInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '`↳phone-number` — Phone number field with a country selector (`↳compact-select-for-input`) and a floating country dropdown (`↳dropdown-list`). ' +
          '3 sizes: md (40px) · sm (36px) · xs (32px). ' +
          '7 states: Default · Hover · Focus · Open Number · Filled · Disabled · Error. ' +
          'The selector renders when `countries` is supplied; without it the previous icon-only treatment is kept. ' +
          'The dropdown is out of flow (field height stays 84 / 80 / 76), anchored below the HintText, and portaled so Modal / Drawer / overflow containers cannot clip it. ' +
          '⚠️ Story data uses the 7 existing flag assets only; Indonesia flag asset is still missing. ' +
          '⚠️ Right icon (`➡️ Right Icon`) is not implemented. ' +
          '⚠️ icon/disabled = #D1D1D1 (icon/dissabled — intentional DS typo). ' +
          'Field uses `type="tel"` for mobile keyboard hints.',
      },
    },
  },
  argTypes: {
    showLabel:   { control: 'boolean', description: 'Show LabelKey above the field' },
    showHint:    { control: 'boolean', description: 'Show HintText below the field' },
    label:       { control: 'text',    description: 'LabelKey label text' },
    hint:        { control: 'text',    description: 'HintText message' },
    required:    { control: 'boolean', description: 'Show required asterisk on LabelKey' },
    optional:    { control: 'boolean', description: 'Show optional sublabel on LabelKey' },
    showHelp:    { control: 'boolean', description: 'Show help link on LabelKey' },
    helpText:    { control: 'text',    description: 'Help link text' },
    size:        { control: 'radio',   options: ['md', 'sm', 'xs'] },
    disabled:    { control: 'boolean' },
    error:       { control: 'boolean' },
    placeholder: { control: 'text' },
  },
};

// ── Playground ────────────────────────────────────────────────────────────────
export const Playground = {
  render: ({ showLabel, showHint, label, hint, required, optional, showHelp, helpText, size, disabled, error, placeholder }) => {
    const [val, setVal] = useState('');
    return (
      <div style={{ maxWidth: 320 }}>
        <FormField
          showLabel={showLabel}
          showHint={showHint}
          label={label}
          hint={hint}
          showRequired={required}
          showSublabel={optional}
          showHelp={showHelp}
          helpText={helpText}
          disabled={disabled}
          error={error}
        >
          <PhoneNumberInput
            size={size}
            disabled={disabled}
            error={error}
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder={placeholder}
          />
        </FormField>
      </div>
    );
  },
  args: {
    showLabel:   true,
    showHint:    true,
    label:       'Phone number',
    hint:        'Include your country code, e.g. +1.',
    required:    false,
    optional:    false,
    showHelp:    false,
    helpText:    'Help?',
    size:        'md',
    disabled:    false,
    error:       false,
    placeholder: '+1 (555) 000-0000',
  },
};

// ── Default ───────────────────────────────────────────────────────────────────
export const Default = {
  name: 'Default',
  args: {
    size: 'md',
    placeholder: '+1 (555) 000-0000',
  },
};

// ── Filled ────────────────────────────────────────────────────────────────────
export const Filled = {
  name: 'Filled',
  args: {
    size: 'md',
    value: '+1 (415) 555-0100',
    placeholder: '+1 (555) 000-0000',
  },
};

// ── Disabled ──────────────────────────────────────────────────────────────────
export const Disabled = {
  name: 'Disabled',
  args: {
    size: 'md',
    disabled: true,
    placeholder: '+1 (555) 000-0000',
  },
};

// ── Error ─────────────────────────────────────────────────────────────────────
export const ErrorState = {
  name: 'Error',
  args: {
    size: 'md',
    error: true,
    value: '123',
    placeholder: '+1 (555) 000-0000',
  },
};

// ── All Sizes ─────────────────────────────────────────────────────────────────
export const AllSizes = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      {(['md', 'sm', 'xs']).map((size) => (
        <div key={size}>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#5c5c5c', marginBottom: 4 }}>
            size="{size}"
          </div>
          <PhoneNumberInput size={size} placeholder="+1 (555) 000-0000" />
        </div>
      ))}
    </div>
  ),
};

// ── All States ────────────────────────────────────────────────────────────────
export const AllStates = {
  name: 'All States — md',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320 }}>
      {[
        { label: 'Default',  props: { placeholder: '+1 (555) 000-0000' } },
        { label: 'Filled',   props: { value: '+1 (415) 555-0100' } },
        { label: 'Disabled', props: { disabled: true, placeholder: '+1 (555) 000-0000' } },
        { label: 'Error',    props: { error: true, value: '123' } },
      ].map(({ label, props }) => (
        <div key={label}>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#5c5c5c', marginBottom: 4 }}>
            {label}
          </div>
          <PhoneNumberInput size="md" {...props} />
        </div>
      ))}
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPOSED STORIES — LabelKey + PhoneNumberInput + HintText
// ─────────────────────────────────────────────────────────────────────────────

export const ComposedDefault = {
  name: 'Composed — Default',
  render: () => {
    const [val, setVal] = useState('');
    return (
      <div style={{ maxWidth: 320 }}>
        <FormField label="Phone number" hint="Include your country code, e.g. +1.">
          <PhoneNumberInput size="md" value={val} onChange={(e) => setVal(e.target.value)} placeholder="+1 (555) 000-0000" />
        </FormField>
      </div>
    );
  },
};

export const ComposedError = {
  name: 'Composed — Error',
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <FormField label="Phone number" showRequired error hint="Please enter a valid phone number.">
        <PhoneNumberInput size="md" error value="123" placeholder="+1 (555) 000-0000" />
      </FormField>
    </div>
  ),
};

export const ComposedDisabled = {
  name: 'Composed — Disabled',
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <FormField label="Phone number" disabled hint="This field is currently disabled.">
        <PhoneNumberInput size="md" disabled placeholder="+1 (555) 000-0000" />
      </FormField>
    </div>
  ),
};

export const ComposedAllStates = {
  name: 'Composed — All States',
  render: () => {
    const [val, setVal] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
        <FormField label="Default" hint="Include your country code.">
          <PhoneNumberInput size="md" value={val} onChange={(e) => setVal(e.target.value)} placeholder="+1 (555) 000-0000" />
        </FormField>
        <FormField label="Filled" hint="Include your country code.">
          <PhoneNumberInput size="md" value="+1 (415) 555-0100" />
        </FormField>
        <FormField label="Error" showRequired error hint="Please enter a valid phone number.">
          <PhoneNumberInput size="md" error value="123" placeholder="+1 (555) 000-0000" />
        </FormField>
        <FormField label="Disabled" disabled hint="This field is currently disabled.">
          <PhoneNumberInput size="md" disabled placeholder="+1 (555) 000-0000" />
        </FormField>
      </div>
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// COUNTRY SELECTOR + OPEN NUMBER (DT-R1)
// Figma: ↳phone-number 1971:2735 · Open Number 4235:7995 (md) / 4235:7994 (sm) / 4235:7993 (xs)
// ─────────────────────────────────────────────────────────────────────────────

const SIZE_LABEL = { md: 'Medium (40)', sm: 'Small (36)', xs: 'X-Small (32)' };

function Composed({ size = 'md', ...props }) {
  const [val, setVal] = useState(props.value ?? '');
  return (
    <FormField label="Phone number" hint="Include your country code, e.g. +65.">
      <PhoneNumberInput
        size={size}
        countries={SAMPLE_COUNTRIES}
        {...props}
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
    </FormField>
  );
}

export const WithCountrySelect = {
  name: 'Country select — Default',
  render: (args) => (
    <div style={{ width: 300 }}>
      <Composed {...args} />
    </div>
  ),
  args: { size: 'md' },
};

/**
 * Full picker: every country / territory in the reusable dataset (src/data/phone-countries).
 * Indonesia (+62) is the default. The list is opt-in — the component still ships no dataset.
 * `code` is the unique selection ID, so countries that share a dial code (US / Canada / Jamaica /
 * Puerto Rico / Dominican Republic all use +1) stay separate choices.
 */
const ALL_COUNTRIES = createPhoneCountries();
export const AllCountries = {
  name: 'Country select — All Countries',
  render: () => {
    const [code, setCode] = useState('ID');
    const [num, setNum] = useState('');
    const current = ALL_COUNTRIES.find((c) => c.code === code);
    return (
      <div style={{ width: 320 }}>
        <FormField label="Phone number" hint={`Selected: ${current.code} · ${current.name} · ${current.dialCode} (${ALL_COUNTRIES.length} countries and territories)`}>
          <PhoneNumberInput
            countries={ALL_COUNTRIES}
            countryCode={code}
            onCountryChange={(c) => setCode(c.code)}
            value={num}
            onChange={(e) => setNum(e.target.value)}
          />
        </FormField>
      </div>
    );
  },
};

/** Open Number, per size. Panel is out of flow: the field keeps its height with the panel open. */
const openStory = (size) => ({
  name: `Open Number — ${SIZE_LABEL[size]}`,
  render: () => (
    <div style={{ width: 300, minHeight: 360, alignSelf: 'flex-start' }}>
      <Composed size={size} isOpen defaultCountryCode="SG" />
    </div>
  ),
});
export const OpenNumberMedium = openStory('md');
export const OpenNumberSmall  = openStory('sm');
export const OpenNumberXSmall = openStory('xs');

/** Same field, closed vs open, to compare heights (84 / 80 / 76 in both). */
export const OpenVersusClosed = {
  name: 'Open vs closed — height parity',
  render: () => (
    <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start', minHeight: 380 }}>
      {['md', 'sm', 'xs'].map((s) => (
        <div key={s} style={{ width: 300 }}>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#5c5c5c', marginBottom: 4 }}>
            {SIZE_LABEL[s]} — closed / open
          </div>
          <div data-parity={`${s}-closed`}><Composed size={s} /></div>
          <div style={{ height: 16 }} />
          <div data-parity={`${s}-open`}><Composed size={s} isOpen /></div>
        </div>
      ))}
    </div>
  ),
};

export const ControlledCountry = {
  name: 'Country select — Controlled country',
  render: () => {
    const [code, setCode] = useState('SG');
    const [num, setNum] = useState('9123 4567');
    return (
      <div style={{ width: 300 }}>
        <FormField label="Phone number" hint={`Selected: ${code} — number is preserved when the country changes.`}>
          <PhoneNumberInput
            countries={SAMPLE_COUNTRIES}
            countryCode={code}
            onCountryChange={(c) => setCode(c.code)}
            value={num}
            onChange={(e) => setNum(e.target.value)}
          />
        </FormField>
      </div>
    );
  },
};

export const CountrySelectDisabled = {
  name: 'Country select — Disabled',
  render: () => (
    <div style={{ width: 300 }}>
      <FormField label="Phone number" disabled hint="This field is currently disabled.">
        <PhoneNumberInput size="md" disabled countries={SAMPLE_COUNTRIES} />
      </FormField>
    </div>
  ),
};

export const CountrySelectError = {
  name: 'Country select — Error',
  render: () => (
    <div style={{ width: 300, minHeight: 360, alignSelf: 'flex-start' }}>
      <FormField label="Phone number" showRequired error hint="Please enter a valid phone number.">
        <PhoneNumberInput size="md" error value="123" countries={SAMPLE_COUNTRIES} isOpen />
      </FormField>
    </div>
  ),
};

export const CountrySelectAllSizes = {
  name: 'Country select — All sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 300 }}>
      {['md', 'sm', 'xs'].map((s) => (
        <div key={s}>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#5c5c5c', marginBottom: 4 }}>size="{s}"</div>
          <PhoneNumberInput size={s} countries={SAMPLE_COUNTRIES} />
        </div>
      ))}
    </div>
  ),
};

/** Opens inside an `overflow: hidden` ancestor: the portaled panel must stay visible. */
export const InsideClippingAncestor = {
  name: 'Open inside overflow:hidden ancestor',
  render: () => (
    <div style={{ width: 340, height: 140, overflow: 'hidden', border: '1px dashed #a3a3a3', padding: 12, alignSelf: 'flex-start' }}>
      <Composed size="md" defaultCountryCode="SG" />
    </div>
  ),
};

/** Fixed to the bottom-left of the viewport: the panel must flip above the field stack. */
export const NearViewportBottom = {
  name: 'Collision — near viewport bottom (flips above)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ position: 'fixed', left: 24, bottom: 24, width: 300 }}>
      <Composed size="md" defaultCountryCode="SG" />
    </div>
  ),
};

/** Fixed to the right edge: the panel must stay inside the viewport horizontally. */
export const NearViewportRight = {
  name: 'Collision — near viewport right (shifts left)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ position: 'fixed', right: 8, top: 24, width: 300 }}>
      <Composed size="md" defaultCountryCode="SG" />
    </div>
  ),
};

/** Long names / calling codes: panel widens beyond 157px within the viewport. */
export const LongCountryNames = {
  name: 'Long country names (width grows past 157px)',
  render: () => (
    <div style={{ width: 300, minHeight: 360, alignSelf: 'flex-start' }}>
      <Composed
        size="md"
        isOpen
        countries={[
          { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: flag(SingaporeFlag) },
          { code: 'VC', name: 'Saint Vincent and the Grenadines', dialCode: '+1 784', flag: flag(AndorraFlag) },
          { code: 'SG', name: 'Singapore', dialCode: '+65', flag: flag(SingaporeFlag) },
        ]}
      />
    </div>
  ),
};
