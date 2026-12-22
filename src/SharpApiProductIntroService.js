const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

const SUNSET_DATE = '2027-06-16';
let deprecationWarned = false;

function warnDeprecated() {
  if (deprecationWarned) return;
  deprecationWarned = true;
  console.warn(`[${name}] This SharpAPI endpoint is deprecated and stops working on ${SUNSET_DATE}.`);
}

/**
 * Service for generating product introductions using SharpAPI.com
 */
class SharpApiProductIntroService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiProductIntroService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Generates a shorter version of the product description.
   * Provide as many details and parameters of the product to get the best marketing introduction possible.
   * Comes in handy with populating product catalog data and bulk products processing.
   *
   * @param {string} productData
   * @param {string|null} language
   * @param {number|null} maxLength
   * @param {string|null} voiceTone
   * @returns {Promise<string>} - The status URL.
   * @deprecated The endpoint stops working on 2027-06-16.
   */
  async generateProductIntro(productData, language = null, maxLength = null, voiceTone = null) {
    warnDeprecated();
    const data = { content: productData };
    if (language) data.language = language;
    if (maxLength) data.max_length = maxLength;
    if (voiceTone) data.voice_tone = voiceTone;

    const response = await this.makeRequest('POST', '/ecommerce/product_intro', data);
    return this.parseStatusUrl(response);
  }
}

module.exports = { SharpApiProductIntroService };