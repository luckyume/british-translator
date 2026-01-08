const americanOnly = require('./american-only.js');
const americanToBritishSpelling = require('./american-to-british-spelling.js');
const americanToBritishTitles = require("./american-to-british-titles.js");
const britishOnly = require('./british-only.js');

class Translator {

    translate(text, locale) {
        const isAmToBr = locale === 'american-to-british';
        let translated = text;

        // 1. Handle Titles/Honorifics (Special case: ends with/without a dot)
        const titles = americanToBritishTitles;
        for (let [am, br] of Object.entries(titles)) {
            if (isAmToBr) {
                // Match "Dr." followed by space, replace with "Dr"
                const regex = new RegExp(`\\b${am}\\s`, 'gi');
                if (regex.test(translated)) {
                    translated = translated.replace(regex, `<span class="highlight">${br.charAt(0).toUpperCase() + br.slice(1)}</span> `);
                }
            } else {
                // Match "Dr" followed by space, replace with "Dr."
                const regex = new RegExp(`\\b${br}\\s`, 'gi');
                if (regex.test(translated)) {
                    translated = translated.replace(regex, `<span class="highlight">${am.charAt(0).toUpperCase() + am.slice(1)}</span> `);
                }
            }
        }

        // 2. Handle Vocabulary & Spelling
        const dict = isAmToBr ?
            { ...americanOnly, ...americanToBritishSpelling } :
            { ...britishOnly, ...this.reverseDict(americanToBritishSpelling) };

        for (let [key, value] of Object.entries(dict)) {
            // Use word boundaries \b to ensure we match whole words only
            const regex = new RegExp(`(?<!-)\\b${key}\\b(?!-)`, 'gi');
            if (regex.test(translated)) {
                translated = translated.replace(regex, `<span class="highlight">${value}</span>`);
            }
        }

        // 3. Handle Time Formatting (10:30 <-> 10.30)
        const timeRegex = isAmToBr ? /([0-9]{1,2}):([0-9]{2})/g : /([0-9]{1,2})\.([0-9]{2})/g;
        const timeReplace = isAmToBr ? '$1.$2' : '$1:$2';

        if (timeRegex.test(translated)) {
            translated = translated.replace(timeRegex, `<span class="highlight">${timeReplace}</span>`);
        }

        return translated;
    }

    // Helper to swap keys and values for British to American spelling
    reverseDict(obj) {
        return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));
    }
}

module.exports = Translator;