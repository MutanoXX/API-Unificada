# 🧪 Unified API - Comandos cURL

Substitua `{BASE_URL}` pela URL da sua API unificada:
- Local: `http://localhost:3000`
- Produção: `https://sua-api-unificada.vercel.app`

---

## 🏠 Informações da API

```bash
# Informações gerais da API
curl -X GET "{BASE_URL}/api"

# Verificar se API está online
curl -s "{BASE_URL}/api" | jq -r '.data.name'
```

---

## 🔑 UUID Generator

```bash
# Gerar UUID único
curl -X GET "{BASE_URL}/api/uuid"

# Gerar múltiplos UUIDs
curl -X GET "{BASE_URL}/api/uuid/batch?count=5"

# Gerar 10 UUIDs
curl -X GET "{BASE_URL}/api/uuid/batch?count=10"

# Validar UUID (válido)
curl -X GET "{BASE_URL}/api/uuid/validate?uuid=550e8400-e29b-41d4-a716-446655440000"

# Validar UUID (inválido)
curl -X GET "{BASE_URL}/api/uuid/validate?uuid=uuid-invalido"

# Gerar UUID máximo (100)
curl -X GET "{BASE_URL}/api/uuid/batch?count=100"
```

---

## 🔐 JWT Generator

```bash
# Gerar JWT padrão
curl -X GET "{BASE_URL}/api/jwt"

# Gerar JWT com secret customizado
curl -X GET "{BASE_URL}/api/jwt?secret=meu-segredo-super-secreto"

# Gerar JWT com payload customizado
curl -X POST "{BASE_URL}/api/jwt/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "payload": {
      "sub": "user456",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "role": "admin",
      "permissions": ["read", "write", "delete"]
    },
    "secret": "my-secret-key-2024",
    "expiresIn": "24h"
  }'

# Validar JWT token
curl -X GET "{BASE_URL}/api/jwt/validate?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c&secret=your-secret-key-change-in-production"

# Decodificar JWT sem verificação
curl -X GET "{BASE_URL}/api/jwt/decode?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"

# Gerar JWT temporário (5 minutos)
curl -X POST "{BASE_URL}/api/jwt/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "payload": {
      "sub": "temp-user",
      "session": "temp-session-123",
      "type": "temporary"
    },
    "secret": "temp-secret",
    "expiresIn": "5m"
  }'
```

---

## 🔒 Hash Generator

```bash
# Gerar todos os hashes para texto
curl -X GET "{BASE_URL}/api/hash?text=Hello%20World"

# Gerar todos os hashes para texto customizado
curl -X GET "{BASE_URL}/api/hash?text=teste123"

# Gerar hash MD5
curl -X GET "{BASE_URL}/api/hash/md5?text=teste123"

# Gerar hash SHA1
curl -X GET "{BASE_URL}/api/hash/sha1?text=teste123"

# Gerar hash SHA256
curl -X GET "{BASE_URL}/api/hash/sha256?text=teste123"

# Gerar hash SHA512
curl -X GET "{BASE_URL}/api/hash/sha512?text=teste123"

# Gerar hash de senha
curl -X GET "{BASE_URL}/api/hash/sha256?text=senha@2024!#$"

# Gerar hash de texto vazio
curl -X GET "{BASE_URL}/api/hash/md5?text="

# Comparar hashes
curl -X GET "{BASE_URL}/api/hash/sha256?text=teste1"
curl -X GET "{BASE_URL}/api/hash/sha256?text=teste2"
```

---

## 📦 Base64 Encode/Decode

```bash
# Codificar e decodificar texto padrão
curl -X GET "{BASE_URL}/api/base64?text=Hello%20World"

# Codificar texto customizado
curl -X GET "{BASE_URL}/api/base64/encode?text=Hello%20World"

# Decodificar Base64
curl -X GET "{BASE_URL}/api/base64/decode?encoded=SGVsbG8gV29ybGQ="

# Codificar texto com caracteres especiais
curl -X GET "{BASE_URL}/api/base64/encode?text=Senha@2024!#$%&"

# Decodificar Base64 com caracteres especiais
curl -X GET "{BASE_URL}/api/base64/decode?encoded=U2VuaGEAMjAyNSEjJCUm"

# Codificar texto longo
curl -X GET "{BASE_URL}/api/base64/encode?text=Este%20%C3%A9%20um%20texto%20muito%20longo%20com%20acentua%C3%A7%C3%A3o"

# Testar com string vazia
curl -X GET "{BASE_URL}/api/base64/encode?text="

# Codificar JSON
curl -X GET "{BASE_URL}/api/base64/encode?text=%7B%22name%22%3A%22test%22%7D"
```

---

## ⚖️ Unit Converter

```bash
# Conversão padrão (kg para lb)
curl -X GET "{BASE_URL}/api/unit?value=1&from=kg&to=lb&category=weight"

# Converter kg para lb
curl -X GET "{BASE_URL}/api/unit/convert?value=1&from=kg&to=lb&category=weight"

# Converter km para milhas
curl -X GET "{BASE_URL}/api/unit/convert?value=100&from=km&to=mi&category=distance"

# Converter Celsius para Fahrenheit
curl -X GET "{BASE_URL}/api/unit/convert?value=0&from=celsius&to=fahrenheit&category=temperature"

# Converter litros para galões
curl -X GET "{BASE_URL}/api/unit/convert?value=1&from=l&to=gal&category=volume"

# Converter km/h para mph
curl -X GET "{BASE_URL}/api/unit/convert?value=120&from=km/h&to=mph&category=speed"

# Listar todas as categorias e unidades
curl -X GET "{BASE_URL}/api/unit/categories"

# Converter gramas para onças
curl -X GET "{BASE_URL}/api/unit/convert?value=500&from=g&to=oz&category=weight"

# Converter metros para pés
curl -X GET "{BASE_URL}/api/unit/convert?value=10&from=m&to=ft&category=distance"

# Converter polegadas para centímetros
curl -X GET "{BASE_URL}/api/unit/convert?value=12&from=in&to=cm&category=distance"

# Converter Kelvin para Celsius
curl -X GET "{BASE_URL}/api/unit/convert?value=273.15&from=kelvin&to=celsius&category=temperature"

# Converter mililitros para xícaras
curl -X GET "{BASE_URL}/api/unit/convert?value=240&from=ml&to=cup&category=volume"

# Converter nós para km/h
curl -X GET "{BASE_URL}/api/unit/convert?value=50&from=knot&to=km/h&category=speed"
```

---

## ⏰ Timestamp Converter

```bash
# Obter timestamp atual
curl -X GET "{BASE_URL}/api/timestamp"

# Converter timestamp para data legível
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=1609459200"

# Converter timestamp específico (01/01/2021)
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=1609459200&timezone=America/Sao_Paulo"

# Converter data para timestamp
curl -X GET "{BASE_URL}/api/timestamp/to-timestamp?date=2021-01-01"

# Converter data formatada para timestamp
curl -X GET "{BASE_URL}/api/timestamp/to-timestamp?date=2021-01-01T00:00:00Z"

# Converter timestamp atual com timezone
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=$(date +%s)&timezone=America/Sao_Paulo"

# Converter timestamp de ano bissexto
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=1582934400"

# Converter data no formato YYYYMMDD
curl -X GET "{BASE_URL}/api/timestamp/to-timestamp?date=20210101"

# Converter com timezone diferente
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=1609459200&timezone=America/New_York"

# Converter timestamp futuro
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=1735689600"

# Converter timestamp do nascimento da web
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=662688000"
```

---

## 🌐 DNS Lookup

```bash
# Lookup DNS padrão (example.com)
curl -X GET "{BASE_URL}/api/dns"

# Lookup DNS com domínio customizado
curl -X GET "{BASE_URL}/api/dns?domain=google.com"

# Lookup de registro A
curl -X GET "{BASE_URL}/api/dns/lookup?domain=github.com&type=A"

# Lookup de registro AAAA (IPv6)
curl -X GET "{BASE_URL}/api/dns/lookup?domain=google.com&type=AAAA"

# Lookup de registro MX
curl -X GET "{BASE_URL}/api/dns/lookup?domain=gmail.com&type=MX"

# Lookup de registro TXT
curl -X GET "{BASE_URL}/api/dns/lookup?domain=google.com&type=TXT"

# Lookup de registro NS
curl -X GET "{BASE_URL}/api/dns/lookup?domain=google.com&type=NS"

# Lookup de registro CNAME
curl -X GET "{BASE_URL}/api/dns/lookup?domain=www.google.com&type=CNAME"

# Listar tipos de registros disponíveis
curl -X GET "{BASE_URL}/api/dns/types"

# Lookup de domínio brasileiro
curl -X GET "{BASE_URL}/api/dns/lookup?domain=gov.br&type=NS"

# Lookup de registro SOA
curl -X GET "{BASE_URL}/api/dns/lookup?domain=google.com&type=SOA"

# Testar domínio que não existe
curl -X GET "{BASE_URL}/api/dns/lookup?domain=dominio-inexistente-12345.com&type=A"

# Lookup de múltiplos domínios
curl -X GET "{BASE_URL}/api/dns/lookup?domain=google.com&type=A"
curl -X GET "{BASE_URL}/api/dns/lookup?domain=facebook.com&type=A"
curl -X GET "{BASE_URL}/api/dns/lookup?domain=twitter.com&type=A"
```

---

## 🧪 Testes de Erro

```bash
# Testar endpoint que não existe
curl -X GET "{BASE_URL}/api/endpoint-inexistente"

# Testar com parâmetros inválidos
curl -X GET "{BASE_URL}/api/unit/convert?value=invalido&from=kg&to=lb&category=weight"

# Testar UUID inválido
curl -X GET "{BASE_URL}/api/uuid/validate?uuid=uuid-invalido"

# Testar Base64 inválido
curl -X GET "{BASE_URL}/api/base64/decode?encoded=base64-invalido!"

# Testar timestamp inválido
curl -X GET "{BASE_URL}/api/timestamp/to-date?timestamp=invalido"

# Testar conversão de unidades inválida
curl -X GET "{BASE_URL}/api/unit/convert?value=1&from=unit_invalido&to=lb&category=weight"

# Testar parâmetros obrigatórios faltando
curl -X GET "{BASE_URL}/api/base64/encode"
curl -X GET "{BASE_URL}/api/hash/md5"
curl -X GET "{BASE_URL}/api/jwt/validate"
```

---

## 🚀 Scripts de Teste Automatizado

### Teste Rápido
```bash
#!/bin/bash
BASE_URL="{BASE_URL}"

echo "🧪 Testing Unified API..."

# Testar endpoint principal
echo "📋 API Info:"
curl -s "$BASE_URL/api" | jq -r '.data.name'

# Testar cada módulo
echo "🔑 UUID:"
curl -s "$BASE_URL/api/uuid/batch?count=3" | jq -r '.data.uuids[0]'

echo "🔒 Hash:"
curl -s "$BASE_URL/api/hash/sha256?text=test" | jq -r '.data.hash'

echo "📦 Base64:"
curl -s "$BASE_URL/api/base64/encode?text=test" | jq -r '.data.encoded'

echo "⚖️ Unit Converter:"
curl -s "$BASE_URL/api/unit/convert?value=1&from=kg&to=lb&category=weight" | jq -r '.data.result'

echo "⏰ Timestamp:"
curl -s "$BASE_URL/api/timestamp" | jq -r '.data.current_timestamp'

echo "🌐 DNS:"
curl -s "$BASE_URL/api/dns/lookup?domain=google.com&type=A" | jq -r '.data.records[0]'

echo "✅ All tests completed!"
```

### Teste Completo
```bash
#!/bin/bash
BASE_URL="{BASE_URL}"
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

test_endpoint() {
    local name=$1
    local url=$2
    
    echo -e "\n📍 Testing: $name"
    response=$(curl -s -w "%{http_code}" "$url")
    status_code="${response: -3}"
    body="${response%???}"
    
    if [ "$status_code" = "200" ]; then
        echo -e "${GREEN}✅ Status: $status_code${NC}"
        echo "Response: $(echo "$body" | head -c 100)..."
    else
        echo -e "${RED}❌ Status: $status_code${NC}"
        echo "Response: $body"
    fi
}

# Testar todos os endpoints principais
test_endpoint "API Info" "$BASE_URL/api"
test_endpoint "UUID Generator" "$BASE_URL/api/uuid/batch?count=3"
test_endpoint "JWT Generator" "$BASE_URL/api/jwt"
test_endpoint "Hash Generator" "$BASE_URL/api/hash?text=test"
test_endpoint "Base64 Encode" "$BASE_URL/api/base64/encode?text=test"
test_endpoint "Unit Converter" "$BASE_URL/api/unit/convert?value=1&from=kg&to=lb&category=weight"
test_endpoint "Timestamp Converter" "$BASE_URL/api/timestamp"
test_endpoint "DNS Lookup" "$BASE_URL/api/dns/lookup?domain=google.com&type=A"

echo -e "\n🎉 All tests completed!"
```

---

## 💡 Dicas de Uso

### Formatar Respostas JSON
```bash
# Usar jq para pretty print
curl -s "{BASE_URL}/api" | jq .

# Colorir output
curl -s "{BASE_URL}/api" | jq -C .

# Extrair campo específico
curl -s "{BASE_URL}/api/uuid" | jq -r '.data.uuid'
```

### Verbose Mode
```bash
# Ver detalhes da requisição
curl -v "{BASE_URL}/api"

# Apenas headers
curl -I "{BASE_URL}/api"
```

### Salvar Respostas
```bash
# Salvar em arquivo
curl -s "{BASE_URL}/api" > response.json

# Append ao arquivo
curl -s "{BASE_URL}/api" >> responses.log
```

### Medir Performance
```bash
# Medir tempo de resposta
curl -w "Time: %{time_total}s\n" -o /dev/null -s "{BASE_URL}/api"
```

---

**🎉 Happy Testing with Unified API!**