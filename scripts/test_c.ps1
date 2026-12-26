$ErrorActionPreference = "Stop"

$inputs = @{
    "ex2_2_1_bmi.c"            = "68 1.75`n"
    "ex2_4_3_array_avg.c"      = "10 -2 20 30 -5 40 50 60`n"
    "ex3_1_4_char_macro.c"     = "Hello USTC 2026!`n"
    "ex3_3_4_quadratic.c"      = "1 -5 6`n"
    "ex3_3_5_switch_grade.c"   = "88`n"
    "ex3_3_7_gcd_reverse.c"    = "48 18 -12345`n"
    "ex3_3_16_classic_algo.c"  = "286`n"
    "ex3_4_3_insert_sort.c"    = "34 12 89 5 23 67 1 45`n"
    "ex3_5_1_struct_line.c"    = "0 0 1 2 2 4`n"
    "ex3_6_1_score_file.c"     = "101 Zhang 95.5`n102 Li 88.0`n103 Wang 91.5`n"
    "ex4_3_15_recursion.c"     = "10 255`n"
    "ex4_4_1_sort_search.c"    = "64`n"
    "ex5_3_16_josephus_dlist.c"= "6 1 5`n"
}

$files = Get-ChildItem -Path "examples","practice" -Recurse -Filter *.c | Sort-Object FullName
$tmpBin = Join-Path $env:TEMP "c_fushi_test.exe"
$pass = 0

foreach ($f in $files) {
    Write-Host "==> Compiling $($f.Name) ..." -ForegroundColor Cyan
    & gcc -std=c11 -Wall -Wextra -Werror $f.FullName -o $tmpBin -lm
    if ($LASTEXITCODE -ne 0) {
        throw "Compile failed: $($f.FullName)"
    }

    $stdinData = $inputs[$f.Name]
    if ($stdinData) {
        $tmpIn = Join-Path $env:TEMP "c_fushi_in.txt"
        [System.IO.File]::WriteAllText($tmpIn, $stdinData, (New-Object System.Text.UTF8Encoding $false))
        $out = cmd /c "`"$tmpBin`" < `"$tmpIn`""
    } else {
        $out = & $tmpBin
    }
    if ($LASTEXITCODE -ne 0) {
        throw "Runtime failed: $($f.FullName)"
    }
    $out | ForEach-Object { Write-Host "    $_" }
    $pass++
}

if (Test-Path $tmpBin) { Remove-Item $tmpBin -Force }
Write-Host "`nALL $pass C PROGRAMS COMPILED & PASSED!" -ForegroundColor Green
