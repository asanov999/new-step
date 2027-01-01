'use strict';
window.NewStepCloud = (() => {
  const cfg = window.NEWSTEP_CLOUD_CONFIG || {};
  const url = String(cfg.url || '').replace(/\/$/, '');
  const key = String(cfg.anonKey || '');
  const enabled = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) && Boolean(key);
  const storageKey = 'newstep-cloud-session-v1';
  let delta=0;
  let recovery = false, session = null, refreshPromise = null, timer = null, pending = null;
  const read = () => { try { return JSON.parse(localStorage.getItem(storageKey) || 'null'); } catch { return null; } };
  const store = s => { session = s; try { if (s) localStorage.setItem(storageKey, JSON.stringify(s)); else localStorage.removeItem(storageKey); } catch {} };
  async function request(path, method = 'GET', body, token, extra = {}) {
    if (!enabled) throw Error('Cloud is not configured');
    const res = await fetch(url + path, { method, headers: { apikey: key, Authorization: 'Bearer ' + (token || key), 'Content-Type': 'application/json', ...extra }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const clock=Date.parse(res.headers.get('date'));
    if(Number.isFinite(clock))delta=clock-Date.now();
    const data = await res.json().catch(() => null);
    if (!res.ok) throw Error(data?.msg || data?.message || data?.error_description || 'Request failed');
    return data;
  }
  function accept(s) {
    if (!s?.access_token || !s?.refresh_token || !s?.user?.id) throw Error('Invalid session');
    store({ ...s, expires_at: s.expires_at || Math.floor(Date.now()/1000) + (s.expires_in || 3600) });
    return session.user;
  }
  async function token() {
    if (!session) return null;
    if (session.expires_at > Date.now()/1000 + 60) return session.access_token;
    if (!refreshPromise) refreshPromise = request('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:session.refresh_token})
      .then(s => { accept(s); return session.access_token; }).catch(() => { store(null); return null; }).finally(() => { refreshPromise = null; });
    return refreshPromise;
  }
  async function restore() {
    if (!enabled) return null;
    const params = new URLSearchParams(location.hash.slice(1));
    if (params.has('access_token') && params.has('refresh_token')) {
      recovery = params.get('type') === 'recovery';
      const access = params.get('access_token');
      history.replaceState(null, '', location.pathname + location.search + '#register');
      const user = await request('/auth/v1/user','GET',undefined,access);
      return accept({access_token:access, refresh_token:params.get('refresh_token'), expires_in:Number(params.get('expires_in')) || 3600, user});
    }
    session = read();
    const access = await token();
    if (!access) return null;
    try { const user = await request('/auth/v1/user','GET',undefined,access); return user; }
    catch { store(null); return null; }
  }
  async function login(email, password) { return accept(await request('/auth/v1/token?grant_type=password','POST',{email,password})); }
  async function signup(email, password) {
    const redirect = encodeURIComponent(location.origin + location.pathname);
    const s = await request('/auth/v1/signup?redirect_to=' + redirect,'POST',{email,password});
    return s?.access_token ? accept(s) : null;
  }
  async function recover(email) {
    return request('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname),'POST',{email});
  }
  async function updatePassword(password) {
    const access = await token(); if (!access) throw Error('Session expired');
    await request('/auth/v1/user','PUT',{password},access); recovery = false;
  }
  async function load() {
    const access = await token(); if (!access || !session?.user?.id) throw Error('Session unavailable');
    const rows = await request('/rest/v1/newstep_progress?user_id=eq.' + encodeURIComponent(session.user.id) + '&select=progress','GET',undefined,access);
    return rows?.[0]?.progress || null;
  }
  async function flush() {
    clearTimeout(timer); const value = pending; pending = null;
    const access = await token(); if(!value)return false;if(!access||!session?.user?.id)throw Error('Session unavailable');
    await request('/rest/v1/newstep_progress?on_conflict=user_id','POST',{user_id:session.user.id,progress:value},access,{Prefer:'resolution=merge-duplicates,return=minimal'});
    return true;
  }
  function queue(value, onError) {
    if (!session) return;
    pending = JSON.parse(JSON.stringify(value)); clearTimeout(timer);
    timer = setTimeout(() => { flush().catch(() => { if (!pending && session) pending = value; onError?.(); }); }, 700);
  }
  async function logout() {
    if (pending) await flush();
    const access = await token();
    if (access) await request('/auth/v1/logout','POST',undefined,access).catch(() => {});
    clearTimeout(timer); pending = null; store(null);
  }
  return { offset:()=>delta, enabled, restore, login, signup, recover, updatePassword, isRecovery: () => recovery, load, queue, flush, logout, user: () => session?.user || null };
})();
