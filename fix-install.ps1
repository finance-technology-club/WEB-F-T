# Installation Fix Script for Windows PowerShell
# Run this if npm install fails

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Finance & Tech Club - NPM Fix" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Change to project directory
Set-Location "d:\F & T\REPO-MAIN\finance-tech-club"
Write-Host "✓ Changed to project directory" -ForegroundColor Green

# Step 1: Remove existing node_modules and lock file
Write-Host "`nStep 1: Cleaning existing installations..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force "node_modules"
    Write-Host "✓ Removed node_modules" -ForegroundColor Green
}
if (Test-Path "package-lock.json") {
    Remove-Item -Force "package-lock.json"
    Write-Host "✓ Removed package-lock.json" -ForegroundColor Green
}

# Step 2: Clear npm cache
Write-Host "`nStep 2: Clearing npm cache..." -ForegroundColor Yellow
npm cache clean --force
Write-Host "✓ Cache cleared" -ForegroundColor Green

# Step 3: Install dependencies
Write-Host "`nStep 3: Installing dependencies..." -ForegroundColor Yellow
Write-Host "This may take a few minutes..." -ForegroundColor Gray

# Try normal install first
$installSuccess = $false
try {
    npm install 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        $installSuccess = $true
        Write-Host "✓ Dependencies installed successfully!" -ForegroundColor Green
    }
} catch {
    Write-Host "× Normal install failed, trying with legacy peer deps..." -ForegroundColor Red
}

# If normal install failed, try with legacy-peer-deps
if (-not $installSuccess) {
    try {
        npm install --legacy-peer-deps
        $installSuccess = $true
        Write-Host "✓ Dependencies installed with --legacy-peer-deps!" -ForegroundColor Green
    } catch {
        Write-Host "× Install with legacy peer deps also failed" -ForegroundColor Red
    }
}

if ($installSuccess) {
    Write-Host "`n==================================" -ForegroundColor Cyan
    Write-Host "✓ Installation Complete!" -ForegroundColor Green
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host "`nNext steps:" -ForegroundColor Yellow
    Write-Host "1. Copy .env.example to .env.local" -ForegroundColor White
    Write-Host "2. Run: npm run dev" -ForegroundColor White
    Write-Host "3. Open: http://localhost:3000" -ForegroundColor White
} else {
    Write-Host "`n==================================" -ForegroundColor Cyan
    Write-Host "× Installation Failed" -ForegroundColor Red
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host "`nTry these alternatives:" -ForegroundColor Yellow
    Write-Host "1. Install Yarn: npm install -g yarn" -ForegroundColor White
    Write-Host "2. Use Yarn: yarn install" -ForegroundColor White
    Write-Host "3. Or check: https://docs.npmjs.com/troubleshooting" -ForegroundColor White
}

Write-Host ""
