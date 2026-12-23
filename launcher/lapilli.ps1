# Lapilli 一键启动 / 关闭
# 用法: lapilli.ps1 start | stop
param(
    [ValidateSet('start', 'stop')][string]$Action = 'start',
    [string]$Root = '',
    [int]$Port = 8080,
    [switch]$Mock,       # 不加载模型的模拟引擎，只用来测试脚本
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
# 默认认为 launcher 文件夹放在 Lapilli 发布包目录里
if (-not $Root) { $Root = Split-Path $PSScriptRoot -Parent }
$Basalt  = Join-Path $Root 'bin\basalt.exe'
$Python  = Join-Path $Root '.venv\Scripts\python.exe'
$Models  = Join-Path $Root 'models'
$PidFile = Join-Path $PSScriptRoot 'lapilli.pid'
$Url     = "http://127.0.0.1:$Port/"

# 默认模型: Qwen3.6-35B-A3B (README 推荐，一张 V100 32GB 即可)
$ModelName = 'Qwen3.6-35B-A3B-NVFP4.basalt'
$ModelPath = 'jesdga/Qwen3.6-35B-A3B-Basalt/resolve/6db0622af0e2027f6537c9e5d48ee537d429d63c/' + $ModelName
$ModelSize = 22642604981
$ModelSha  = '57fca1e920fce077e917c5a9d3b9e9f7052a2d94c627d67a8c26ef6472bbd536'

# 本项目的全部进程: 程序文件在项目目录里的进程，加上记录的窗口，以及它们的子进程
function Get-LapilliProcess {
    $all = @(Get-CimInstance Win32_Process)
    $ids = @{}
    $prefix = $Root.TrimEnd('\') + '\'
    foreach ($p in $all) {
        if ($p.ExecutablePath -and $p.ExecutablePath.StartsWith($prefix, 'OrdinalIgnoreCase')) { $ids[[int]$p.ProcessId] = $true }
    }
    if (Test-Path $PidFile) {
        $saved = (Get-Content $PidFile -TotalCount 1) -split '\|'
        $proc = Get-Process -Id ([int]$saved[0]) -ErrorAction SilentlyContinue
        # 同时核对启动时间，避免 PID 被别的程序复用后误杀
        if ($proc -and "$($proc.StartTime.Ticks)" -eq $saved[1]) { $ids[$proc.Id] = $true }
    }
    do {
        $added = $false
        foreach ($p in $all) {
            if ($ids[[int]$p.ParentProcessId] -and -not $ids[[int]$p.ProcessId]) { $ids[[int]$p.ProcessId] = $true; $added = $true }
        }
    } while ($added)
    @($all | Where-Object { $ids[[int]$_.ProcessId] })
}

function Test-Port {
    $c = New-Object Net.Sockets.TcpClient
    try { $c.Connect('127.0.0.1', $Port); $true } catch { $false } finally { $c.Close() }
}

# 向服务窗口发送 Ctrl+C，让引擎正常退出 (放在独立进程里做，避免丢失当前窗口)
function Send-CtrlC([int]$Id) {
    $code = @"
`$k = Add-Type -Name K -PassThru -MemberDefinition '
[DllImport("kernel32.dll")] public static extern bool FreeConsole();
[DllImport("kernel32.dll")] public static extern bool AttachConsole(uint p);
[DllImport("kernel32.dll")] public static extern bool SetConsoleCtrlHandler(IntPtr h, bool add);
[DllImport("kernel32.dll")] public static extern bool GenerateConsoleCtrlEvent(uint e, uint g);'
`$k::FreeConsole() | Out-Null
if (`$k::AttachConsole($Id)) {
    `$k::SetConsoleCtrlHandler([IntPtr]::Zero, `$true) | Out-Null
    `$k::GenerateConsoleCtrlEvent(0, 0) | Out-Null
    Start-Sleep -Milliseconds 500
}
"@
    $enc = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($code))
    Start-Process powershell.exe -ArgumentList '-NoProfile', '-EncodedCommand', $enc -WindowStyle Hidden -Wait
}

function Install-Dependency {
    if (-not (Test-Path $Python)) {
        Write-Host '首次运行: 创建 Python 虚拟环境...'
        & py -3 -m venv (Join-Path $Root '.venv')
        if ($LASTEXITCODE) { throw '创建虚拟环境失败，请确认已安装 Python 3.10 或更高版本' }
    }
    $ErrorActionPreference = 'Continue'
    & $Python -I -c 'import numpy, jinja2, regex, yaml, tqdm, PIL, pypdf, psutil' 2>$null
    if ($LASTEXITCODE -eq 0) { return }
    Write-Host '安装 Python 依赖...'
    & $Python -I -m pip --version 2>$null | Out-Null
    if ($LASTEXITCODE) { & $Python -I -m ensurepip }
    & $Python -I -m pip install -r (Join-Path $Root 'requirements.txt')
    if ($LASTEXITCODE) { throw '依赖安装失败，请检查网络后重试' }
}

function Get-Model {
    $preferred = Join-Path $Models $ModelName
    if (Test-Path $preferred) { return $preferred }
    $other = Get-ChildItem $Models -Filter *.basalt -File -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($other) { return $other.FullName }

    Write-Host ''
    Write-Host "还没有模型文件。推荐下载 $ModelName (约 22.6 GB)，保存到 $Models" -ForegroundColor Yellow
    if ((Read-Host '现在下载吗? 中途关闭后再次运行可以续传 (Y/N)') -notmatch '^[Yy]') { throw '没有模型，服务无法启动' }
    New-Item -ItemType Directory -Force $Models | Out-Null
    $part = "$preferred.part"
    $have = if (Test-Path $part) { (Get-Item $part).Length } else { 0 }
    $free = (New-Object IO.DriveInfo ([IO.Path]::GetPathRoot($Models))).AvailableFreeSpace
    if ($free -lt $ModelSize - $have + 1GB) { throw '磁盘剩余空间不足' }

    # 先试国内镜像，失败再用官网；下载完成后按官网的 SHA-256 校验
    foreach ($site in 'https://hf-mirror.com', 'https://huggingface.co') {
        if ((Test-Path $part) -and (Get-Item $part).Length -ge $ModelSize) { break }
        Write-Host "从 $site 下载..."
        & curl.exe -L --fail --retry 5 --retry-delay 5 -C - -o $part "$site/$ModelPath"
    }
    if (-not (Test-Path $part) -or (Get-Item $part).Length -lt $ModelSize) { throw '下载未完成，再次运行本脚本即可续传' }
    Write-Host '校验文件 (需要几分钟)...'
    if ((Get-FileHash $part -Algorithm SHA256).Hash -ne $ModelSha) { throw "校验失败，请删除 $part 后重新下载" }
    Move-Item $part $preferred
    $preferred
}

function Start-Lapilli {
    if (-not (Test-Path $Basalt)) { throw "找不到 $Basalt" }
    if (@(Get-LapilliProcess | Where-Object Name -eq 'basalt.exe').Count) {
        Write-Host 'Lapilli 已经在运行。' -ForegroundColor Green
        if (-not $NoBrowser) { Start-Process $Url }
        return
    }
    if (Test-Port) { throw "端口 $Port 被其他程序占用" }
    foreach ($dll in 'cudart64_12.dll', 'cublas64_12.dll', 'cublasLt64_12.dll') {
        if (-not (Get-Command $dll -ErrorAction SilentlyContinue)) { throw "PATH 里找不到 $dll，请安装 CUDA Toolkit 12.6 - 12.9" }
    }
    Install-Dependency

    # 模型路径必须紧跟在 serve 后面，否则会被当成多余参数
    if ($Mock) { $serveArgs = "serve --mock-engine --port $Port" }
    else {
        $model = Get-Model
        $serveArgs = "serve `"$model`" --gpu 0 --port $Port"
        if ((Split-Path $model -Leaf) -eq $ModelName) { $serveArgs += ' --kv int8' }
    }

    # cmd /k: 启动出错时窗口保留，方便看报错
    $window = Start-Process cmd.exe -ArgumentList "/k `"`"$Basalt`" $serveArgs`"" -WorkingDirectory $Root -PassThru
    "$($window.Id)|$($window.StartTime.Ticks)" | Set-Content $PidFile

    Write-Host '正在启动...'
    foreach ($i in 1..90) {
        if (Test-Port) {
            Write-Host "启动成功: $Url (模型在后台加载，进度看网页顶部)" -ForegroundColor Green
            if (-not $NoBrowser) { Start-Process $Url }
            return
        }
        Start-Sleep -Seconds 1
        if ($i -gt 5 -and -not @(Get-LapilliProcess | Where-Object Name -eq 'basalt.exe').Count) { break }
    }
    throw '启动失败，请查看服务窗口里的报错'
}

function Stop-Lapilli {
    $procs = Get-LapilliProcess
    if (-not $procs.Count) {
        Write-Host 'Lapilli 没有在运行。'
        Remove-Item $PidFile -ErrorAction SilentlyContinue
        return
    }
    Write-Host '正在关闭...'
    $window = $procs | Where-Object Name -eq 'basalt.exe' | Select-Object -First 1
    if ($window) {
        Send-CtrlC $window.ProcessId
        foreach ($i in 1..30) {
            if (-not @(Get-LapilliProcess | Where-Object Name -ne 'cmd.exe' | Where-Object Name -ne 'conhost.exe').Count) { break }
            Start-Sleep -Seconds 1
        }
    }
    # 收尾: 关掉服务窗口和没有正常退出的进程
    Get-LapilliProcess | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
    Start-Sleep -Seconds 1
    if ((Get-LapilliProcess).Count) { throw '还有进程没有退出，请在任务管理器中结束 basalt.exe' }
    Remove-Item $PidFile -ErrorAction SilentlyContinue
    Write-Host '已关闭，显存已释放。' -ForegroundColor Green
}

try {
    if ($Action -eq 'start') { Start-Lapilli } else { Stop-Lapilli }
    exit 0
} catch {
    Write-Host "错误: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
