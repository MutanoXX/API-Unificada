import { createServer } from 'http';
import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import { createHash } from 'crypto';
import { promises as dnsPromises } from 'dns';

// Utility functions
const generateHash = (text, algorithm) => {
  return createHash(algorithm).update(text).digest('hex');
};

const unixToReadable = (timestamp, timezone = 'UTC') => {
  const date = new Date(timestamp * 1000);
  const options = {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };
  
  return {
    iso: date.toISOString(),
    local: date.toLocaleString('en-US', options),
    date: date.toLocaleDateString('en-US', { timeZone: timezone }),
    time: date.toLocaleTimeString('en-US', { timeZone: timezone }),
    timezone: timezone
  };
};

const readableToUnix = (dateString, timezone = 'UTC') => {
  try {
    let date;
    
    if (/^\d{8}$/.test(dateString)) {
      const year = dateString.substring(0, 4);
      const month = dateString.substring(4, 6) - 1;
      const day = dateString.substring(6, 8);
      date = new Date(year, month, day);
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      date = new Date(dateString);
    } else {
      date = new Date(dateString);
    }
    
    if (isNaN(date.getTime())) {
      throw new Error('Invalid date format');
    }
    
    return {
      timestamp: Math.floor(date.getTime() / 1000),
      milliseconds: date.getTime(),
      iso: date.toISOString(),
      local: date.toLocaleString('en-US', { timeZone: timezone }),
      timezone: timezone
    };
  } catch (error) {
    throw new Error('Invalid date format');
  }
};

const convertUnit = (value, fromUnit, toUnit, category) => {
  const conversions = {
    weight: {
      kg: { to: 1, from: 1 },
      lb: { to: 2.20462, from: 0.453592 },
      g: { to: 1000, from: 0.001 },
      oz: { to: 35.274, from: 0.0283495 },
      ton: { to: 0.001, from: 1000 }
    },
    distance: {
      m: { to: 1, from: 1 },
      km: { to: 0.001, from: 1000 },
      mi: { to: 0.000621371, from: 1609.34 },
      ft: { to: 3.28084, from: 0.3048 },
      in: { to: 39.3701, from: 0.0254 },
      cm: { to: 100, from: 0.01 },
      mm: { to: 1000, from: 0.001 },
      yd: { to: 1.09361, from: 0.9144 }
    },
    temperature: {
      celsius: {
        to: (value) => value,
        from: (value) => value
      },
      fahrenheit: {
        to: (value) => (value * 9/5) + 32,
        from: (value) => (value - 32) * 5/9
      },
      kelvin: {
        to: (value) => value + 273.15,
        from: (value) => value - 273.15
      }
    },
    volume: {
      l: { to: 1, from: 1 },
      ml: { to: 1000, from: 0.001 },
      gal: { to: 0.264172, from: 3.78541 },
      qt: { to: 1.05669, from: 0.946353 },
      pt: { to: 2.11338, from: 0.473176 },
      cup: { to: 4.22675, from: 0.236588 },
      floz: { to: 33.814, from: 0.0295735 }
    },
    speed: {
      'm/s': { to: 1, from: 1 },
      'km/h': { to: 3.6, from: 0.277778 },
      'mph': { to: 2.23694, from: 0.44704 },
      'ft/s': { to: 3.28084, from: 0.3048 },
      knot: { to: 1.94384, from: 0.514444 }
    }
  };

  const categoryConversions = conversions[category];
  
  if (!categoryConversions || !categoryConversions[fromUnit] || !categoryConversions[toUnit]) {
    throw new Error(`Invalid units for category: ${category}`);
  }

  if (category === 'temperature') {
    const celsiusValue = categoryConversions[fromUnit].from(parseFloat(value));
    const result = categoryConversions[toUnit].to(celsiusValue);
    return result;
  } else {
    const baseValue = parseFloat(value) / categoryConversions[fromUnit].to;
    const result = baseValue * categoryConversions[toUnit].to;
    return result;
  }
};

const performDnsLookup = async (domain, recordType = 'A') => {
  const results = {
    domain: domain,
    record_type: recordType,
    records: [],
    error: null,
    timestamp: new Date().toISOString()
  };

  try {
    switch (recordType.toUpperCase()) {
      case 'A':
        results.records = await dnsPromises.resolve4(domain);
        break;
      case 'AAAA':
        results.records = await dnsPromises.resolve6(domain);
        break;
      case 'MX':
        results.records = await dnsPromises.resolveMx(domain);
        break;
      case 'TXT':
        results.records = await dnsPromises.resolveTxt(domain);
        results.records = results.records.map(record => Array.isArray(record) ? record.join('') : record);
        break;
      case 'NS':
        results.records = await dnsPromises.resolveNs(domain);
        break;
      case 'CNAME':
        results.records = await dnsPromises.resolveCname(domain);
        break;
      case 'SOA':
        results.records = await dnsPromises.resolveSoa(domain);
        break;
      case 'PTR':
        results.records = await dnsPromises.resolvePtr(domain);
        break;
      default:
        throw new Error(`Unsupported record type: ${recordType}`);
    }
  } catch (error) {
    results.error = error.message;
  }

  return results;
};

const server = createServer(async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const pathParts = path.split('/').filter(part => part);

  try {
    // Main endpoint - API info
    if (path === '/' || path === '/api') {
      const apiInfo = {
        name: "Unified Development Tools API",
        version: "1.0.0",
        endpoints: {
          uuid: "/api/uuid/*",
          jwt: "/api/jwt/*",
          hash: "/api/hash/*",
          base64: "/api/base64/*",
          unit: "/api/unit/*",
          timestamp: "/api/timestamp/*",
          dns: "/api/dns/*"
        },
        timestamp: new Date().toISOString()
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        data: apiInfo
      }));
      return;
    }

    // UUID Generator endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'uuid') {
      if (pathParts.length === 2) {
        // Generate UUID v4
        const uuid = randomUUID();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            uuid: uuid,
            version: 4,
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'batch') {
        const count = Math.min(parseInt(url.searchParams.get('count') || '5'), 100);
        const uuids = [];
        for (let i = 0; i < count; i++) {
          uuids.push(randomUUID());
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            uuids: uuids,
            count: uuids.length,
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'validate') {
        const uuidToValidate = url.searchParams.get('uuid');
        if (!uuidToValidate) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'UUID parameter is required'
          }));
          return;
        }
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        const isValid = uuidRegex.test(uuidToValidate);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            uuid: uuidToValidate,
            isValid: isValid,
            timestamp: new Date().toISOString()
          }
        }));
      }
      return;
    }

    // JWT Generator endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'jwt') {
      const DEFAULT_SECRET = 'your-secret-key-change-in-production';
      
      if (pathParts.length === 2) {
        const payload = {
          sub: 'user123',
          name: 'John Doe',
          iat: Math.floor(Date.now() / 1000),
          exp: Math.floor(Date.now() / 1000) + (60 * 60)
        };
        const secret = url.searchParams.get('secret') || DEFAULT_SECRET;
        const token = jwt.sign(payload, secret, { algorithm: 'HS256' });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            token: token,
            payload: payload,
            algorithm: 'HS256',
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'generate') {
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });
        req.on('end', () => {
          try {
            const data = JSON.parse(body || '{}');
            const payload = data.payload || {};
            const secret = data.secret || DEFAULT_SECRET;
            const expiresIn = data.expiresIn || '1h';
            const token = jwt.sign(payload, secret, { expiresIn });
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              success: true,
              data: {
                token: token,
                payload: payload,
                expiresIn: expiresIn,
                timestamp: new Date().toISOString()
              }
            }));
          } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
              success: false,
              error: 'Invalid JSON payload'
            }));
          }
        });
      } else if (pathParts[2] === 'validate') {
        const token = url.searchParams.get('token');
        const secret = url.searchParams.get('secret') || DEFAULT_SECRET;
        if (!token) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Token parameter is required'
          }));
          return;
        }
        try {
          const decoded = jwt.verify(token, secret);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              valid: true,
              decoded: decoded,
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              valid: false,
              error: error.message,
              timestamp: new Date().toISOString()
            }
          }));
        }
      } else if (pathParts[2] === 'decode') {
        const token = url.searchParams.get('token');
        if (!token) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Token parameter is required'
          }));
          return;
        }
        try {
          const decoded = jwt.decode(token, { complete: true });
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              decoded: decoded,
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Invalid token format'
          }));
        }
      }
      return;
    }

    // Hash Generator endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'hash') {
      if (pathParts.length === 2) {
        const text = url.searchParams.get('text') || 'Hello World';
        const hashes = {
          md5: generateHash(text, 'md5'),
          sha1: generateHash(text, 'sha1'),
          sha256: generateHash(text, 'sha256'),
          sha512: generateHash(text, 'sha512')
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            text: text,
            hashes: hashes,
            timestamp: new Date().toISOString()
          }
        }));
      } else if (['md5', 'sha1', 'sha256', 'sha512'].includes(pathParts[2])) {
        const text = url.searchParams.get('text');
        if (!text) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Text parameter is required'
          }));
          return;
        }
        const hash = generateHash(text, pathParts[2]);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            text: text,
            algorithm: pathParts[2],
            hash: hash,
            timestamp: new Date().toISOString()
          }
        }));
      }
      return;
    }

    // Base64 endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'base64') {
      if (pathParts[2] === 'encode') {
        const text = url.searchParams.get('text');
        if (!text) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Text parameter is required'
          }));
          return;
        }
        const encoded = Buffer.from(text, 'utf8').toString('base64');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            original: text,
            encoded: encoded,
            length: {
              original: text.length,
              encoded: encoded.length
            },
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'decode') {
        const encoded = url.searchParams.get('encoded');
        if (!encoded) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Encoded parameter is required'
          }));
          return;
        }
        try {
          const decoded = Buffer.from(encoded, 'base64').toString('utf8');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              encoded: encoded,
              decoded: decoded,
              length: {
                encoded: encoded.length,
                decoded: decoded.length
              },
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Invalid Base64 string'
          }));
        }
      } else if (pathParts.length === 2) {
        const text = url.searchParams.get('text') || 'Hello World';
        const encoded = Buffer.from(text, 'utf8').toString('base64');
        const decoded = Buffer.from(encoded, 'base64').toString('utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            original: text,
            encoded: encoded,
            decoded: decoded,
            timestamp: new Date().toISOString()
          }
        }));
      }
      return;
    }

    // Unit Converter endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'unit') {
      if (pathParts[2] === 'convert') {
        const value = url.searchParams.get('value');
        const from = url.searchParams.get('from');
        const to = url.searchParams.get('to');
        const category = url.searchParams.get('category');
        
        if (!value || !from || !to || !category) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Value, from, to, and category parameters are required'
          }));
          return;
        }
        
        try {
          const result = convertUnit(value, from, to, category);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              value: parseFloat(value),
              from: from,
              to: to,
              category: category,
              result: Math.round(result * 1000000) / 1000000,
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: error.message
          }));
        }
      } else if (pathParts[2] === 'categories') {
        const categories = {
          weight: ['kg', 'lb', 'g', 'oz', 'ton'],
          distance: ['m', 'km', 'mi', 'ft', 'in', 'cm', 'mm', 'yd'],
          temperature: ['celsius', 'fahrenheit', 'kelvin'],
          volume: ['l', 'ml', 'gal', 'qt', 'pt', 'cup', 'floz'],
          speed: ['m/s', 'km/h', 'mph', 'ft/s', 'knot']
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            categories: categories,
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts.length === 2) {
        const value = url.searchParams.get('value') || '1';
        const from = url.searchParams.get('from') || 'kg';
        const to = url.searchParams.get('to') || 'lb';
        const category = url.searchParams.get('category') || 'weight';
        
        try {
          const result = convertUnit(value, from, to, category);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              value: parseFloat(value),
              from: from,
              to: to,
              category: category,
              result: Math.round(result * 1000000) / 1000000,
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: error.message
          }));
        }
      }
      return;
    }

    // Timestamp Converter endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'timestamp') {
      if (pathParts.length === 2) {
        const now = Math.floor(Date.now() / 1000);
        const readable = unixToReadable(now);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            current_timestamp: now,
            current_date: readable,
            timestamp_ms: Date.now(),
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'to-date') {
        const timestamp = url.searchParams.get('timestamp');
        const timezone = url.searchParams.get('timezone') || 'UTC';
        
        if (!timestamp) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Timestamp parameter is required'
          }));
          return;
        }
        
        const ts = parseInt(timestamp);
        if (isNaN(ts)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Invalid timestamp format'
          }));
          return;
        }
        
        const readable = unixToReadable(ts, timezone);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            timestamp: ts,
            date: readable,
            timestamp_ms: ts * 1000,
            timezone: timezone,
            timestamp: new Date().toISOString()
          }
        }));
      } else if (pathParts[2] === 'to-timestamp') {
        const date = url.searchParams.get('date');
        const timezone = url.searchParams.get('timezone') || 'UTC';
        
        if (!date) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Date parameter is required'
          }));
          return;
        }
        
        try {
          const timestamp = readableToUnix(date, timezone);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: {
              date: date,
              timestamp: timestamp,
              timezone: timezone,
              timestamp: new Date().toISOString()
            }
          }));
        } catch (error) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: error.message
          }));
        }
      }
      return;
    }

    // DNS Lookup endpoints
    if (pathParts[0] === 'api' && pathParts[1] === 'dns') {
      if (pathParts.length === 2) {
        const domain = url.searchParams.get('domain') || 'example.com';
        try {
          const result = await performDnsLookup(domain, 'A');
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: result
          }));
        } catch (error) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: error.message
          }));
        }
      } else if (pathParts[2] === 'lookup') {
        const domain = url.searchParams.get('domain');
        const type = url.searchParams.get('type') || 'A';
        
        if (!domain) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: 'Domain parameter is required'
          }));
          return;
        }
        
        try {
          const result = await performDnsLookup(domain, type);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            data: result
          }));
        } catch (error) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: error.message
          }));
        }
      } else if (pathParts[2] === 'types') {
        const types = [
          { type: 'A', description: 'IPv4 address' },
          { type: 'AAAA', description: 'IPv6 address' },
          { type: 'MX', description: 'Mail exchange' },
          { type: 'TXT', description: 'Text records' },
          { type: 'NS', description: 'Name server' },
          { type: 'CNAME', description: 'Canonical name' },
          { type: 'SOA', description: 'Start of authority' },
          { type: 'PTR', description: 'Pointer record (reverse DNS)' }
        ];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          data: {
            record_types: types,
            timestamp: new Date().toISOString()
          }
        }));
      }
      return;
    }

    // 404 for unknown endpoints
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Endpoint not found',
      available_endpoints: {
        uuid: '/api/uuid/*',
        jwt: '/api/jwt/*',
        hash: '/api/hash/*',
        base64: '/api/base64/*',
        unit: '/api/unit/*',
        timestamp: '/api/timestamp/*',
        dns: '/api/dns/*'
      }
    }));

  } catch (error) {
    console.error('Error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Internal server error'
    }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Unified Development Tools API running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api`);
  console.log(`\n🔧 Available endpoints:`);
  console.log(`  UUID Generator:    /api/uuid/*`);
  console.log(`  JWT Generator:     /api/jwt/*`);
  console.log(`  Hash Generator:    /api/hash/*`);
  console.log(`  Base64 Encode/Decode: /api/base64/*`);
  console.log(`  Unit Converter:    /api/unit/*`);
  console.log(`  Timestamp Converter: /api/timestamp/*`);
  console.log(`  DNS Lookup:        /api/dns/*`);
});