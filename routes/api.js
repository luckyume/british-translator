'use strict';

const Translator = require('../components/translator.js');

module.exports = function (app) {
  const translator = new Translator();

  app.route('/api/translate')
    .post((req, res) => {
      const { text, locale } = req.body;

      // Requirement 6: Missing fields
      if (text === undefined || !locale) {
        return res.json({ error: 'Required field(s) missing' });
      }

      // Requirement 7: Empty text
      if (text === "") {
        return res.json({ error: 'No text to translate' });
      }

      // Requirement 8: Invalid locale
      if (locale !== 'american-to-british' && locale !== 'british-to-american') {
        return res.json({ error: 'Invalid value for locale field' });
      }

      const translation = translator.translate(text, locale);

      // Requirement 9: No translation needed
      if (translation === text || !translation) {
        return res.json({ text, translation: "Everything looks good to me!" });
      }

      return res.json({ text, translation });
    });
};