const { SharpApiProductIntroService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiProductIntroService', () => {
  const response = { data: { status_url: 'https://sharpapi.com/api/v1/ecommerce/product_intro/job/status/abc' } };

  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('posts the product data to /ecommerce/product_intro and returns the status URL', async () => {
    const service = new SharpApiProductIntroService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.generateProductIntro('Smart watch with GPS and heart rate monitor');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_intro', {
      content: 'Smart watch with GPS and heart rate monitor',
    });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the optional parameters under their API field names', async () => {
    const service = new SharpApiProductIntroService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    await service.generateProductIntro('Smart watch', 'French', 200, 'Friendly');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/ecommerce/product_intro', {
      content: 'Smart watch',
      language: 'French',
      max_length: 200,
      voice_tone: 'Friendly',
    });
  });

  test('warns once per process that the endpoint stops working on 2027-06-16', async () => {
    let FreshService;
    jest.isolateModules(() => {
      ({ SharpApiProductIntroService: FreshService } = require('../src'));
    });
    const service = new FreshService('test-api-key');
    jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    await service.generateProductIntro('Smart watch');
    await service.generateProductIntro('Smart watch');

    expect(console.warn).toHaveBeenCalledTimes(1);
    expect(console.warn.mock.calls[0][0]).toContain('2027-06-16');
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiProductIntroService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-product-intro/${version}`);
  });
});
