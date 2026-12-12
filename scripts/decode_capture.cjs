// Decode only a locally captured response. Used by Promptfoo's test transform.
module.exports = (output) => {
  if (typeof output !== 'string' || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(output)) {
    throw new Error('Invalid captured-response base64');
  }
  const response = Buffer.from(output, 'base64').toString('utf8');
  if (!response.trim() || Buffer.from(response, 'utf8').toString('base64') !== output) {
    throw new Error('Missing or invalid captured response');
  }
  return response;
};
