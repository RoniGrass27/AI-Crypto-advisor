# API Test Script for Crypto Advisor Backend

Write-Host "`n=== Crypto Advisor API Tests ===`n" -ForegroundColor Cyan

# Test 1: Signup
Write-Host "Test 1: User Signup" -ForegroundColor Yellow
$timestamp = Get-Date -Format "yyyyMMddHHmmss"
$testEmail = "test$timestamp@example.com"
$signupBody = @{
    email = $testEmail
    name = "Test User"
    password = "test123"
} | ConvertTo-Json -Depth 10 -Compress

try {
    $signupResponse = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/signup" -Method POST -Body $signupBody -ContentType "application/json; charset=utf-8"
    Write-Host "✓ Signup successful!" -ForegroundColor Green
    $signupResponse | ConvertTo-Json -Depth 3
    $token = $signupResponse.token
    Write-Host "`nToken: $token`n" -ForegroundColor Gray
} catch {
    Write-Host "✗ Signup failed: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response: $responseBody" -ForegroundColor Red
    }
    exit
}

# Test 2: Login
Write-Host "`nTest 2: User Login" -ForegroundColor Yellow
$loginBody = @{
    email = $testEmail
    password = "test123"
} | ConvertTo-Json -Depth 10 -Compress

try {
    $loginResponse = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method POST -Body $loginBody -ContentType "application/json; charset=utf-8"
    Write-Host "✓ Login successful!" -ForegroundColor Green
    $loginResponse | ConvertTo-Json -Depth 3
    $token = $loginResponse.token
    Write-Host "`nToken: $token`n" -ForegroundColor Gray
} catch {
    Write-Host "✗ Login failed: $($_.Exception.Message)" -ForegroundColor Red
    exit
}

# Test 3: Get Onboarding Status (should be empty)
Write-Host "`nTest 3: Get Onboarding Status" -ForegroundColor Yellow
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

try {
    $onboardingGet = Invoke-RestMethod -Uri "http://localhost:3001/api/onboarding" -Method GET -Headers $headers
    Write-Host "✓ Get onboarding successful!" -ForegroundColor Green
    $onboardingGet | ConvertTo-Json -Depth 3
} catch {
    Write-Host "✗ Get onboarding failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test 4: Save Onboarding Preferences
Write-Host "`nTest 4: Save Onboarding Preferences" -ForegroundColor Yellow
$onboardingBody = @{
    cryptoAssets = @("bitcoin", "ethereum", "solana")
    investorType = "HODler"
    contentTypes = @("Market News", "Charts", "Social", "Fun")
} | ConvertTo-Json -Depth 10 -Compress

try {
    $onboardingPost = Invoke-RestMethod -Uri "http://localhost:3001/api/onboarding" -Method POST -Body $onboardingBody -Headers $headers -ContentType "application/json; charset=utf-8"
    Write-Host "✓ Save onboarding successful!" -ForegroundColor Green
    $onboardingPost | ConvertTo-Json -Depth 3
} catch {
    Write-Host "✗ Save onboarding failed: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response: $responseBody" -ForegroundColor Red
    }
}

# Test 5: Get Dashboard
Write-Host "`nTest 5: Get Dashboard" -ForegroundColor Yellow
try {
    $dashboard = Invoke-RestMethod -Uri "http://localhost:3001/api/dashboard" -Method GET -Headers $headers
    Write-Host "✓ Get dashboard successful!" -ForegroundColor Green
    $dashboard | ConvertTo-Json -Depth 5
} catch {
    Write-Host "✗ Get dashboard failed: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "Response: $responseBody" -ForegroundColor Red
    }
}

# Test 6: Submit Feedback
Write-Host "`nTest 6: Submit Feedback" -ForegroundColor Yellow
$feedbackBody = @{
    contentType = "insight"
    contentId = "insight-2024-01-01"
    vote = "up"
} | ConvertTo-Json -Depth 10 -Compress

try {
    $feedback = Invoke-RestMethod -Uri "http://localhost:3001/api/feedback" -Method POST -Body $feedbackBody -Headers $headers -ContentType "application/json; charset=utf-8"
    Write-Host "✓ Submit feedback successful!" -ForegroundColor Green
    $feedback | ConvertTo-Json -Depth 3
} catch {
    Write-Host "✗ Submit feedback failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n=== All Tests Completed ===`n" -ForegroundColor Cyan

