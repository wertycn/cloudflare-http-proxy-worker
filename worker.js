addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

// 配置选项
const config = {
  // 允许的目标域名白名单（空数组表示允许所有）
  allowedDomains: [],
  
  // 浏览器模拟
  browserEmulation: {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  }
}

// 从环境变量读取认证配置
function getAuthConfig(env) {
  return {
    enabled: true,
    username: env.PROXY_USERNAME || 'admin',  // 默认值
    password: env.PROXY_PASSWORD || '',        // 默认值为空
  }
}

// 验证 Proxy-Authorization
function authenticate(request, env) {
  const auth = getAuthConfig(env)
  
  // 如果没有设置密码，禁用认证
  if (!auth.password) {
    return false
  }
  
  const authHeader = request.headers.get('Proxy-Authorization')
  
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return false
  }
  
  try {
    const encoded = authHeader.substring(6)
    const decoded = atob(encoded)
    const [username, password] = decoded.split(':')
    
    return username === auth.username && password === auth.password
  } catch (e) {
    return false
  }
}

// 返回伪装的静态页面（看起来像个人博客或公司页面）
function getUnauthorizedPage() {
  return new Response(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome - Cloud Services</title>
  <meta name="description" content="Enterprise cloud solutions and services">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f5f5;
    }
    
    header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 2rem 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    
    .logo {
      font-size: 1.8rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }
    
    .tagline {
      font-size: 1.1rem;
      opacity: 0.9;
    }
    
    main {
      padding: 3rem 0;
    }
    
    .content-box {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    h2 {
      color: #667eea;
      margin-bottom: 1rem;
      font-size: 1.5rem;
    }
    
    .services {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .service-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #667eea;
    }
    
    .service-card h3 {
      color: #333;
      margin-bottom: 0.5rem;
    }
    
    .service-card p {
      color: #666;
      font-size: 0.95rem;
    }
    
    footer {
      background: #2c3e50;
      color: #ecf0f1;
      padding: 2rem 0;
      margin-top: 3rem;
      text-align: center;
    }
    
    footer p {
      margin: 0.5rem 0;
      font-size: 0.9rem;
    }
    
    .stats {
      display: flex;
      justify-content: space-around;
      margin: 2rem 0;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .stat-item {
      text-align: center;
    }
    
    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: #667eea;
    }
    
    .stat-label {
      color: #666;
      margin-top: 0.5rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="logo">☁️ CloudTech Solutions</div>
      <div class="tagline">Enterprise Cloud Infrastructure & Services</div>
    </div>
  </header>
  
  <main class="container">
    <div class="content-box">
      <h2>Welcome to CloudTech Solutions</h2>
      <p>We provide enterprise-grade cloud infrastructure and services to help businesses scale globally. Our platform offers reliable, secure, and high-performance solutions tailored to your needs.</p>
      
      <div class="stats">
        <div class="stat-item">
          <div class="stat-number">99.9%</div>
          <div class="stat-label">Uptime SLA</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">150+</div>
          <div class="stat-label">Global Locations</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">24/7</div>
          <div class="stat-label">Support</div>
        </div>
      </div>
    </div>
    
    <div class="content-box">
      <h2>Our Services</h2>
      <div class="services">
        <div class="service-card">
          <h3>🚀 Compute Services</h3>
          <p>Scalable virtual machines and containerized applications with auto-scaling capabilities.</p>
        </div>
        <div class="service-card">
          <h3>💾 Storage Solutions</h3>
          <p>Object storage, block storage, and distributed file systems with high availability.</p>
        </div>
        <div class="service-card">
          <h3>🌐 Network Services</h3>
          <p>Global CDN, load balancing, and DDoS protection for your applications.</p>
        </div>
        <div class="service-card">
          <h3>🔒 Security & Compliance</h3>
          <p>Enterprise security features with compliance certifications for regulated industries.</p>
        </div>
      </div>
    </div>
    
    <div class="content-box">
      <h2>Why Choose Us?</h2>
      <p>With over a decade of experience in cloud infrastructure, we understand the challenges businesses face. Our solutions are built on cutting-edge technology and backed by a team of experts available around the clock.</p>
      <ul style="margin-top: 1rem; padding-left: 2rem;">
        <li>Industry-leading performance and reliability</li>
        <li>Competitive pricing with no hidden fees</li>
        <li>Comprehensive API and automation tools</li>
        <li>Dedicated support team for enterprise clients</li>
      </ul>
    </div>
  </main>
  
  <footer>
    <div class="container">
      <p>&copy; 2024 CloudTech Solutions. All rights reserved.</p>
      <p>Enterprise Cloud Infrastructure Provider</p>
    </div>
  </footer>
</body>
</html>`, {
    status: 200,
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=3600',
    }
  })
}

async function handleRequest(request, env) {
  const url = new URL(request.url)
  
  // 验证认证
  if (!authenticate(request, env)) {
    // 未授权返回伪装的静态页面
    return getUnauthorizedPage()
  }
  
  // 标准 HTTP Proxy 处理
  // HTTP CONNECT 方法用于 HTTPS 隧道
  if (request.method === 'CONNECT') {
    return new Response('CONNECT method not supported in Cloudflare Workers', {
      status: 405,
      headers: {
        'Content-Type': 'text/plain',
      }
    })
  }
  
  // 对于标准 HTTP Proxy，目标 URL 应该在请求 URL 中
  // 例如：GET http://example.com/path HTTP/1.1
  let targetURL
  
  try {
    // 检查是否是完整的 URL（标准 HTTP Proxy 格式）
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      // 如果请求的是 worker 自己的域名，说明是直接访问
      // 标准 proxy 请求的 URL 应该是目标站点的完整 URL
      const requestedHost = url.hostname
      
      // 解析实际的目标 URL
      // 标准 HTTP Proxy 请求格式：GET http://target.com/path HTTP/1.1
      const requestLine = request.url
      
      if (requestLine.match(/^https?:\/\//)) {
        targetURL = new URL(request.url)
      } else {
        // 如果不是标准格式，返回伪装页面
        return getUnauthorizedPage()
      }
    } else {
      return getUnauthorizedPage()
    }
    
    // 检查域名白名单
    if (config.allowedDomains.length > 0) {
      const isAllowed = config.allowedDomains.some(domain =>
        targetURL.hostname === domain || targetURL.hostname.endsWith(`.${domain}`)
      )
      if (!isAllowed) {
        return new Response('Forbidden', { 
          status: 403,
          headers: { 'Content-Type': 'text/plain' }
        })
      }
    }
  } catch (error) {
    return new Response('Bad Request', {
      status: 400,
      headers: { 'Content-Type': 'text/plain' }
    })
  }
  
  // 准备转发的请求头
  let newHeaders = new Headers()
  
  // 复制原始请求头，但排除代理相关的头
  const skipHeaders = [
    'proxy-authorization',
    'proxy-connection',
    'proxy-authenticate',
    'cf-connecting-ip',
    'cf-ray',
    'cf-visitor',
    'x-forwarded-for',
    'x-forwarded-proto',
    'x-real-ip'
  ]
  
  for (let [key, value] of request.headers.entries()) {
    if (!skipHeaders.includes(key.toLowerCase())) {
      newHeaders.set(key, value)
    }
  }
  
  // 设置正确的 Host 头
  newHeaders.set('Host', targetURL.host)
  
  // 如果没有 User-Agent，使用配置的
  if (!newHeaders.has('User-Agent')) {
    newHeaders.set('User-Agent', config.browserEmulation.userAgent)
  }
  
  // 创建新请求
  const newRequest = new Request(targetURL, {
    method: request.method,
    headers: newHeaders,
    body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : null,
    redirect: 'manual',
  })
  
  try {
    // 发送请求
    const response = await fetch(newRequest)
    
    // 准备响应头
    let responseHeaders = new Headers(response.headers)
    
    // 移除可能导致问题的头
    responseHeaders.delete('Content-Security-Policy')
    responseHeaders.delete('X-Frame-Options')
    
    // 添加 CORS 头（如果需要）
    responseHeaders.set('Access-Control-Allow-Origin', '*')
    
    // 返回响应
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders
    })
    
  } catch (error) {
    return new Response(`Proxy Error: ${error.message}`, {
      status: 502,
      headers: {
        'Content-Type': 'text/plain',
      }
    })
  }
}

// 导出 fetch handler，需要接收 env 参数
export default {
  async fetch(request, env, ctx) {
    return handleRequest(request, env)
  }
}
