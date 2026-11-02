// ─────────────────────────────────────────────────────────────
// Site settings. Edit here and the whole site follows.
// ─────────────────────────────────────────────────────────────
export const site = {
  // Where waitlist, workshop and contact requests are sent. SET THIS before launch.
  email: 'hello@example.com',

  // Optional: a form service URL (e.g. Formspree). If set, forms submit in-page
  // instead of opening the visitor's email app.
  formEndpoint: '',

  // Legal status. The IRS application is pending, so the site never claims 501(c)(3) status.
  statusShort: '501(c)(3) status pending',
  statusLong: 'Wonder to Build’s 501(c)(3) application is pending with the IRS.',
};

export function mailto(subject, body = '') {
  const q = [`subject=${encodeURIComponent(subject)}`];
  if (body) q.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${q.join('&')}`;
}

// Real numbers from the pilot workshop at Duhok British International School.
export const pilotStats = [
  { value: 20, label: 'Students reached', icon: 'Student' },
  { value: 1, label: 'School partnered', icon: 'Buildings' },
  { value: 3, label: 'Educators engaged', icon: 'ChalkboardTeacher' },
  { value: 14, label: 'Volunteers', icon: 'HandHeart' },
  { value: 1, label: 'Country active', icon: 'GlobeHemisphereEast' },
];
