# 🚀 Unified Development Tools API

Uma API unificada que combina 7 ferramentas essenciais de desenvolvimento em um único endpoint.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Endpoints](#endpoints)
- [Como Usar](#como-usar)
- [Exemplos](#exemplos)
- [Deploy](#deploy)
- [Testes](#testes)

---

## 🎯 Visão Geral

Esta API unifica as seguintes ferramentas:

1. **UUID Generator** - Gera UUIDs v4
2. **JWT Generator** - Cria e valida tokens JWT
3. **Hash Generator** - Gera hashes MD5, SHA1, SHA256, SHA512
4. **Base64 Encode/Decode** - Codifica e decodifica Base64
5. **Unit Converter** - Converte unidades de medida
6. **Timestamp Converter** - Converte timestamps e datas
7. **DNS Lookup** - Consultas DNS

### URL Base
```
Local: http://localhost:3000
Produção: https://sua-api-unificada.vercel.app
```

---

## 🛠️ Endpoints

### 🔍 Informações da API
```
GET /api
```

Retorna informações sobre a API e endpoints disponíveis.

---

### 1. UUID Generator (`/api/uuid/*`)

#### Gerar UUID
```bash
GET /api/uuid
```

#### Gerar múltiplos UUIDs
```bash
GET /api/uuid/batch?count=5
```

#### Validar UUID
```bash
GET /api/uuid/validate?uuid=550e8400-e29b-41d4-a716-446655440000
```

---

### 2. JWT Generator (`/api/jwt/*`)

#### Gerar JWT padrão
```bash
GET /api/jwt
```

#### Gerar JWT customizado (POST)
```bash
POST /api/jwt/generate
Content-Type: application/json

{
  "payload": {
    "sub": "user123",
    "name": "John Doe"
  },
  "secret": "my-secret",
  "expiresIn": "24h"
}
```

#### Validar JWT
```bash
GET /api/jwt/validate?token=TOKEN&secret=SECRET
```

#### Decodificar JWT
```bash
GET /api/jwt/decode?token=TOKEN
```

---

### 3. Hash Generator (`/api/hash/*`)

#### Gerar todos os hashes
```bash
GET /api/hash?text=Hello%20World
```

#### Gerar hash específico
```bash
GET /api/hash/md5?text=test
GET /api/hash/sha256?text=test
GET /api/hash/sha512?text=test
```

---

### 4. Base64 Encode/Decode (`/api/base64/*`)

#### Codificar texto
```bash
GET /api/base64/encode?text=Hello%20World
```

#### Decodificar Base64
```bash
GET /api/base64/decode?encoded=SGVsbG8gV29ybGQ=
```

#### Codificar e decodificar (padrão)
```bash
GET /api/base64?text=test
```

---

### 5. Unit Converter (`/api/unit/*`)

#### Converter unidades
```bash
GET /api/unit/convert?value=1&from=kg&to=lb&category=weight
```

#### Listar categorias
```bash
GET /api/unit/categories
```

#### Conversão padrão
```bash
GET /api/unit?value=1&from=kg&to=lb&category=weight
```

**Categorias disponíveis:**
- `weight`: kg, lb, g, oz, ton
- `distance`: m, km, mi, ft, in, cm, mm, yd
- `temperature`: celsius, fahrenheit, kelvin
- `volume`: l, ml, gal, qt, pt, cup, floz
- `speed`: m/s, km/h, mph, ft/s, knot

---

### 6. Timestamp Converter (`/api/timestamp/*`)

#### Timestamp atual
```bash
GET /api/timestamp
```

#### Converter timestamp para data
```bash
GET /api/timestamp/to-date?timestamp=1609459200&timezone=UTC
```

#### Converter data para timestamp
```bash
GET /api/timestamp/to-timestamp?date=2021-01-01&timezone=UTC
```

---

### 7. DNS Lookup (`/api/dns/*`)

#### Lookup DNS padrão
```bash
GET /api/dns?domain=example.com
```

#### Lookup específico
```bash
GET /api/dns/lookup?domain=google.com&type=A
```

#### Listar tipos de registros
```bash
GET /api/dns/types
```

**Tipos de registros disponíveis:**
- `A` - Endereço IPv4
- `AAAA` - Endereço IPv6
- `MX` - Mail exchange
- `TXT` - Registros de texto
- `NS` - Name server
- `CNAME` - Canonical name
- `SOA` - Start of authority
- `PTR` - Pointer record

---

## 💡 Como Usar

### Exemplo Rápido
```bash
# Gerar UUID
curl "https://sua-api.vercel.app/api/uuid"

# Converter kg para lb
curl "https://sua-api.vercel.app/api/unit/convert?value=1&from=kg&to=lb&category=weight"

# Gerar hash SHA256
curl "https://sua-api.vercel.app/api/hash/sha256?text=test"
```

### Resposta Padrão
Todas as respostas seguem este formato:
```json
{
  "success": true,
  "data": {
    // dados específicos do endpoint
  },
  "timestamp": "2025-12-18T21:06:23.203Z"
}
```

### Resposta de Erro
```json
{
  "success": false,
  "error": "Mensagem de erro",
  "timestamp": "2025-12-18T21:06:23.203Z"
}
```

---

## 🧪 Exemplos Práticos

### 1. Workflow de Autenticação
```bash
# 1. Gerar JWT para usuário
curl -X POST "https://sua-api.vercel.app/api/jwt/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "payload": {
      "sub": "user123",
      "name": "João Silva",
      "role": "admin"
    },
    "secret": "seu-segredo",
    "expiresIn": "24h"
  }'

# 2. Validar token
curl "https://sua-api.vercel.app/api/jwt/validate?token=TOKEN_AQUI&secret=seu-segredo"
```

### 2. Processamento de Dados
```bash
# 1. Codificar dados em Base64
curl "https://sua-api.vercel.app/api/base64/encode?text=dados%20sensiveis"

# 2. Gerar hash para verificação
curl "https://sua-api.vercel.app/api/hash/sha256?text=dados%20sensiveis"

# 3. Gerar ID único
curl "https://sua-api.vercel.app/api/uuid"
```

### 3. Conversões Úteis
```bash
# Converter temperatura
curl "https://sua-api.vercel.app/api/unit/convert?value=25&from=celsius&to=fahrenheit&category=temperature"

# Converter timestamp
curl "https://sua-api.vercel.app/api/timestamp/to-date?timestamp=$(date +%s)"

# Consultar DNS
curl "https://sua-api.vercel.app/api/dns/lookup?domain=github.com&type=A"
```

---

## 🚀 Deploy

### Local
```bash
# Clonar repositório
git clone <repositório>
cd unified-api

# Instalar dependências
bun install

# Executar
bun start
```

### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy de produção
vercel --prod
```

### Variáveis de Ambiente (Opcional)
```bash
PORT=3000
JWT_SECRET=seu-segredo-padrao
```

---

## 🧪 Testes

### Teste Manual
```bash
# Testar endpoint principal
curl "http://localhost:3000/api"

# Testar cada módulo
curl "http://localhost:3000/api/uuid"
curl "http://localhost:3000/api/hash?text=test"
curl "http://localhost:3000/api/base64/encode?text=test"
curl "http://localhost:3000/api/unit/convert?value=1&from=kg&to=lb&category=weight"
curl "http://localhost:3000/api/timestamp"
curl "http://localhost:3000/api/dns?domain=example.com"
```

### Script de Teste Automatizado
```bash
#!/bin/bash
BASE_URL="http://localhost:3000"

echo "🧪 Testing Unified API..."

# Testar todos os endpoints
curl -s "$BASE_URL/api" | jq .
curl -s "$BASE_URL/api/uuid/batch?count=3" | jq .
curl -s "$BASE_URL/api/hash?text=test" | jq .
curl -s "$BASE_URL/api/base64/encode?text=test" | jq .
curl -s "$BASE_URL/api/unit/convert?value=1&from=kg&to=lb&category=weight" | jq .
curl -s "$BASE_URL/api/timestamp/to-date?timestamp=1609459200" | jq .
curl -s "$BASE_URL/api/dns/lookup?domain=google.com&type=A" | jq .

echo "✅ Tests completed!"
```

---

## 📊 Estatísticas da API

- **7 módulos** integrados
- **40+ endpoints** disponíveis
- **1 endpoint base** para todos os serviços
- **CORS habilitado** para aplicações web
- **Respostas JSON** consistentes
- **Tratamento de erros** robusto
- **Timeout configurado** para 10 segundos

---

## 🔧 Características Técnicas

### Performance
- **Node.js/Bun runtime** para alta performance
- **Async/await** para operações não bloqueantes
- **Cache DNS** integrado
- **Processamento em memória** para respostas rápidas

### Segurança
- **CORS configurado** para domínios específicos
- **Validação de entrada** em todos os endpoints
- **Sanitização de parâmetros**
- **Tratamento seguro de erros**

### Escalabilidade
- **Serverless ready** (Vercel, AWS Lambda)
- **Horizontal scaling** automático
- **Load balancing** nativo
- **Zero cold start** com keep-alive

---

## 📝 Melhorias Futuras

- [ ] Rate limiting
- [ ] API key authentication
- [ ] Cache Redis
- [ ] Logging avançado
- [ ] Metrics e monitoring
- [ ] GraphQL support
- [ ] WebSocket endpoints
- [ ] File upload/download

---

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Add nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

## 📄 Licença

MIT License - Livre para uso comercial e pessoal.

---

## 📞 Suporte

- **Issues**: [GitHub Issues](https://github.com/seu-usuario/unified-api/issues)
- **Email**: seu-email@exemplo.com
- **Discord**: [Servidor de Suporte](https://discord.gg/servidor)

---

**🎉 Happy Coding with Unified API!**