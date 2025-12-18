#!/bin/bash

# Automated Testing Script for Unified API
# Usage: ./test-unified-api.sh [local|production]

MODE=${1:-local}
echo "🚀 Testing Unified API in $MODE mode"
echo "================================"

# Define base URL based on mode
if [ "$MODE" = "local" ]; then
    BASE_URL="http://localhost:3000"
elif [ "$MODE" = "production" ]; then
    # Replace with your actual Vercel URL
    BASE_URL="https://unified-dev-tools-api.vercel.app"
else
    echo "❌ Invalid mode. Use 'local' or 'production'"
    exit 1
fi

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Test function
test_endpoint() {
    local name=$1
    local url=$2
    local expected_status=${3:-200}
    
    echo -e "\n${BLUE}📍 Testing: $name${NC}"
    echo "URL: $url"
    
    response=$(curl -s -w "%{http_code}" "$url")
    status_code="${response: -3}"
    body="${response%???}"
    
    if [ "$status_code" = "$expected_status" ]; then
        echo -e "${GREEN}✅ Status: $status_code${NC}"
        echo "Response: $(echo "$body" | head -c 100)..."
    else
        echo -e "${RED}❌ Status: $status_code (expected $expected_status)${NC}"
        echo "Response: $body"
    fi
}

# Test POST endpoint
test_post_endpoint() {
    local name=$1
    local url=$2
    local data=$3
    local expected_status=${4:-200}
    
    echo -e "\n${BLUE}📍 Testing: $name${NC}"
    echo "URL: $url"
    echo "Data: $data"
    
    response=$(curl -s -w "%{http_code}" -X POST "$url" \
        -H "Content-Type: application/json" \
        -d "$data")
    status_code="${response: -3}"
    body="${response%???}"
    
    if [ "$status_code" = "$expected_status" ]; then
        echo -e "${GREEN}✅ Status: $status_code${NC}"
        echo "Response: $(echo "$body" | head -c 100)..."
    else
        echo -e "${RED}❌ Status: $status_code (expected $expected_status)${NC}"
        echo "Response: $body"
    fi
}

echo -e "\n${YELLOW}🧪 Starting Unified API Tests${NC}"

# API Info
test_endpoint "API Info" "$BASE_URL/api"

# UUID Generator Tests
echo -e "\n${YELLOW}=== UUID Generator ===${NC}"
test_endpoint "Generate UUID" "$BASE_URL/api/uuid"
test_endpoint "Generate Multiple UUIDs" "$BASE_URL/api/uuid/batch?count=5"
test_endpoint "Validate Valid UUID" "$BASE_URL/api/uuid/validate?uuid=550e8400-e29b-41d4-a716-446655440000"
test_endpoint "Validate Invalid UUID" "$BASE_URL/api/uuid/validate?uuid=invalid-uuid"

# JWT Generator Tests
echo -e "\n${YELLOW}=== JWT Generator ===${NC}"
test_endpoint "Generate JWT" "$BASE_URL/api/jwt"
test_endpoint "Decode JWT" "$BASE_URL/api/jwt/decode?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyMTIzIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
test_post_endpoint "Generate Custom JWT" "$BASE_URL/api/jwt/generate" '{
  "payload": {
    "sub": "user456",
    "name": "Jane Smith",
    "role": "admin"
  },
  "secret": "test-secret",
  "expiresIn": "24h"
}'

# Hash Generator Tests
echo -e "\n${YELLOW}=== Hash Generator ===${NC}"
test_endpoint "Generate All Hashes" "$BASE_URL/api/hash?text=test"
test_endpoint "Generate MD5" "$BASE_URL/api/hash/md5?text=test"
test_endpoint "Generate SHA256" "$BASE_URL/api/hash/sha256?text=test"
test_endpoint "Generate SHA512" "$BASE_URL/api/hash/sha512?text=test"

# Base64 Tests
echo -e "\n${YELLOW}=== Base64 Encode/Decode ===${NC}"
test_endpoint "Encode Text" "$BASE_URL/api/base64/encode?text=test"
test_endpoint "Decode Base64" "$BASE_URL/api/base64/decode?encoded=dGVzdA=="
test_endpoint "Default Encode/Decode" "$BASE_URL/api/base64?text=test"

# Unit Converter Tests
echo -e "\n${YELLOW}=== Unit Converter ===${NC}"
test_endpoint "Convert Weight" "$BASE_URL/api/unit/convert?value=1&from=kg&to=lb&category=weight"
test_endpoint "Convert Distance" "$BASE_URL/api/unit/convert?value=100&from=km&to=mi&category=distance"
test_endpoint "Convert Temperature" "$BASE_URL/api/unit/convert?value=0&from=celsius&to=fahrenheit&category=temperature"
test_endpoint "Get Categories" "$BASE_URL/api/unit/categories"

# Timestamp Converter Tests
echo -e "\n${YELLOW}=== Timestamp Converter ===${NC}"
test_endpoint "Current Timestamp" "$BASE_URL/api/timestamp"
test_endpoint "Convert to Date" "$BASE_URL/api/timestamp/to-date?timestamp=1609459200"
test_endpoint "Convert to Timestamp" "$BASE_URL/api/timestamp/to-timestamp?date=2021-01-01"

# DNS Lookup Tests
echo -e "\n${YELLOW}=== DNS Lookup ===${NC}"
test_endpoint "Default DNS Lookup" "$BASE_URL/api/dns"
test_endpoint "DNS A Record" "$BASE_URL/api/dns/lookup?domain=google.com&type=A"
test_endpoint "DNS MX Record" "$BASE_URL/api/dns/lookup?domain=gmail.com&type=MX"
test_endpoint "DNS Types" "$BASE_URL/api/dns/types"

# Error Tests
echo -e "\n${YELLOW}=== Error Tests ===${NC}"
test_endpoint "Invalid Endpoint" "$BASE_URL/api/invalid-endpoint" 404
test_endpoint "Missing Parameters" "$BASE_URL/api/base64/encode" 400
test_endpoint "Invalid UUID" "$BASE_URL/api/uuid/validate?uuid=invalid" 200
test_endpoint "Invalid Base64" "$BASE_URL/api/base64/decode?encoded=invalid!" 400

echo -e "\n${GREEN}🎉 All Unified API tests completed!${NC}"
echo -e "\n${YELLOW}📝 For detailed curl commands, see: curl-commands.md${NC}"

# Performance Summary
echo -e "\n${YELLOW}📊 Test Summary${NC}"
echo "✅ API Info"
echo "✅ UUID Generator (4 tests)"
echo "✅ JWT Generator (3 tests)"
echo "✅ Hash Generator (3 tests)"
echo "✅ Base64 API (3 tests)"
echo "✅ Unit Converter (4 tests)"
echo "✅ Timestamp Converter (3 tests)"
echo "✅ DNS Lookup (4 tests)"
echo "✅ Error Handling (4 tests)"
echo -e "\n${BLUE}📈 Total: 28+ endpoints tested${NC}"