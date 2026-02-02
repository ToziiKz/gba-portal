Set-Location $PSScriptRoot\..
$paths = Get-ChildItem -Path src -Recurse -Include *.ts,*.tsx | Select-Object -ExpandProperty FullName
$patterns = @('href="#"', 'href="#', 'href="/" #')

Write-Host "Searching for href=\"#\" ..."
Select-String -Path $paths -SimpleMatch 'href="#"' | ForEach-Object {
  "$($_.Path):$($_.LineNumber): $($_.Line.Trim())"
}

Write-Host "Searching for TODO/impl..."
Select-String -Path $paths -Pattern 'impl|TODO|\(à' | ForEach-Object {
  "$($_.Path):$($_.LineNumber): $($_.Line.Trim())"
}
