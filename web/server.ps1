$port = 8085
$prefix = "http://localhost:$port/"
$webRoot = $PSScriptRoot
$envFile = Join-Path (Split-Path -Parent $webRoot) '.env'

if (Test-Path $envFile -PathType Leaf) {
    foreach ($line in Get-Content $envFile) {
        $line = $line.Trim()
        if (-not $line -or $line.StartsWith('#')) { continue }

        $separator = $line.IndexOf('=')
        if ($separator -lt 1) { continue }

        $name = $line.Substring(0, $separator).Trim()
        $value = $line.Substring($separator + 1).Trim()
        if ($value.Length -ge 2 -and
            (($value[0] -eq '"' -and $value[$value.Length - 1] -eq '"') -or
             ($value[0] -eq "'" -and $value[$value.Length - 1] -eq "'"))) {
            $value = $value.Substring(1, $value.Length - 2)
        }

        if ($name -eq 'GROQ_API_KEY' -and $value) {
            $env:GROQ_API_KEY = $value
        }
    }
}

Add-Type -AssemblyName System.Net.Http
$httpClient = New-Object System.Net.Http.HttpClient
$httpClient.Timeout = [TimeSpan]::FromSeconds(60)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "Server started at $prefix"
if (-not $env:GROQ_API_KEY) {
    Write-Warning "GROQ_API_KEY is not set. Add it to the repository .env file to enable the chatbot."
}

while ($listener.IsListening) {
    $res = $null
    try {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response

        if ($req.Url.LocalPath -eq '/api/chat') {
            if ($req.HttpMethod -ne 'POST') {
                $res.Headers['Allow'] = 'POST'
                $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"Method not allowed"}}')
                $res.StatusCode = 405
                $res.ContentType = 'application/json; charset=utf-8'
                $res.ContentLength64 = $body.Length
                $res.OutputStream.Write($body, 0, $body.Length)
                $res.Close()
                continue
            }

            if (-not $env:GROQ_API_KEY) {
                $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"GROQ_API_KEY is not configured on the server"}}')
                $res.StatusCode = 503
                $res.ContentType = 'application/json; charset=utf-8'
                $res.ContentLength64 = $body.Length
                $res.OutputStream.Write($body, 0, $body.Length)
                $res.Close()
                continue
            }

            if ($req.ContentLength64 -gt 1048576) {
                $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"Request body is too large"}}')
                $res.StatusCode = 413
                $res.ContentType = 'application/json; charset=utf-8'
                $res.ContentLength64 = $body.Length
                $res.OutputStream.Write($body, 0, $body.Length)
                $res.Close()
                continue
            }

            $reader = New-Object System.IO.StreamReader($req.InputStream, $req.ContentEncoding)
            $requestBody = $reader.ReadToEnd()
            $reader.Dispose()
            try {
                $payload = $requestBody | ConvertFrom-Json -ErrorAction Stop
            } catch {
                $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"Request body must be valid JSON"}}')
                $res.StatusCode = 400
                $res.ContentType = 'application/json; charset=utf-8'
                $res.ContentLength64 = $body.Length
                $res.OutputStream.Write($body, 0, $body.Length)
                $res.Close()
                continue
            }
            if (-not $payload.model -or -not $payload.messages) {
                $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"A model and messages are required"}}')
                $res.StatusCode = 400
                $res.ContentType = 'application/json; charset=utf-8'
                $res.ContentLength64 = $body.Length
                $res.OutputStream.Write($body, 0, $body.Length)
                $res.Close()
                continue
            }

            $upstreamRequest = New-Object System.Net.Http.HttpRequestMessage(
                [System.Net.Http.HttpMethod]::Post,
                'https://api.groq.com/openai/v1/chat/completions'
            )
            $upstreamRequest.Headers.Authorization =
                New-Object System.Net.Http.Headers.AuthenticationHeaderValue('Bearer', $env:GROQ_API_KEY)
            $upstreamRequest.Content = New-Object System.Net.Http.StringContent(
                $requestBody,
                [System.Text.Encoding]::UTF8,
                'application/json'
            )

            $upstreamResponse = $httpClient.SendAsync($upstreamRequest).GetAwaiter().GetResult()
            $responseBody = $upstreamResponse.Content.ReadAsStringAsync().GetAwaiter().GetResult()
            $body = [System.Text.Encoding]::UTF8.GetBytes($responseBody)
            $res.StatusCode = [int]$upstreamResponse.StatusCode
            $res.ContentType = 'application/json; charset=utf-8'
            $res.ContentLength64 = $body.Length
            $res.OutputStream.Write($body, 0, $body.Length)
            $res.Close()
            $upstreamResponse.Dispose()
            $upstreamRequest.Dispose()
            continue
        }

        $rel = $req.Url.LocalPath.TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($rel)) { $rel = 'index.html' }
        $filePath = [System.IO.Path]::GetFullPath((Join-Path $webRoot $rel))
        $rootPrefix = [System.IO.Path]::GetFullPath($webRoot) + [System.IO.Path]::DirectorySeparatorChar

        if ($filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase) -and
            (Test-Path $filePath -PathType Leaf)) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = "application/octet-stream"
            if ($ext -eq ".html") { $contentType = "text/html; charset=utf-8" }
            elseif ($ext -eq ".css") { $contentType = "text/css; charset=utf-8" }
            elseif ($ext -eq ".js") { $contentType = "application/javascript; charset=utf-8" }
            elseif ($ext -eq ".jpg" -or $ext -eq ".jpeg") { $contentType = "image/jpeg" }
            elseif ($ext -eq ".png") { $contentType = "image/png" }
            elseif ($ext -eq ".svg") { $contentType = "image/svg+xml" }
            
            $res.ContentType = $contentType
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
        }
        $res.Close()
    } catch {
        Write-Error "Request failed: $($_.Exception.Message)"
        try {
            if ($null -eq $res -or -not $res.OutputStream.CanWrite) { continue }
            $body = [System.Text.Encoding]::UTF8.GetBytes('{"error":{"message":"The server could not process the request"}}')
            $res.StatusCode = 500
            $res.ContentType = 'application/json; charset=utf-8'
            $res.ContentLength64 = $body.Length
            $res.OutputStream.Write($body, 0, $body.Length)
            $res.Close()
        } catch {
            Write-Error "Could not send error response: $($_.Exception.Message)"
        }
    }
}
