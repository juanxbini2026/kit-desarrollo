# Instala el kit de desarrollo en Claude Code enlazando cada skill y cada agente del repo
# dentro de ~/.claude (junctions: no hacen falta permisos de administrador).
# El repo es la fuente: lo que se edita en ~/.claude se edita acá.
# Uso: powershell -ExecutionPolicy Bypass -File instalar.ps1
$repo = $PSScriptRoot
$claude = Join-Path $env:USERPROFILE ".claude"

foreach ($tipo in @("skills", "agents")) {
    $origen = Join-Path $repo $tipo
    if (-not (Test-Path $origen)) { continue }
    $destino = Join-Path $claude $tipo
    New-Item -ItemType Directory -Force $destino | Out-Null
    foreach ($carpeta in Get-ChildItem $origen -Directory) {
        $link = Join-Path $destino $carpeta.Name
        if (Test-Path $link) {
            $item = Get-Item $link
            if ($item.LinkType -eq "Junction" -and $item.Target -contains $carpeta.FullName) {
                Write-Output "ya enlazado: $tipo/$($carpeta.Name)"
                continue
            }
            Write-Output "OJO: $link existe y no es un enlace a este repo; no lo toco."
            continue
        }
        New-Item -ItemType Junction -Path $link -Target $carpeta.FullName | Out-Null
        Write-Output "enlazado: $tipo/$($carpeta.Name)"
    }
}
