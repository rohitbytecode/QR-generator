import validator from 'validator';

export function validateURL(url) {
  if (!url) throw new Error('URL is required');

  if (!validator.isURL(url, { require_protocol: true })) {
    throw new Error('Invalid URL format. Include http:// or https://');
  }

  return true;
}