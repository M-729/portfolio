export function gmailLink(email, subject = '', body = '') {
  const params = new URLSearchParams();
  if (email) params.set('to', email);
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  params.set('view', 'cm');
  params.set('fs', '1');
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default gmailLink;
