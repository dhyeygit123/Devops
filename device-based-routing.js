export const handler = async (event) => {
  const request = event.Records[0].cf.request;
  const isMobile = request.headers['cloudfront-is-mobile-viewer']?.[0]?.value === 'true';
  
  const originDomain = isMobile 
    ? 'integration.d1pba7hj59hd0j.amplifyapp.com'  // Mobile
    : 'integration.dk1gwx4pm2kz1.amplifyapp.com';  // Web

  request.origin = {
    custom: {
      domainName: originDomain,
      port: 443,
      protocol: 'https',
      path: '',
      sslProtocols: ['TLSv1.2'],
      readTimeout: 30,
      keepaliveTimeout: 5,
      customHeaders: {}
    }
  };

  request.headers['host'] = [{ key: 'host', value: originDomain }];
  return request;
};
