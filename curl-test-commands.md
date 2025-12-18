# Test Commands for All APIs

Substitua `{BASE_URL}` pela URL da sua API (ex: http://localhost:3001 ou https://sua-api.vercel.app)

---

## 1. UUID/GUID Generator API

```bash
# Gerar UUID v4 padrão
curl -X GET "{BASE_URL}/"

# Gerar UUID v4
curl -X GET "{BASE_URL}/api/v4"

# Gerar múltiplos UUIDs
curl -X GET "{BASE_URL}/api/batch?count=5"

# Validar formato UUID (válido)
curl -X GET "{BASE_URL}/api/validate?uuid=550e8400-e29b-41d4-a716-446655440000"

# Validar formato UUID (inválido)
curl -X GET "{BASE_URL}/api/validate?uuid=uuid-invalido"

# Gerar 10 UUIDs
curl -X GET "{BASE_URL}/api/batch?count=10"

# Gerar UUID com count máximo (100)
curl -X GET "{BASE_URL}/api/batch?count=100"
```

---

## 2. JWT Token Generator API

```bash
# Gerar JWT com payload padrão
curl -X GET "{BASE_URL}/"

# Gerar JWT com secret customizado
curl -X GET "{BASE_URL}/?secret=meu-segredo-super-secreto"

# Gerar JWT com payload customizado
curl -X POST "{BASE_URL}/api/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "payload": {
      "sub": "user456",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "role": "admin"
    },
    "secret": "my-secret-key",
    "expiresIn": "24h",
    "algorithm": "HS256"
  }'

# Validar JWT token
curl -X GET "{BASE_URL}/api/validate?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c&secret=your-secret-key-change-in-production"

# Decodificar JWT sem verificação
curl -X GET "{BASE_URL}/api/decode?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"

# Gerar chave secreta aleatória (32 bytes)
curl -X GET "{BASE_URL}/api/generate-secret?length=32"

# Gerar chave secreta aleatória (64 bytes)
curl -X GET "{BASE_URL}/api/generate-secret?length=64"

# Gerar JWT com expiração curta
curl -X POST "{BASE_URL}/api/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "payload": {
      "sub": "temp-user",
      "session": "temp"
    },
    "secret": "temp-secret",
    "expiresIn": "5m"
  }'
```

---

## 3. Hash Generator API

```bash
# Gerar todos os tipos de hash para texto padrão
curl -X GET "{BASE_URL}/"

# Gerar todos os hashes para texto customizado
curl -X GET "{BASE_URL}/?text=Hello%20World"

# Gerar hash MD5
curl -X GET "{BASE_URL}/api/md5?text=teste123"

# Gerar hash SHA256
curl -X GET "{BASE_URL}/api/sha256?text=teste123"

# Gerar hash SHA512
curl -X GET "{BASE_URL}/api/sha512?text=teste123"

# Gerar hash MD5 de texto vazio
curl -X GET "{BASE_URL}/api/md5?text="

# Gerar hash com caracteres especiais
curl -X GET "{BASE_URL}/api/sha256?text=senha@2024!#$"

# Batch processing - múltiplos textos
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "texts": ["texto1", "texto2", "texto3"],
    "algorithm": "sha256"
  }'

# Batch com MD5
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "texts": ["password1", "password2", "password3"],
    "algorithm": "md5"
  }'

# Simular hash de arquivo
curl -X GET "{BASE_URL}/api/file?text=conteudo%20do%20arquivo&algorithm=sha256"

# Comparar dois textos (iguais)
curl -X GET "{BASE_URL}/api/compare?text1=hello&text2=hello&algorithm=sha256"

# Comparar dois textos (diferentes)
curl -X GET "{BASE_URL}/api/compare?text1=hello&text2=world&algorithm=sha256"

# Comparar com MD5
curl -X GET "{BASE_URL}/api/compare?text1=teste&text2=teste&algorithm=md5"
```

---

## 4. Base64 Encode/Decode API

```bash
# Codificar texto padrão
curl -X GET "{BASE_URL}/"

# Codificar texto customizado
curl -X GET "{BASE_URL}/api/encode?text=Hello%20World"

# Decodificar Base64
curl -X GET "{BASE_URL}/api/decode?encoded=SGVsbG8gV29ybGQ="

# Codificar texto com caracteres especiais
curl -X GET "{BASE_URL}/api/encode?text=Senha@2024!#$%&"

# Decodificar Base64 com caracteres especiais
curl -X GET "{BASE_URL}/api/decode?encoded=U2VuaGFAMjAyNSEjJCUm"

# Validar string Base64 (válida)
curl -X GET "{BASE_URL}/api/validate?encoded=SGVsbG8gV29ybGQ="

# Validar string Base64 (inválida)
curl -X GET "{BASE_URL}/api/validate?encoded=base64-invalido!"

# Batch encode
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "operation": "encode",
    "inputs": ["texto1", "texto2", "texto3"]
  }'

# Batch decode
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "operation": "decode",
    "inputs": ["dGV4dG8x", "dGV4dG8y", "dGV4dG8z"]
  }'

# URL-safe encode
curl -X GET "{BASE_URL}/api/url-safe?text=Hello+World&operation=encode"

# URL-safe decode
curl -X GET "{BASE_URL}/api/url-safe?text=SGVsbG9Xb3JsZA&operation=decode"

# Codificar texto longo
curl -X GET "{BASE_URL}/api/encode?text=Este%20%C3%A9%20um%20texto%20muito%20longo%20com%20acentua%C3%A7%C3%A3o%20e%20caracteres%20especiais%20!@#$%25%5E%26*()"

# Testar com string vazia
curl -X GET "{BASE_URL}/api/encode?text="
```

---

## 5. Unit Converter API

```bash
# Conversão padrão (kg para lb)
curl -X GET "{BASE_URL}/"

# Converter kg para lb
curl -X GET "{BASE_URL}/api/convert?value=1&from=kg&to=lb&category=weight"

# Converter km para milhas
curl -X GET "{BASE_URL}/api/convert?value=100&from=km&to=mi&category=distance"

# Converter Celsius para Fahrenheit
curl -X GET "{BASE_URL}/api/convert?value=0&from=celsius&to=fahrenheit&category=temperature"

# Converter litros para galões
curl -X GET "{BASE_URL}/api/convert?value=1&from=l&to=gal&category=volume"

# Converter km/h para mph
curl -X GET "{BASE_URL}/api/convert?value=120&from=km/h&to=mph&category=speed"

# Listar todas as categorias e unidades
curl -X GET "{BASE_URL}/api/categories"

# Batch conversions
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "conversions": [
      {"value": 1, "from": "kg", "to": "lb", "category": "weight"},
      {"value": 100, "from": "km", "to": "mi", "category": "distance"},
      {"value": 25, "from": "celsius", "to": "fahrenheit", "category": "temperature"}
    ]
  }'

# Conversões comuns
curl -X GET "{BASE_URL}/api/common"

# Converter gramas para onças
curl -X GET "{BASE_URL}/api/convert?value=500&from=g&to=oz&category=weight"

# Converter metros para pés
curl -X GET "{BASE_URL}/api/convert?value=10&from=m&to=ft&category=distance"

# Converter polegadas para centímetros
curl -X GET "{BASE_URL}/api/convert?value=12&from=in&to=cm&category=distance"

# Converter Kelvin para Celsius
curl -X GET "{BASE_URL}/api/convert?value=273.15&from=kelvin&to=celsius&category=temperature"

# Converter mililitros para xícaras
curl -X GET "{BASE_URL}/api/convert?value=240&from=ml&to=cup&category=volume"

# Converter nós para km/h
curl -X GET "{BASE_URL}/api/convert?value=50&from=knot&to=km/h&category=speed"
```

---

## 6. Timestamp Converter API

```bash
# Obter timestamp atual
curl -X GET "{BASE_URL}/"

# Converter timestamp para data legível
curl -X GET "{BASE_URL}/api/to-date?timestamp=1609459200"

# Converter timestamp específico (01/01/2021)
curl -X GET "{BASE_URL}/api/to-date?timestamp=1609459200&timezone=America/Sao_Paulo"

# Converter data para timestamp
curl -X GET "{BASE_URL}/api/to-timestamp?date=2021-01-01"

# Converter data formatada para timestamp
curl -X GET "{BASE_URL}/api/to-timestamp?date=2021-01-01T00:00:00Z"

# Converter timestamp atual com timezone
curl -X GET "{BASE_URL}/api/to-date?timestamp=$(date +%s)&timezone=America/Sao_Paulo"

# Batch conversions para datas
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "operation": "to-date",
    "inputs": ["1609459200", "1640995200", "1672531200"],
    "timezone": "UTC"
  }'

# Batch conversions para timestamps
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "operation": "to-timestamp",
    "inputs": ["2021-01-01", "2022-01-01", "2023-01-01"],
    "timezone": "UTC"
  }'

# Obter múltiplos formatos de data
curl -X GET "{BASE_URL}/api/formats?timestamp=1609459200"

# Diferença entre timestamps
curl -X GET "{BASE_URL}/api/difference?timestamp1=1609459200&timestamp2=1640995200"

# Diferença entre datas próximas
curl -X GET "{BASE_URL}/api/difference?timestamp1=1609459200&timestamp2=1609545600"

# Converter timestamp de ano bissexto
curl -X GET "{BASE_URL}/api/to-date?timestamp=1582934400"

# Converter data no formato YYYYMMDD
curl -X GET "{BASE_URL}/api/to-timestamp?date=20210101"

# Converter com timezone diferente
curl -X GET "{BASE_URL}/api/to-date?timestamp=1609459200&timezone=America/New_York"

# Converter timestamp futuro
curl -X GET "{BASE_URL}/api/to-date?timestamp=1735689600"
```

---

## 7. DNS Lookup API

```bash
# Lookup DNS padrão (example.com)
curl -X GET "{BASE_URL}/"

# Lookup DNS com domínio customizado
curl -X GET "{BASE_URL}/api/lookup?domain=google.com&type=A"

# Lookup de registro A
curl -X GET "{BASE_URL}/api/lookup?domain=github.com&type=A"

# Lookup de registro AAAA (IPv6)
curl -X GET "{BASE_URL}/api/lookup?domain=google.com&type=AAAA"

# Lookup de registro MX
curl -X GET "{BASE_URL}/api/lookup?domain=gmail.com&type=MX"

# Lookup de registro TXT
curl -X GET "{BASE_URL}/api/lookup?domain=google.com&type=TXT"

# Lookup de registro NS
curl -X GET "{BASE_URL}/api/lookup?domain=google.com&type=NS"

# Lookup de registro CNAME
curl -X GET "{BASE_URL}/api/lookup?domain=www.google.com&type=CNAME"

# Obter todos os registros DNS de um domínio
curl -X GET "{BASE_URL}/api/all?domain=google.com"

# Batch DNS lookups
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["google.com", "github.com", "stackoverflow.com"],
    "type": "A"
  }'

# Reverse DNS lookup
curl -X GET "{BASE_URL}/api/reverse?ip=8.8.8.8"

# Reverse DNS lookup de IP conhecido
curl -X GET "{BASE_URL}/api/reverse?ip=1.1.1.1"

# Listar tipos de registros disponíveis
curl -X GET "{BASE_URL}/api/types"

# Lookup de domínio brasileiro
curl -X GET "{BASE_URL}/api/lookup?domain=gov.br&type=NS"

# Lookup de registro SOA
curl -X GET "{BASE_URL}/api/lookup?domain=google.com&type=SOA"

# Batch com diferentes tipos de registros
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{
    "domains": ["google.com", "gmail.com"],
    "type": "MX"
  }'

# Testar domínio que não existe
curl -X GET "{BASE_URL}/api/lookup?domain=dominio-inexistente-12345.com&type=A"

# Reverse lookup de IP inválido
curl -X GET "{BASE_URL}/api/reverse?ip=999.999.999.999"
```

---

## Testes de Erro (Comuns para todas as APIs)

```bash
# Testar endpoint que não existe
curl -X GET "{BASE_URL}/endpoint-inexistente"

# Testar método não permitido (se aplicável)
curl -X POST "{BASE_URL}/api/encode" \
  -H "Content-Type: application/json" \
  -d '{"invalid": "data"}'

# Testar com parâmetros inválidos
curl -X GET "{BASE_URL}/api/convert?value=invalido&from=kg&to=lb&category=weight"

# Testar JSON inválido em POST
curl -X POST "{BASE_URL}/api/batch" \
  -H "Content-Type: application/json" \
  -d '{"json": invalido}'
```

---

## Scripts de Teste Automatizado

### Testar todas as APIs localmente:
```bash
# Substitua as portas conforme necessário
BASE_URL1="http://localhost:3001"
BASE_URL2="http://localhost:3002"
BASE_URL3="http://localhost:3003"
BASE_URL4="http://localhost:3004"
BASE_URL5="http://localhost:3005"
BASE_URL6="http://localhost:3006"
BASE_URL7="http://localhost:3007"

# Testar cada API
curl -X GET "$BASE_URL1/api/batch?count=3"
curl -X GET "$BASE_URL2/api"
curl -X GET "$BASE_URL3/api?text=test"
curl -X GET "$BASE_URL4/api/encode?text=test"
curl -X GET "$BASE_URL5/api/convert?value=1&from=kg&to=lb&category=weight"
curl -X GET "$BASE_URL6/api/to-date?timestamp=1609459200"
curl -X GET "$BASE_URL7/api/lookup?domain=google.com&type=A"
```

### Testar APIs em produção (Vercel):
```bash
# Substitua pelos seus URLs do Vercel
UUID_URL="https://uuid-api.vercel.app"
JWT_URL="https://jwt-api.vercel.app"
HASH_URL="https://hash-api.vercel.app"
BASE64_URL="https://base64-api.vercel.app"
UNIT_URL="https://unit-converter-api.vercel.app"
TIMESTAMP_URL="https://timestamp-api.vercel.app"
DNS_URL="https://dns-api.vercel.app"

# Testar endpoints principais
curl -X GET "$UUID_URL/api/batch?count=3"
curl -X GET "$JWT_URL/api"
curl -X GET "$HASH_URL/api?text=test"
curl -X GET "$BASE64_URL/api/encode?text=test"
curl -X GET "$UNIT_URL/api/convert?value=1&from=kg&to=lb&category=weight"
curl -X GET "$TIMESTAMP_URL/api/to-date?timestamp=1609459200"
curl -X GET "$DNS_URL/api/lookup?domain=google.com&type=A"
```

---

## Dicas de Uso:

1. **Substitua `{BASE_URL}`** pela URL real da sua API
2. **Use aspas** ao redor da URL para evitar problemas com caracteres especiais
3. **Teste endpoints individualmente** antes de usar em produção
4. **Verifique os códigos de status** HTTP nas respostas
5. **Use ferramentas como `jq`** para formatar respostas JSON: `curl ... | jq .`
6. **Adicione `-v`** ao curl para ver detalhes da requisição HTTP
7. **Use `-i`** para ver os headers de resposta

### Exemplo com jq para formatar JSON:
```bash
curl -s "{BASE_URL}/api/batch?count=3" | jq .
```

### Exemplo verbose:
```bash
curl -v "{BASE_URL}/api/convert?value=1&from=kg&to=lb&category=weight"
```