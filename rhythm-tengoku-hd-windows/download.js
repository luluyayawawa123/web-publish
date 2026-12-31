const abortError = () => new DOMException('下载已取消', 'AbortError');
const checkAbort = signal => { if (signal?.aborted) throw abortError(); };
const hex = bytes => [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, '0')).join('');

export function validateManifest(input, manifestUrl) {
  if (!input || !/^\d+\.\d+\.\d+$/.test(input.version) ||
      typeof input.filename !== 'string' || !input.filename.endsWith('.7z') || /[\\/]/.test(input.filename) ||
      !Number.isSafeInteger(input.bytes) || input.bytes <= 0 || !/^[a-f0-9]{64}$/i.test(input.sha256) ||
      !Array.isArray(input.parts) || !input.parts.length) throw new Error('下载清单格式不正确。');
  const base = new URL(manifestUrl, location.href);
  let total = 0;
  const parts = input.parts.map((p, index) => {
    if (!p || typeof p.url !== 'string' || !p.url) throw new Error(`第 ${index + 1} 片地址不正确。`);
    const url = new URL(p.url, base);
    if (url.origin !== base.origin || !['http:', 'https:'].includes(url.protocol) ||
        !Number.isSafeInteger(p.bytes) || p.bytes <= 0 || p.bytes >= 50 * 1048576 ||
        !/^[a-f0-9]{64}$/i.test(p.sha256)) throw new Error(`第 ${index + 1} 片清单不正确。`);
    total += p.bytes;
    return {...p, url: url.href, sha256: p.sha256.toLowerCase()};
  });
  if (total !== input.bytes) throw new Error('清单中的总大小不一致。');
  return {...input, parts};
}

function pause(ms, signal) {
  return new Promise((resolve, reject) => {
    checkAbort(signal);
    const stop = () => { clearTimeout(timer); reject(abortError()); };
    const timer = setTimeout(() => { signal?.removeEventListener('abort', stop); resolve(); }, ms);
    signal?.addEventListener('abort', stop, {once: true});
  });
}

async function readPart(part, index, verified, total, signal, onProgress) {
  checkAbort(signal);
  const response = await fetch(part.url, {signal, cache: 'no-store'});
  if (!response.ok) throw new Error(`第 ${index + 1} 片暂时无法下载（${response.status}）。`);
  if (!response.body) throw new Error('浏览器未能读取下载数据。');
  const buffer = new Uint8Array(part.bytes);
  const reader = response.body.getReader();
  let offset = 0;
  try {
    for (;;) {
      checkAbort(signal);
      const {done, value} = await reader.read();
      if (done) break;
      if (offset + value.length > part.bytes) throw new Error(`第 ${index + 1} 片大小不匹配。`);
      buffer.set(value, offset);
      offset += value.length;
      onProgress({received: verified + offset, verified, total, part: index + 1, phase: 'download'});
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (offset !== part.bytes) throw new Error(`第 ${index + 1} 片下载不完整。`);
  checkAbort(signal);
  const digest = hex(await crypto.subtle.digest('SHA-256', buffer));
  checkAbort(signal);
  if (digest !== part.sha256) throw new Error(`第 ${index + 1} 片校验失败。请重试下载。`);
  return buffer;
}

export async function downloadParts(input, {manifestUrl, signal, saveHandle = null, onProgress = () => {}, attempts = 2} = {}) {
  const manifest = validateManifest(input, manifestUrl);
  if (!crypto.subtle) throw new Error('浏览器不支持下载校验，请使用更新的 Chrome 或 Edge 重试。');
  let writer = null;
  let temporary = null;
  const buffers = [];
  let verified = 0;
  try {
    checkAbort(signal);
    if (!saveHandle && !navigator.storage?.getDirectory && manifest.bytes > 256 * 1048576) throw new Error('此浏览器不支持大文件合并保存，请使用更新的 Chrome 或 Edge 重试。');
    if (saveHandle) writer = await saveHandle.createWritable();
    else if (navigator.storage?.getDirectory) {
      const root = await navigator.storage.getDirectory();
      const directory = await root.getDirectoryHandle('rhythm-tengoku-hd-downloads', {create: true});
      // Only our old files in our own directory; keep the active File alive.
      for await (const [name, handle] of directory.entries()) {
        if (handle.kind === 'file' && /^v[\d.]+-[a-f0-9-]+\.tmp$/.test(name)) {
          const file = await handle.getFile();
          if (file.lastModified < Date.now() - 86400000) await directory.removeEntry(name).catch(() => {});
        }
      }
      const name = `v${manifest.version}-${crypto.randomUUID()}.tmp`;
      const handle = await directory.getFileHandle(name, {create: true});
      temporary = {directory, name, handle};
      writer = await handle.createWritable();
    }
    for (let index = 0; index < manifest.parts.length; index++) {
      let bytes;
      for (let attempt = 0; attempt < attempts; attempt++) {
        try {
          bytes = await readPart(manifest.parts[index], index, verified, manifest.bytes, signal, onProgress);
          break;
        } catch (error) {
          if (signal?.aborted || error.name === 'AbortError') throw abortError();
          if (attempt + 1 === attempts) throw error;
          onProgress({received: verified, verified, total: manifest.bytes, part: index + 1, phase: 'retry'});
          await pause(250, signal);
        }
      }
      checkAbort(signal);
      if (writer) await writer.write(bytes);
      else buffers.push(new Blob([bytes]));
      verified += bytes.length;
      onProgress({received: verified, verified, total: manifest.bytes, part: index + 1, phase: 'verified'});
    }
    checkAbort(signal);
    if (writer) {
      onProgress({received: verified, verified, total: manifest.bytes, part: manifest.parts.length, phase: 'finalizing'});
      await writer.close();
    }
    const blob = temporary ? await temporary.handle.getFile() : writer ? null : new Blob(buffers, {type: 'application/x-7z-compressed'});
    // Finish browser-side Blob construction before handing its URL to downloads.
    if (blob) await blob.slice(-1).arrayBuffer();
    checkAbort(signal);
    return {filename: manifest.filename, bytes: verified, blob, storage: temporary ? 'opfs' : writer ? 'save-picker' : 'memory'};
  } catch (error) {
    if (writer) await writer.abort().catch(() => {});
    if (temporary) await temporary.directory.removeEntry(temporary.name).catch(() => {});
    throw error;
  }
}

async function init() {
  const configElement = document.getElementById('release-config');
  if (!configElement) return;
  const config = JSON.parse(configElement.textContent);
  const button = document.getElementById('download-hd');
  const cancel = document.getElementById('cancel-download');
  const status = document.getElementById('download-status');
  const progress = document.getElementById('download-progress');
  if (!config.manifestUrl) return;
  let manifest;
  const manifestUrl = new URL(config.manifestUrl, location.href).href;
  try {
    const response = await fetch(manifestUrl, {cache: 'no-store'});
    if (!response.ok) throw new Error('下载清单暂时无法读取，请稍后刷新页面重试。');
    if (!crypto.subtle || !/^[a-f0-9]{64}$/i.test(config.manifestSHA256 || '')) throw new Error('下载校验不可用，请刷新页面，或使用更新的 Chrome 或 Edge 重试。');
    const rawManifest = await response.arrayBuffer();
    if (hex(await crypto.subtle.digest('SHA-256', rawManifest)) !== config.manifestSHA256.toLowerCase()) throw new Error('下载清单校验失败，请刷新页面后重试。');
    manifest = validateManifest(JSON.parse(new TextDecoder().decode(rawManifest)), manifestUrl);
    if (config.version && config.version !== manifest.version) throw new Error('下载版本信息不一致，请刷新页面。');
    button.disabled = false;
    button.textContent = `国内下载 · V${manifest.version} · 7z · ${(manifest.bytes / 1000000).toFixed(1)} MB`;
    status.textContent = '本站下载，自动合并为一个 7z 文件。下载期间请保持页面打开。';
  } catch (error) {
    status.textContent = error.message;
    status.dataset.state = 'error';
    return;
  }
  let controller;
  let downloadURL;
  window.addEventListener('pagehide', () => { if (downloadURL) URL.revokeObjectURL(downloadURL); });
  cancel.addEventListener('click', () => controller?.abort());
  button.addEventListener('click', async () => {
    controller = new AbortController();
    button.disabled = true;
    cancel.hidden = false;
    cancel.disabled = false;
    progress.hidden = false;
    progress.value = 0;
    progress.max = manifest.bytes;
    status.dataset.state = 'working';
    try {
      let saveHandle = null;
      // Invoked directly within the user's click before asynchronous network work.
      if (typeof window.showSaveFilePicker === 'function') {
        saveHandle = await window.showSaveFilePicker({suggestedName: manifest.filename, types: [{description: '7z 压缩包', accept: {'application/x-7z-compressed': ['.7z']}}]});
      }
      const result = await downloadParts(manifest, {manifestUrl, signal: controller.signal, saveHandle,
        onProgress(p) {
          progress.value = p.received;
          if (p.phase === 'finalizing') { cancel.disabled = true; status.textContent = '正在完成保存…'; return; }
          const percent = Math.floor(p.received / p.total * 100);
          status.textContent = p.phase === 'retry' ? `第 ${p.part} 片正在重试…` : `下载中 ${percent}% · 已校验 ${p.part - (p.phase === 'verified' ? 0 : 1)} / ${manifest.parts.length}`;
        }});
      if (result.blob) {
        if (downloadURL) URL.revokeObjectURL(downloadURL);
        const url = downloadURL = URL.createObjectURL(result.blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = result.filename;
        link.hidden = true;
        document.body.append(link);
        link.click();
        link.remove();
      }
      status.textContent = result.blob ? '全部分片校验通过，已交给浏览器下载。下载结束后请使用 7-Zip 解压。' : '文件已保存，全部分片校验通过。请使用 7-Zip 解压。';
      status.dataset.state = 'complete';
    } catch (error) {
      const cancelled = controller.signal.aborted || error.name === 'AbortError';
      const storageError = ['QuotaExceededError', 'NotReadableError', 'SecurityError'].includes(error.name);
      status.textContent = cancelled ? '已取消。可以重新下载。' : storageError ? '浏览器临时空间不足或不可用，请释放磁盘空间后重试，或换用更新的 Chrome 或 Edge。' : error.message;
      status.dataset.state = cancelled ? 'cancelled' : 'error';
    } finally {
      button.disabled = false;
      button.textContent = '重新下载（本站 7z）';
      cancel.hidden = true;
      controller = null;
    }
  });
}
init();
