/**
 * Spac2 Audio Converter — Minimalist Modal UI Controller
 * Matches Spac2 Video to MP3 design & interaction flow
 */
(function () {
  'use strict';

  const { AUDIO_FORMATS, initEngine, convertAudioFile } = window.Spac2AudioEngine;

  const $ = (id) => document.getElementById(id);

  // Elements
  const themeToggleBtn = $('themeToggleBtn');
  const themeToggleIcon = $('themeToggleIcon');
  const dropzone = $('dropzone');
  const fileInput = $('fileInput');
  const urlForm = $('urlForm');
  const audioUrlInput = $('audioUrlInput');

  const editorModal = $('editorModal');
  const closeModalBtn = $('closeModalBtn');
  const modalTitle = $('modalTitle');
  const modalSubtitle = $('modalSubtitle');

  const modalSettingsView = $('modalSettingsView');
  const modalProcessingView = $('modalProcessingView');
  const modalResultView = $('modalResultView');

  const settingsFooter = $('settingsFooter');
  const processingFooter = $('processingFooter');
  const resultFooter = $('resultFooter');

  const batchFilesWrap = $('batchFilesWrap');
  const batchCountLabel = $('batchCountLabel');
  const batchFilesList = $('batchFilesList');

  const sourceAudio = $('sourceAudio');
  const sourceVideo = $('sourceVideo');
  const previewNotice = $('previewNotice');
  const formatPills = $('formatPills');
  const formatDescLabel = $('formatDescLabel');

  const trimSection = $('trimSection');
  const startRange = $('startRange');
  const endRange = $('endRange');
  const startLabel = $('startLabel');
  const endLabel = $('endLabel');
  const clipDurationLabel = $('clipDurationLabel');
  const btnSetStart = $('btnSetStart');
  const btnSetEnd = $('btnSetEnd');

  const progressPercent = $('progressPercent');
  const progressText = $('progressText');
  const progressBar = $('progressBar');

  const resultName = $('resultName');
  const resultSub = $('resultSub');
  const resultAudio = $('resultAudio');
  const batchResultList = $('batchResultList');
  const resultMetaBadge = $('resultMetaBadge');

  const convertBtn = $('convertBtn');
  const convertBtnLabel = $('convertBtnLabel');
  const cancelBtn = $('cancelBtn');
  const backToSettingsBtn = $('backToSettingsBtn');
  const downloadBtn = $('downloadBtn');
  const downloadBtnLabel = $('downloadBtnLabel');

  // State
  let selectedFiles = [];
  let sourceObjectUrl = null;
  let mediaDuration = 0;
  let activeMediaEl = sourceAudio;
  let isCancelled = false;
  let convertedResults = []; // { name, blob, url, formatSpec }

  const settings = {
    format: 'mp3',
    bitrate: '192',
    channels: 'original',
    sampleRate: 'original',
    volume: '0',
    fade: '0'
  };

  // Theme Toggle
  function syncThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    themeToggleIcon.className = isDark ? 'ph-bold ph-sun text-base' : 'ph-bold ph-moon text-base';
    themeToggleBtn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('spac2_audio_converter_theme', isDark ? 'dark' : 'light');
      localStorage.setItem('spac2_theme', isDark ? 'dark' : 'light');
    } catch (_) {}
    syncThemeIcon();
  });
  syncThemeIcon();

  // Helpers
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = (sec % 60).toFixed(1).padStart(4, '0');
    return `${String(m).padStart(2, '0')}:${s}`;
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
  }

  function getBaseName(name) {
    return (name || 'audio').replace(/\.[^.]+$/, '');
  }

  function isVideoFile(file) {
    if (file.type && file.type.startsWith('video/')) return true;
    return /\.(mp4|m4v|mov|mkv|avi|webm|wmv|flv|3gp|3g2|3gpp|ts|mts|m2ts|vob|mpg|mpeg|ogv)$/i.test(file.name || '');
  }

  function setModalView(view) {
    modalSettingsView.classList.add('hidden');
    modalProcessingView.classList.add('hidden');
    modalResultView.classList.add('hidden');

    settingsFooter.classList.add('hidden');
    processingFooter.classList.add('hidden');
    resultFooter.classList.add('hidden');

    if (view === 'settings') {
      modalSettingsView.classList.remove('hidden');
      settingsFooter.classList.remove('hidden');
    } else if (view === 'processing') {
      modalProcessingView.classList.remove('hidden');
      processingFooter.classList.remove('hidden');
    } else if (view === 'result') {
      modalResultView.classList.remove('hidden');
      resultFooter.classList.remove('hidden');
    }
  }

  function renderFormatPills() {
    formatPills.innerHTML = '';
    Object.values(AUDIO_FORMATS).forEach((fmt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-option${settings.format === fmt.id ? ' active' : ''}`;
      btn.dataset.value = fmt.id;
      btn.textContent = fmt.label;
      formatPills.appendChild(btn);
    });
    updateFormatUI();
  }

  function updateFormatUI() {
    const spec = AUDIO_FORMATS[settings.format] || AUDIO_FORMATS.mp3;
    formatDescLabel.textContent = spec.desc || '';

    // Disable bitrate pills for lossless formats
    const bitrateGroup = document.querySelector('[data-setting="bitrate"]');
    if (bitrateGroup) {
      bitrateGroup.querySelectorAll('.pill-option').forEach((btn) => {
        btn.disabled = !spec.lossy;
      });
    }

    const countText = selectedFiles.length > 1 ? ` (${selectedFiles.length} files)` : '';
    convertBtnLabel.textContent = `Convert to ${spec.label}${countText}`;
  }

  // Pill option click delegation
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill-option');
    if (!btn || btn.disabled) return;
    const group = btn.closest('[data-setting]');
    if (!group) return;

    const key = group.getAttribute('data-setting');
    const val = btn.getAttribute('data-value');
    if (!key || val === null) return;

    settings[key] = val;
    group.querySelectorAll('.pill-option').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    if (key === 'format') {
      updateFormatUI();
    }
  });

  // Trim Range Logic
  function updateTrimUI() {
    let s = parseFloat(startRange.value) || 0;
    let e = parseFloat(endRange.value) || 0;
    if (s > e) {
      e = s;
      endRange.value = String(e);
    }
    startLabel.textContent = formatTime(s);
    endLabel.textContent = formatTime(e);
    clipDurationLabel.textContent = `${Math.max(0, e - s).toFixed(1)}s`;
  }

  startRange.addEventListener('input', updateTrimUI);
  endRange.addEventListener('input', updateTrimUI);

  btnSetStart.addEventListener('click', () => {
    const cur = activeMediaEl ? activeMediaEl.currentTime : 0;
    startRange.value = String(Math.min(cur, parseFloat(endRange.value) || cur));
    updateTrimUI();
  });

  btnSetEnd.addEventListener('click', () => {
    const cur = activeMediaEl ? activeMediaEl.currentTime : mediaDuration;
    endRange.value = String(Math.max(cur, parseFloat(startRange.value) || 0));
    updateTrimUI();
  });

  function cleanupResults() {
    convertedResults.forEach((r) => {
      if (r.url) URL.revokeObjectURL(r.url);
    });
    convertedResults = [];
    resultAudio.removeAttribute('src');
    resultAudio.load();
    batchResultList.innerHTML = '';
    batchResultList.classList.add('hidden');
    resultAudio.classList.remove('hidden');
  }

  function closeModal() {
    isCancelled = true;
    editorModal.classList.add('hidden');
    sourceAudio.pause();
    sourceVideo.pause();
    if (sourceObjectUrl) {
      URL.revokeObjectURL(sourceObjectUrl);
      sourceObjectUrl = null;
    }
    cleanupResults();
  }

  closeModalBtn.addEventListener('click', closeModal);
  editorModal.addEventListener('click', (e) => {
    if (e.target === editorModal) closeModal();
  });

  const SUPPORTED_MEDIA_EXT_RE = /\.(mp3|wav|wave|flac|m4a|alac|aac|ogg|oga|ogv|opus|wma|asf|aiff|aif|aifc|ac3|eac3|dts|webm|mka|mkv|mp4|m4v|mov|avi|wmv|flv|3gp|3g2|3gpp|3ga|m4b|m4p|m4r|au|snd|caf|amr|awb|ape|wv|mpc|mp2|mpa|mp1|spx|gsm|ra|rm|ts|mts|m2ts|vob|mpg|mpeg|voc|w64|rf64)$/i;
  const NON_MEDIA_EXT_RE = /\.(txt|md|csv|json|xml|html|htm|css|js|ts|jsx|tsx|pdf|doc|docx|xls|xlsx|ppt|pptx|zip|rar|7z|tar|gz|exe|msi|dll|dmg|iso|jpg|jpeg|png|gif|webp|svg|bmp|ico|heic|avif)$/i;

  function isSupportedMediaFile(file) {
    if (!file) return false;
    const type = (file.type || '').toLowerCase();
    const name = file.name || '';
    if (type.startsWith('audio/') || type.startsWith('video/')) return true;
    if (type === 'application/ogg' || type === 'application/x-matroska' || type === 'application/vnd.rn-realmedia') return true;
    if (SUPPORTED_MEDIA_EXT_RE.test(name)) return true;
    // Allow extensionless files or octet-stream unless clearly a non-media file
    if (!NON_MEDIA_EXT_RE.test(name) && (!type || type === 'application/octet-stream')) return true;
    return false;
  }

  function normalizeExtAlias(ext) {
    if (ext === 'wave') return 'wav';
    if (ext === 'aif' || ext === 'aifc') return 'aiff';
    if (ext === 'oga') return 'ogg';
    return ext;
  }

  function openModalWithFiles(files) {
    const allFiles = Array.from(files || []);
    const mediaFiles = allFiles.filter(isSupportedMediaFile);
    if (!mediaFiles.length) {
      if (allFiles.length) {
        alert('Unsupported file type. Please select audio or video files (MP3, WAV, FLAC, M4A, AAC, OGG, OPUS, WMA, AIFF, AC3, WEBM, MKA, AU, CAF, MP4, MOV, MKV, etc.).');
      }
      return;
    }
    selectedFiles = mediaFiles;

    cleanupResults();
    if (sourceObjectUrl) {
      URL.revokeObjectURL(sourceObjectUrl);
      sourceObjectUrl = null;
    }

    const first = selectedFiles[0];
    sourceObjectUrl = URL.createObjectURL(first);

    // Suggest a different target format if input matches current selection
    const extMatch = /\.([a-z0-9]+)$/i.exec(first.name || '');
    const inExt = normalizeExtAlias(extMatch ? extMatch[1].toLowerCase() : '');
    if (inExt && inExt === settings.format) {
      settings.format = inExt === 'mp3' ? 'wav' : 'mp3';
    }
    renderFormatPills();

    if (selectedFiles.length > 1) {
      modalTitle.textContent = `Convert ${selectedFiles.length} Media Files`;
      modalSubtitle.textContent = `Total: ${formatBytes(selectedFiles.reduce((a, f) => a + f.size, 0))}`;
      batchFilesWrap.classList.remove('hidden');
      batchFilesWrap.classList.add('flex');
      batchCountLabel.textContent = `${selectedFiles.length} files`;
      batchFilesList.innerHTML = '';
      selectedFiles.forEach((f) => {
        const chip = document.createElement('span');
        chip.className = 'text-xs px-2.5 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 truncate max-w-[180px]';
        chip.textContent = f.name;
        chip.title = f.name;
        batchFilesList.appendChild(chip);
      });
      trimSection.classList.add('hidden');
    } else {
      modalTitle.textContent = 'Convert Audio';
      modalSubtitle.textContent = `${first.name} (${formatBytes(first.size)})`;
      batchFilesWrap.classList.add('hidden');
      batchFilesWrap.classList.remove('flex');
      trimSection.classList.remove('hidden');
    }

    // Setup preview player
    sourceAudio.onerror = null;
    sourceVideo.onerror = null;
    sourceAudio.onloadedmetadata = null;
    sourceVideo.onloadedmetadata = null;
    if (previewNotice) {
      previewNotice.classList.add('hidden');
      previewNotice.textContent = '';
    }

    if (isVideoFile(first)) {
      sourceAudio.classList.add('hidden');
      sourceVideo.classList.remove('hidden');
      sourceVideo.src = sourceObjectUrl;
      activeMediaEl = sourceVideo;
    } else {
      sourceVideo.classList.add('hidden');
      sourceAudio.classList.remove('hidden');
      sourceAudio.src = sourceObjectUrl;
      activeMediaEl = sourceAudio;
    }

    mediaDuration = 0;
    startRange.min = 0;
    startRange.max = 10;
    startRange.value = 0;
    endRange.min = 0;
    endRange.max = 10;
    endRange.value = 10;
    updateTrimUI();

    activeMediaEl.onloadedmetadata = () => {
      if (previewNotice) previewNotice.classList.add('hidden');
      const dur = Number.isFinite(activeMediaEl.duration) ? activeMediaEl.duration : 0;
      mediaDuration = dur;
      if (dur > 0) {
        startRange.max = dur.toFixed(1);
        endRange.max = dur.toFixed(1);
        endRange.value = dur.toFixed(1);
        updateTrimUI();
      }
    };

    activeMediaEl.onerror = () => {
      if (previewNotice) {
        previewNotice.textContent = 'Browser preview unavailable for this format — conversion will still work.';
        previewNotice.classList.remove('hidden');
      }
    };

    setModalView('settings');
    editorModal.classList.remove('hidden');
  }

  // Dropzone events
  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length) {
      openModalWithFiles(e.target.files);
      fileInput.value = '';
    }
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('dropzone-active');
    });
  });

  ['dragleave', 'drop'].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('dropzone-active');
    });
  });

  dropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
      openModalWithFiles(e.dataTransfer.files);
    }
  });

  // URL Form
  urlForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = (audioUrlInput.value || '').trim();
    if (!url) return;

    const btn = urlForm.querySelector('button[type="submit"]');
    const oldHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="ph-bold ph-spinner animate-spin text-base"></i>';

    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const blob = await resp.blob();
      const urlPath = new URL(url).pathname;
      const rawName = urlPath.split('/').pop() || 'audio-from-url';
      const filename = decodeURIComponent(rawName.split('?')[0]) || 'audio-from-url';
      const file = new File([blob], filename, blob.type ? { type: blob.type } : undefined);
      openModalWithFiles([file]);
      audioUrlInput.value = '';
    } catch (err) {
      alert(`Could not load URL directly (CORS or network error): ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = oldHtml;
    }
  });

  // Convert Action
  convertBtn.addEventListener('click', async () => {
    if (!selectedFiles.length) return;
    isCancelled = false;
    cleanupResults();
    sourceAudio.pause();
    sourceVideo.pause();

    setModalView('processing');
    progressPercent.textContent = '0%';
    progressBar.style.width = '0%';
    progressText.textContent = 'Loading FFmpeg WASM engine...';

    try {
      await initEngine();
    } catch (_) {}

    if (isCancelled) return;

    const formatSpec = AUDIO_FORMATS[settings.format] || AUDIO_FORMATS.mp3;
    const total = selectedFiles.length;
    const fadeVal = Number(settings.fade) || 0;
    const isNormalize = settings.volume === 'normalize';
    const volumeDb = isNormalize ? 0 : Number(settings.volume) || 0;

    try {
      for (let i = 0; i < total; i++) {
        if (isCancelled) return;
        const file = selectedFiles[i];
        progressText.textContent = total > 1
          ? `Converting ${i + 1}/${total}: ${file.name}`
          : `Converting to ${formatSpec.label}...`;

        const options = {
          bitrate: Number(settings.bitrate) || 192,
          sampleRate: settings.sampleRate,
          channels: settings.channels,
          volumeDb,
          normalize: isNormalize,
          fadeIn: fadeVal,
          fadeOut: fadeVal,
          duration: total === 1 ? mediaDuration : 0,
          trimStart: total === 1 ? Number(startRange.value) : 0,
          trimEnd: total === 1 && mediaDuration > 0 && Number(endRange.value) < mediaDuration - 0.1
            ? Number(endRange.value)
            : 0
        };

        const blob = await convertAudioFile(file, settings.format, options, (pct) => {
          if (isCancelled) return;
          const overall = Math.round(((i + pct / 100) / total) * 100);
          progressPercent.textContent = `${overall}%`;
          progressBar.style.width = `${overall}%`;
        });

        if (isCancelled) return;

        const outName = `${getBaseName(file.name)}.${formatSpec.ext}`;
        const outUrl = URL.createObjectURL(blob);
        convertedResults.push({ name: outName, blob, url: outUrl, formatSpec });
      }

      showResultView();
    } catch (err) {
      if (isCancelled) return;
      alert(`Conversion error: ${err && err.message ? err.message : err}`);
      setModalView('settings');
    }
  });

  cancelBtn.addEventListener('click', () => {
    isCancelled = true;
    setModalView('settings');
  });

  backToSettingsBtn.addEventListener('click', () => {
    setModalView('settings');
  });

  function showResultView() {
    if (!convertedResults.length) return;
    const formatSpec = convertedResults[0].formatSpec;

    if (convertedResults.length === 1) {
      const res = convertedResults[0];
      resultName.textContent = res.name;
      resultSub.textContent = `Audio converted to ${formatSpec.label}`;
      resultAudio.src = res.url;
      resultAudio.classList.remove('hidden');
      batchResultList.classList.add('hidden');
      resultMetaBadge.textContent = `${formatSpec.label} • ${formatBytes(res.blob.size)}`;
      downloadBtnLabel.textContent = `Download .${formatSpec.ext.toUpperCase()}`;
    } else {
      resultName.textContent = `${convertedResults.length} files converted to ${formatSpec.label}`;
      resultSub.textContent = 'Ready to preview or download all as ZIP';
      resultAudio.classList.add('hidden');
      batchResultList.classList.remove('hidden');
      batchResultList.innerHTML = '';

      let totalSize = 0;
      convertedResults.forEach((res) => {
        totalSize += res.blob.size;
        const item = document.createElement('div');
        item.className = 'flex items-center justify-between gap-2 bg-white border border-zinc-200 rounded-xl px-3 py-2';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'text-xs font-medium text-zinc-900 truncate flex-1';
        nameSpan.textContent = res.name;

        const sizeSpan = document.createElement('span');
        sizeSpan.className = 'text-[11px] text-zinc-500 shrink-0';
        sizeSpan.textContent = formatBytes(res.blob.size);

        const dlLink = document.createElement('a');
        dlLink.href = res.url;
        dlLink.download = res.name;
        dlLink.className = 'text-xs font-semibold px-3 py-1 rounded-full bg-zinc-900 text-white hover:bg-zinc-700 transition shrink-0';
        dlLink.textContent = 'Download';

        item.appendChild(nameSpan);
        item.appendChild(sizeSpan);
        item.appendChild(dlLink);
        batchResultList.appendChild(item);
      });

      resultMetaBadge.textContent = `${convertedResults.length} × ${formatSpec.label} • ${formatBytes(totalSize)}`;
      downloadBtnLabel.textContent = 'Download All (.ZIP)';
    }

    setModalView('result');
  }

  downloadBtn.addEventListener('click', async () => {
    if (!convertedResults.length) return;

    if (convertedResults.length === 1) {
      const res = convertedResults[0];
      const a = document.createElement('a');
      a.href = res.url;
      a.download = res.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }

    if (typeof window.JSZip === 'undefined') {
      alert('ZIP library is still loading, please download individual files.');
      return;
    }

    downloadBtn.disabled = true;
    try {
      const zip = new window.JSZip();
      convertedResults.forEach((res) => {
        zip.file(res.name, res.blob);
      });
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `spac2-audio-converted-${Date.now()}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } finally {
      downloadBtn.disabled = false;
    }
  });

  // Warm up FFmpeg WASM silently in background
  initEngine();
})();
