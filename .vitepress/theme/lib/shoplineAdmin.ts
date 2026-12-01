/** 吉印客应用 CDN（ApiMiddleware：Bearer 为应用 token，店铺 handle / Shopline token 由后端解析） */
export const GIIKIN_APP_API_BASE = 'https://shopline-app-cdn.qgergdv.com'

/** @deprecated 浏览器直调 Shopline OpenAPI 易受店铺 IP 白名单（433）影响，安装器已改走吉印客代理接口 */
export const SHOPLINE_METAFIELD_API_VERSION = 'v20260901'

export type MetafieldFieldConfig = {
  key: string
  name: string
  type: string
  description?: string
  required?: boolean
  namespace?: string
  ownerResource?: string
  access?: { admin?: string }
  validations?: Array<{ name: string; value: string }>
}

export type InstallerTemplate = {
  id: string
  title: string
  docHref?: string
  defaults?: {
    namespace?: string
    ownerResource?: string
    access?: { admin?: string }
  }
  fields: MetafieldFieldConfig[]
}

export type InstallStatus =
  | { state: 'pending' }
  | { state: 'creating' }
  | { state: 'created'; id?: number }
  | { state: 'skipped'; reason: string }
  | { state: 'failed'; reason: string }

declare global {
  interface Window {
    System?: {
      import: (name: string) => Promise<any>
    }
  }
}

const SYSTEMJS_CORE = 'https://shopline-scripts-cdn.qgergdv.com/systemjs/core/system.min.js'
const SYSTEMJS_MAP = 'https://shopline-scripts-cdn.qgergdv.com/systemjs/config/map.json'

let systemJsReadyPromise: Promise<void> | null = null

function loadScript(src: string, attrs: Record<string, string> = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-shopline-loader="${src}"]`)
    if (existing) {
      resolve()
      return
    }
    const s = document.createElement('script')
    s.src = src
    s.dataset.shoplineLoader = src
    for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v)
    s.onload = () => resolve()
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
}

function injectImportMap(): void {
  const existing = document.querySelector('script[type="systemjs-importmap"][data-shopline-map]')
  if (existing) return
  const s = document.createElement('script')
  s.type = 'systemjs-importmap'
  s.src = SYSTEMJS_MAP
  s.crossOrigin = 'anonymous'
  s.dataset.shoplineMap = '1'
  document.head.appendChild(s)
}

export async function loadSystemJs(): Promise<void> {
  if (systemJsReadyPromise) return systemJsReadyPromise
  systemJsReadyPromise = (async () => {
    injectImportMap()
    await loadScript(SYSTEMJS_CORE)
    if (!window.System) throw new Error('SystemJS 未加载成功')
  })()
  return systemJsReadyPromise
}

export async function getAccessToken(handle: string): Promise<string> {
  await loadSystemJs()
  // adminApi 内部用固定 sessionKey 缓存 token，不区分 handle，
  // 必须在每次换 handle 前清除，否则会复用上一个店铺的 token
  try { sessionStorage.removeItem('GiikinApp001AccessToken') } catch {}
  const mod = await window.System!.import('adminApi')
  const AdminApi = mod.adminApi
  if (!AdminApi) throw new Error('adminApi 模块未导出 adminApi')
  const instance = new AdminApi('001', handle)
  const token = await instance.ready()
  if (!token || typeof token !== 'string') {
    throw new Error('获取 accessToken 失败：handle 不正确或网络异常')
  }
  return token
}

export type CreateOutcome =
  | { ok: true; id?: number }
  | { ok: false; alreadyExists: boolean; status: number; message: string }

export function giikinMetafieldDefinitionCreateUrl(): string {
  return `${GIIKIN_APP_API_BASE}/product/metafield/definition/create`
}

function buildMetafieldDefinitionBody(
  field: MetafieldFieldConfig,
  defaults: { namespace: string; ownerResource: string; access?: { admin?: string } }
): Record<string, unknown> {
  const namespace = field.namespace ?? defaults.namespace
  const ownerResource = field.ownerResource ?? defaults.ownerResource

  const body: Record<string, unknown> = {
    name: field.name,
    key: field.key,
    namespace,
    owner_resource: ownerResource,
    type: field.type,
  }
  if (field.description) body.description = field.description
  // Shopline：只有 $app: 命名空间才能带 access.admin；普通命名空间（如 my_fields）禁止传 access
  const accessAdmin = field.access?.admin ?? defaults.access?.admin
  if (namespace.startsWith('$app:') && accessAdmin) {
    body.access = { admin: accessAdmin }
  }
  if (field.validations?.length) {
    body.validations = field.validations
  }
  return body
}

function parseGiikinOutcome(payload: any, httpStatus: number): CreateOutcome {
  const bizCode = typeof payload?.code === 'number' ? payload.code : httpStatus
  const data = payload?.data
  const defId =
    data?.definition?.id ??
    data?.id ??
    payload?.definition?.id

  if (bizCode === 200 && defId != null) {
    return { ok: true, id: Number(defId) }
  }

  const message = String(
    payload?.message ??
    payload?.errors ??
    (typeof payload === 'string' ? payload : `HTTP ${httpStatus}`)
  )

  const alreadyExists =
    /already\s*exist|exists|is\s*exist|重复|已存在|duplicate/i.test(message)

  return { ok: false, alreadyExists, status: bizCode || httpStatus, message }
}

export async function createMetafieldDefinition(
  handle: string,
  token: string,
  field: MetafieldFieldConfig,
  defaults: { namespace: string; ownerResource: string; access?: { admin?: string } }
): Promise<CreateOutcome> {
  const body = buildMetafieldDefinitionBody(field, defaults)
  const url = giikinMetafieldDefinitionCreateUrl()

  // token 须由 getAccessToken(handle) 取得，与 handle 绑定；后端据此解析已授权店铺并代调 Shopline

  let resp: Response
  try {
    resp = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(body),
    })
  } catch (e: any) {
    return { ok: false, alreadyExists: false, status: 0, message: `网络/跨域错误: ${e?.message ?? e}` }
  }

  let payload: any = null
  try { payload = await resp.json() } catch { payload = null }

  if (!payload) {
    return { ok: false, alreadyExists: false, status: resp.status, message: `HTTP ${resp.status}` }
  }

  return parseGiikinOutcome(payload, resp.status)
}

export function buildFallbackScript(
  handle: string,
  template: InstallerTemplate
): string {
  const defaults = {
    namespace: template.defaults?.namespace ?? 'my_fields',
    ownerResource: template.defaults?.ownerResource ?? 'products',
    access: template.defaults?.access,
  }
  const fieldsJson = JSON.stringify(template.fields, null, 2)
  const defaultsJson = JSON.stringify(defaults, null, 2)
  return `// 把以下整段粘贴到 ${handle}.myshopline.com 后台任意页面的浏览器 Console 后回车
(async () => {
  const HANDLE = ${JSON.stringify(handle)};
  const API = '${GIIKIN_APP_API_BASE}/product/metafield/definition/create';
  const DEFAULTS = ${defaultsJson};
  const FIELDS = ${fieldsJson};
  await new Promise((resolve, reject) => {
    const s1 = document.createElement('script');
    s1.src = 'https://shopline-scripts-cdn.qgergdv.com/systemjs/core/system.min.js';
    s1.onload = () => {
      const s2 = document.createElement('script');
      s2.type = 'systemjs-importmap';
      s2.src = 'https://shopline-scripts-cdn.qgergdv.com/systemjs/config/map.json';
      s2.crossOrigin = 'anonymous';
      s2.onload = resolve;
      s2.onerror = reject;
      document.head.appendChild(s2);
    };
    s1.onerror = reject;
    document.head.appendChild(s1);
  });
  const Module = await System.import('adminApi');
  const adminApi = new Module.adminApi('001', HANDLE);
  const token = await adminApi.ready();
  if (!token) { console.error('TOKEN 获取失败'); return; }
  console.log('TOKEN ready');
  const results = [];
  for (const f of FIELDS) {
    const ns = f.namespace || DEFAULTS.namespace;
    const or = f.ownerResource || DEFAULTS.ownerResource;
    const def = { name: f.name, key: f.key, namespace: ns, owner_resource: or, type: f.type };
    if (f.description) def.description = f.description;
    const accessAdmin = (f.access && f.access.admin) || (DEFAULTS.access && DEFAULTS.access.admin);
    if (String(ns).indexOf('$app:') === 0 && accessAdmin) def.access = { admin: accessAdmin };
    if (f.validations) def.validations = f.validations;
    try {
      const resp = await fetch(API, {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(def),
      });
      const data = await resp.json().catch(() => null);
      const ok = data && data.code === 200;
      const msg = data && (data.message || data.errors) || resp.status;
      results.push({ key: f.key, code: data && data.code, http: resp.status, ok, msg });
    } catch (e) {
      results.push({ key: f.key, http: 0, ok: false, msg: String(e) });
    }
  }
  console.table(results);
})();
`
}
