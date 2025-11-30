/**
 * Locale Database for Cleave.js
 * Contains formatting rules for different regions
 */
var LocaleDatabase = {
    // English (United States)
    'en-US': {
        numeral: {
            decimalMark: '.',
            thousandsGroupStyle: 'thousand',
            delimiter: ','
        },
        date: {
            pattern: ['m', 'd', 'Y'],
            delimiter: '/'
        },
        time: {
            pattern: ['h', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'US'
        }
    },
    
    // Spanish (Spain)
    'es-ES': {
        numeral: {
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            delimiter: '.'
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'ES'
        }
    },
    
    // French (France)
    'fr-FR': {
        numeral: {
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            delimiter: ' '
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '/'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'FR'
        }
    },
    
    // German (Germany)
    'de-DE': {
        numeral: {
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            delimiter: '.'
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '.'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'DE'
        }
    },
    
    // Chinese (China)
    'zh-CN': {
        numeral: {
            decimalMark: '.',
            thousandsGroupStyle: 'wan',
            delimiter: ','
        },
        date: {
            pattern: ['Y', 'm', 'd'],
            delimiter: '-'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'CN'
        }
    },
    
    // Japanese (Japan)
    'ja-JP': {
        numeral: {
            decimalMark: '.',
            thousandsGroupStyle: 'wan',
            delimiter: ','
        },
        date: {
            pattern: ['Y', 'm', 'd'],
            delimiter: '/'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'JP'
        }
    },
    
    // Russian (Russia)
    'ru-RU': {
        numeral: {
            decimalMark: ',',
            thousandsGroupStyle: 'thousand',
            delimiter: ' '
        },
        date: {
            pattern: ['d', 'm', 'Y'],
            delimiter: '.'
        },
        time: {
            pattern: ['H', 'm', 's'],
            delimiter: ':'
        },
        phone: {
            regionCode: 'RU'
        }
    }
};

/**
 * Get locale data for a given locale code
 * Falls back to en-US if the locale is not found
 */
LocaleDatabase.get = function(locale) {
    return this[locale] || this['en-US'];
};

/**
 * Detect user's locale from browser settings
 */
LocaleDatabase.detect = function() {
    var locale = navigator.language || navigator.userLanguage || 'en-US';
    
    // Check for exact match
    if (LocaleDatabase[locale]) {
        return locale;
    }
    
    // Check for language-only match (e.g., 'en' for 'en-US')
    var language = locale.split('-')[0];
    for (var key in LocaleDatabase) {
        if (key.split('-')[0] === language) {
            return key;
        }
    }
    
    // Fall back to en-US
    return 'en-US';
};

module.exports = LocaleDatabase;
