/**
 * Spac2 Audio Converter — Universal Client-Side Audio Conversion Engine
 * Primary Engine: FFmpeg.wasm (single-threaded core, no COOP/COEP required)
 * Fallback Engine: Web Audio API + Pure JS WAV Encoder / WasmMediaEncoder (MP3)
 */
(function (global) {
  'use strict';

  const AUDIO_FORMATS = {
    mp3: {
      id: 'mp3',
      label: 'MP3',
      ext: 'mp3',
      mime: 'audio/mpeg',
      codec: 'libmp3lame',
      lossy: true,
      defaultBitrate: 192,
      validSampleRates: [8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000],
      maxChannels: 2,
      desc: 'Universal lossy format'
    },
    wav: {
      id: 'wav',
      label: 'WAV',
      ext: 'wav',
      mime: 'audio/wav',
      codec: 'pcm_s16le',
      lossy: false,
      desc: 'Uncompressed lossless PCM'
    },
    flac: {
      id: 'flac',
      label: 'FLAC',
      ext: 'flac',
      mime: 'audio/flac',
      codec: 'flac',
      lossy: false,
      desc: 'Lossless compressed audio'
    },
    m4a: {
      id: 'm4a',
      label: 'M4A (AAC)',
      ext: 'm4a',
      mime: 'audio/mp4',
      codec: 'aac',
      container: 'ipod',
      lossy: true,
      defaultBitrate: 192,
      desc: 'Apple & mobile standard'
    },
    alac: {
      id: 'alac',
      label: 'M4A (ALAC)',
      ext: 'm4a',
      mime: 'audio/mp4',
      codec: 'alac',
      container: 'ipod',
      lossy: false,
      desc: 'Apple Lossless Audio'
    },
    aac: {
      id: 'aac',
      label: 'AAC',
      ext: 'aac',
      mime: 'audio/aac',
      codec: 'aac',
      container: 'adts',
      lossy: true,
      defaultBitrate: 192,
      desc: 'Advanced Audio Coding'
    },
    ogg: {
      id: 'ogg',
      label: 'OGG (Vorbis)',
      ext: 'ogg',
      mime: 'audio/ogg',
      codec: 'libvorbis',
      lossy: true,
      defaultBitrate: 192,
      desc: 'Open-source Vorbis audio'
    },
    opus: {
      id: 'opus',
      label: 'OPUS',
      ext: 'opus',
      mime: 'audio/opus',
      codec: 'libopus',
      lossy: true,
      defaultBitrate: 128,
      validSampleRates: [8000, 12000, 16000, 24000, 48000],
      forceValidRate: true,
      desc: 'High-efficiency modern codec'
    },
    wma: {
      id: 'wma',
      label: 'WMA',
      ext: 'wma',
      mime: 'audio/x-ms-wma',
      codec: 'wmav2',
      container: 'asf',
      lossy: true,
      defaultBitrate: 192,
      validSampleRates: [8000, 11025, 16000, 22050, 32000, 44100, 48000],
      maxChannels: 2,
      desc: 'Windows Media Audio'
    },
    aiff: {
      id: 'aiff',
      label: 'AIFF',
      ext: 'aiff',
      mime: 'audio/aiff',
      codec: 'pcm_s16be',
      container: 'aiff',
      lossy: false,
      desc: 'Apple lossless studio PCM'
    },
    ac3: {
      id: 'ac3',
      label: 'AC3',
      ext: 'ac3',
      mime: 'audio/ac3',
      codec: 'ac3',
      container: 'ac3',
      lossy: true,
      defaultBitrate: 192,
      validSampleRates: [32000, 44100, 48000],
      forceValidRate: true,
      maxChannels: 6,
      desc: 'Dolby Digital Audio'
    },
    webm: {
      id: 'webm',
      label: 'WEBM (Opus)',
      ext: 'webm',
      mime: 'audio/webm',
      codec: 'libopus',
      container: 'webm',
      lossy: true,
      defaultBitrate: 128,
      validSampleRates: [8000, 12000, 16000, 24000, 48000],
      forceValidRate: true,
      desc: 'WebM streaming audio'
    },
    mka: {
      id: 'mka',
      label: 'MKA',
      ext: 'mka',
      mime: 'audio/x-matroska',
      codec: 'libopus',
      container: 'matroska',
      lossy: true,
      defaultBitrate: 160,
      validSampleRates: [8000, 12000, 16000, 24000, 48000],
      forceValidRate: true,
      desc: 'Matroska Audio container'
    },
    au: {
      id: 'au',
      label: 'AU',
      ext: 'au',
      mime: 'audio/basic',
      codec: 'pcm_s16be',
      container: 'au',
      lossy: false,
      desc: 'Sun/NeXT lossless PCM'
    },
    caf: {
      id: 'caf',
      label: 'CAF',
      ext: 'caf',
      mime: 'audio/x-caf',
      codec: 'pcm_s16le',
      container: 'caf',
      lossy: false,
      desc: 'Apple Core Audio Format'
    }
  };

  const CDN_BASES = [
    {
      ffmpeg: 'https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/dist/umd',
      core: 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd'
    },
    {
      ffmpeg: 'https://unpkg.com/@ffmpeg/ffmpeg@0.12.10/dist/umd',
      core: 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd'
    }
  ];

  let ffmpegInstance = null;
  let loadPromise = null;
  let engineState = 'idle'; // 'idle' | 'loading' | 'ready' | 'fallback'
  let lastEngineError = '';
  let jobQueuePromise = Promise.resolve();

  async function toBlobURL(url, mimeType) {
    const resp = await fetch(url, { mode: 'cors' });
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status} loading ${url}`);
    }
    const buf = await resp.arrayBuffer();
    const blob = new Blob([buf], { type: mimeType });
    return URL.createObjectURL(blob);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (global.FFmpegWASM && global.FFmpegWASM.FFmpeg) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
      document.head.appendChild(script);
    });
  }

  async function initEngine(onStatus) {
    if (engineState === 'ready' && ffmpegInstance) return 'ffmpeg';
    if (loadPromise) return loadPromise;

    engineState = 'loading';
    lastEngineError = '';
    if (onStatus) onStatus('loading', 'Loading FFmpeg WASM...');

    loadPromise = (async () => {
      let lastErr = null;
      for (const cdn of CDN_BASES) {
        let ffmpeg = null;
        try {
          await loadScript(`${cdn.ffmpeg}/ffmpeg.js`);
          if (!global.FFmpegWASM || !global.FFmpegWASM.FFmpeg) {
            throw new Error('FFmpegWASM global not found');
          }

          ffmpeg = new global.FFmpegWASM.FFmpeg();
          const [classWorkerURL, coreURL, wasmURL] = await Promise.all([
            toBlobURL(`${cdn.ffmpeg}/814.ffmpeg.js`, 'text/javascript'),
            toBlobURL(`${cdn.core}/ffmpeg-core.js`, 'text/javascript'),
            toBlobURL(`${cdn.core}/ffmpeg-core.wasm`, 'application/wasm')
          ]);

          await ffmpeg.load({
            classWorkerURL,
            coreURL,
            wasmURL
          });

          ffmpegInstance = ffmpeg;
          engineState = 'ready';
          lastEngineError = '';
          if (onStatus) onStatus('ready', 'FFmpeg WASM Ready');
          return 'ffmpeg';
        } catch (err) {
          lastErr = err;
          if (ffmpeg && typeof ffmpeg.terminate === 'function') {
            try { ffmpeg.terminate(); } catch (_) {}
          }
          console.warn('FFmpeg CDN load attempt failed:', err);
        }
      }

      engineState = 'fallback';
      lastEngineError = lastErr ? (lastErr.message || String(lastErr)) : 'Failed to load FFmpeg WASM';
      loadPromise = null;
      if (onStatus) {
        onStatus('fallback', 'Web Audio Fallback Mode');
      }
      console.warn('FFmpeg unavailable, using Web Audio fallback:', lastErr);
      return 'fallback';
    })();

    return loadPromise;
  }

  function snapSampleRate(requestedRate, validRates) {
    if (!validRates || !validRates.length) return requestedRate;
    if (validRates.includes(requestedRate)) return requestedRate;
    let best = validRates[0];
    let minDiff = Math.abs(requestedRate - best);
    for (let i = 1; i < validRates.length; i++) {
      const diff = Math.abs(requestedRate - validRates[i]);
      if (diff < minDiff) {
        minDiff = diff;
        best = validRates[i];
      }
    }
    return best;
  }

  const MIME_TO_EXT = {
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/wav': 'wav',
    'audio/x-wav': 'wav',
    'audio/wave': 'wav',
    'audio/flac': 'flac',
    'audio/x-flac': 'flac',
    'audio/mp4': 'm4a',
    'audio/x-m4a': 'm4a',
    'audio/aac': 'aac',
    'audio/aacp': 'aac',
    'audio/ogg': 'ogg',
    'application/ogg': 'ogg',
    'audio/opus': 'opus',
    'audio/webm': 'webm',
    'audio/x-ms-wma': 'wma',
    'audio/aiff': 'aiff',
    'audio/x-aiff': 'aiff',
    'audio/ac3': 'ac3',
    'audio/x-matroska': 'mka',
    'audio/basic': 'au',
    'audio/x-caf': 'caf',
    'audio/amr': 'amr',
    'video/mp4': 'mp4',
    'video/webm': 'webm',
    'video/quicktime': 'mov',
    'video/x-matroska': 'mkv',
    'video/x-msvideo': 'avi',
    'video/x-ms-wmv': 'wmv',
    'video/x-flv': 'flv',
    'video/3gpp': '3gp',
    'video/ogg': 'ogv'
  };

  function getSafeInputExt(file) {
    const filename = typeof file === 'string' ? file : (file && file.name) || '';
    const m = /\.([a-z0-9]{1,8})$/i.exec(filename.trim());
    if (m) return m[1].toLowerCase();
    const mime = (file && file.type ? String(file.type).split(';')[0].trim().toLowerCase() : '');
    if (mime && MIME_TO_EXT[mime]) return MIME_TO_EXT[mime];
    return 'audio';
  }

  function buildFFmpegArgs(inputName, outputName, formatSpec, options, safeMode = false) {
    const args = [];
    const trimStart = Number(options.trimStart);
    const trimEnd = Number(options.trimEnd);
    const hasStart = !Number.isNaN(trimStart) && trimStart > 0;
    const hasEnd = !Number.isNaN(trimEnd) && trimEnd > 0 && (!hasStart || trimEnd > trimStart + 0.05);

    if (hasStart) {
      args.push('-ss', trimStart.toFixed(3));
    }

    args.push('-i', inputName);

    if (hasEnd) {
      const clipDuration = hasStart ? (trimEnd - trimStart) : trimEnd;
      if (clipDuration > 0.05) {
        args.push('-t', clipDuration.toFixed(3));
      }
    }

    // Strip video, subtitle, and data streams (e.g. MP4/MOV/MKV/WEBM or MP3 cover art)
    args.push('-vn', '-sn', '-dn');

    // Codec
    args.push('-c:a', formatSpec.codec);

    // Bitrate for lossy formats
    if (formatSpec.lossy) {
      const br = Number(options.bitrate) || formatSpec.defaultBitrate || 192;
      args.push('-b:a', `${br}k`);
    }

    // Sample rate
    let sampleRate = options.sampleRate && options.sampleRate !== 'original'
      ? Number(options.sampleRate)
      : null;

    if (formatSpec.validSampleRates) {
      if (sampleRate) {
        sampleRate = snapSampleRate(sampleRate, formatSpec.validSampleRates);
      } else if (formatSpec.forceValidRate || safeMode) {
        sampleRate = snapSampleRate(48000, formatSpec.validSampleRates);
      }
    } else if (safeMode && !sampleRate) {
      sampleRate = 44100;
    }
    if (sampleRate) {
      args.push('-ar', String(sampleRate));
    }

    // Channels
    let channels = options.channels && options.channels !== 'original'
      ? Number(options.channels)
      : null;
    if (!channels && safeMode) {
      channels = formatSpec.maxChannels ? Math.min(2, formatSpec.maxChannels) : 2;
    } else if (channels && formatSpec.maxChannels && channels > formatSpec.maxChannels) {
      channels = formatSpec.maxChannels;
    }
    if (channels) {
      args.push('-ac', String(channels));
    }

    // Audio filter chain
    const filters = [];
    const volumeDb = Number(options.volumeDb || 0);
    if (volumeDb !== 0) {
      filters.push(`volume=${volumeDb}dB`);
    }
    if (options.normalize && !safeMode) {
      filters.push('loudnorm=I=-16:TP=-1.5:LRA=11');
    }
    const fadeIn = Number(options.fadeIn || 0);
    if (fadeIn > 0) {
      filters.push(`afade=t=in:st=0:d=${fadeIn}`);
    }
    const fadeOut = Number(options.fadeOut || 0);
    const duration = Number(options.duration || 0);
    if (fadeOut > 0 && duration > fadeOut) {
      const effectiveEnd = (!Number.isNaN(trimEnd) && trimEnd > 0 && trimEnd < duration) ? trimEnd : duration;
      const effectiveStart = (!Number.isNaN(trimStart) && trimStart > 0) ? trimStart : 0;
      const clipLen = effectiveEnd - effectiveStart;
      if (clipLen > fadeOut) {
        filters.push(`afade=t=out:st=${(clipLen - fadeOut).toFixed(3)}:d=${fadeOut}`);
      }
    }

    if (filters.length > 0) {
      args.push('-af', filters.join(','));
    }

    if (formatSpec.container) {
      args.push('-f', formatSpec.container);
    }

    args.push('-y', outputName);
    return args;
  }

  function extractUsefulError(logLines, exitCode) {
    const joined = logLines.slice(-25).join('\n');
    if (/does not contain any stream|Output file #0 does not contain any stream|Stream map .* matches no streams/i.test(joined)) {
      return 'This file does not contain a readable audio track.';
    }
    if (/Invalid data found when processing input/i.test(joined)) {
      return 'The file appears corrupted or uses an unreadable container format.';
    }
    if (/Unknown decoder|Decoder .* not found/i.test(joined)) {
      return 'The audio codec inside this file is not supported by the browser engine.';
    }
    const errLine = [...logLines].reverse().find((l) => /error|invalid|failed|unsupported/i.test(l));
    if (errLine) {
      return `Conversion failed: ${errLine.trim().slice(0, 140)}`;
    }
    return `FFmpeg exited with code ${exitCode}`;
  }

  async function convertWithFFmpeg(file, formatSpec, options, onProgress) {
    const ffmpeg = ffmpegInstance;
    const uid = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const inExt = getSafeInputExt(file);
    const inputName = `in_${uid}.${inExt}`;
    const outputName = `out_${uid}.${formatSpec.ext}`;
    const logLines = [];

    const progressHandler = ({ progress }) => {
      if (onProgress && typeof progress === 'number') {
        const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));
        onProgress(pct);
      }
    };
    const logHandler = ({ message }) => {
      if (message) {
        logLines.push(message);
        if (logLines.length > 60) logLines.shift();
      }
    };

    ffmpeg.on('progress', progressHandler);
    ffmpeg.on('log', logHandler);
    try {
      const fileBytes = new Uint8Array(await file.arrayBuffer());
      await ffmpeg.writeFile(inputName, fileBytes);

      let args = buildFFmpegArgs(inputName, outputName, formatSpec, options, false);
      let exitCode = await ffmpeg.exec(args);

      // Retry in safeMode (downmix to stereo, normalize sample rate, skip loudnorm) if first attempt failed
      if (exitCode !== 0) {
        try { await ffmpeg.deleteFile(outputName); } catch (_) {}
        args = buildFFmpegArgs(inputName, outputName, formatSpec, options, true);
        exitCode = await ffmpeg.exec(args);
      }

      if (exitCode !== 0) {
        throw new Error(extractUsefulError(logLines, exitCode));
      }

      const outData = await ffmpeg.readFile(outputName);
      if (!outData || outData.length === 0) {
        throw new Error('Converted file is empty');
      }

      if (onProgress) onProgress(100);
      return new Blob([outData.buffer], { type: formatSpec.mime });
    } catch (err) {
      // If WASM worker crashed, reset engine state so next conversion can reinitialize
      if (err && /abort|runtimeerror|out of memory|worker/i.test(String(err.message || err))) {
        ffmpegInstance = null;
        loadPromise = null;
        engineState = 'idle';
      }
      throw err;
    } finally {
      ffmpeg.off('progress', progressHandler);
      ffmpeg.off('log', logHandler);
      try { await ffmpeg.deleteFile(inputName); } catch (_) {}
      try { await ffmpeg.deleteFile(outputName); } catch (_) {}
    }
  }

  // Fallback WAV encoder using Web Audio API
  function encodeWavFromAudioBuffer(audioBuffer) {
    const numChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const length = audioBuffer.length;
    const bytesPerSample = 2;
    const dataSize = length * numChannels * bytesPerSample;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    function writeString(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
    view.setUint16(32, numChannels * bytesPerSample, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, dataSize, true);

    const channels = [];
    for (let ch = 0; ch < numChannels; ch++) {
      channels.push(audioBuffer.getChannelData(ch));
    }

    let offset = 44;
    for (let i = 0; i < length; i++) {
      for (let ch = 0; ch < numChannels; ch++) {
        let sample = channels[ch][i];
        if (sample > 1) sample = 1;
        else if (sample < -1) sample = -1;
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
        offset += 2;
      }
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }

  function getSupportedMediaRecorderMime(formatId) {
    if (typeof global.MediaRecorder === 'undefined') return null;
    const candidates = {
      webm: ['audio/webm;codecs=opus', 'audio/webm'],
      opus: ['audio/ogg;codecs=opus', 'audio/webm;codecs=opus'],
      ogg: ['audio/ogg;codecs=opus', 'audio/ogg']
    }[formatId];
    if (!candidates) return null;
    for (const mime of candidates) {
      if (global.MediaRecorder.isTypeSupported(mime)) return mime;
    }
    return null;
  }

  async function encodeWithMediaRecorder(audioBuffer, mimeType, bitrateKbps, onProgress) {
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    const ctx = new AudioCtx({ sampleRate: audioBuffer.sampleRate });
    try {
      const dest = ctx.createMediaStreamDestination();
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(dest);

      const chunks = [];
      const recorder = new global.MediaRecorder(dest.stream, {
        mimeType,
        audioBitsPerSecond: (Number(bitrateKbps) || 128) * 1000
      });

      const done = new Promise((resolve, reject) => {
        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunks.push(e.data);
        };
        recorder.onerror = (e) => reject(e.error || new Error('MediaRecorder encoding failed'));
        recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType.split(';')[0] }));
      });

      const durationMs = Math.max(100, audioBuffer.duration * 1000);
      const startTime = Date.now();
      const timer = setInterval(() => {
        if (onProgress) {
          const pct = Math.min(95, 60 + Math.round(((Date.now() - startTime) / durationMs) * 35));
          onProgress(pct);
        }
      }, 200);

      recorder.start(250);
      source.start(0);
      source.onended = () => {
        clearInterval(timer);
        if (recorder.state !== 'inactive') recorder.stop();
      };

      const blob = await done;
      if (onProgress) onProgress(100);
      return blob;
    } finally {
      try { await ctx.close(); } catch (_) {}
    }
  }

  async function convertWithWebAudioFallback(file, formatSpec, options, onProgress) {
    const recorderMime = formatSpec.id !== 'wav' ? getSupportedMediaRecorderMime(formatSpec.id) : null;
    if (formatSpec.id !== 'wav' && !recorderMime) {
      const reason = lastEngineError ? ` (${lastEngineError})` : '';
      throw new Error(`FFmpeg engine is required to convert to ${formatSpec.label}. Please check your internet connection and reload.${reason}`);
    }
    if (onProgress) onProgress(20);
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    const ctx = new AudioCtx();
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      if (onProgress) onProgress(50);

      const trimStart = Math.max(0, Number(options.trimStart) || 0);
      const rawEnd = Number(options.trimEnd);
      const trimEnd = (!Number.isNaN(rawEnd) && rawEnd > trimStart) ? Math.min(rawEnd, decoded.duration) : decoded.duration;
      const clipDuration = Math.max(0.05, trimEnd - trimStart);

      const targetRate = options.sampleRate && options.sampleRate !== 'original'
        ? Number(options.sampleRate)
        : (formatSpec.validSampleRates ? snapSampleRate(decoded.sampleRate, formatSpec.validSampleRates) : decoded.sampleRate);
      const targetChannels = options.channels && options.channels !== 'original'
        ? Number(options.channels)
        : decoded.numberOfChannels;

      const offline = new OfflineAudioContext(
        targetChannels,
        Math.max(1, Math.ceil(clipDuration * targetRate)),
        targetRate
      );
      const source = offline.createBufferSource();
      source.buffer = decoded;

      const gainNode = offline.createGain();
      const volumeDb = Number(options.volumeDb || 0);
      const baseGain = volumeDb !== 0 ? Math.pow(10, volumeDb / 20) : 1;
      gainNode.gain.setValueAtTime(baseGain, 0);

      const fadeIn = Number(options.fadeIn || 0);
      if (fadeIn > 0 && clipDuration > fadeIn) {
        gainNode.gain.setValueAtTime(0.0001, 0);
        gainNode.gain.linearRampToValueAtTime(baseGain, fadeIn);
      }
      const fadeOut = Number(options.fadeOut || 0);
      if (fadeOut > 0 && clipDuration > fadeOut) {
        gainNode.gain.setValueAtTime(baseGain, clipDuration - fadeOut);
        gainNode.gain.linearRampToValueAtTime(0.0001, clipDuration);
      }

      source.connect(gainNode);
      gainNode.connect(offline.destination);
      source.start(0, trimStart, clipDuration);

      const rendered = await offline.startRendering();
      if (onProgress) onProgress(75);

      if (formatSpec.id === 'wav') {
        const blob = encodeWavFromAudioBuffer(rendered);
        if (onProgress) onProgress(100);
        return blob;
      }

      return await encodeWithMediaRecorder(rendered, recorderMime, options.bitrate, onProgress);
    } finally {
      try { await ctx.close(); } catch (_) {}
    }
  }

  /**
   * Queued conversion so single-threaded FFmpeg.wasm never races on concurrent files.
   */
  function convertAudioFile(file, targetFormatId, options = {}, onProgress) {
    const formatSpec = AUDIO_FORMATS[targetFormatId];
    if (!formatSpec) {
      return Promise.reject(new Error(`Unsupported target format: ${targetFormatId}`));
    }

    const runTask = async () => {
      const mode = await initEngine();
      if (mode === 'ffmpeg' && ffmpegInstance) {
        return convertWithFFmpeg(file, formatSpec, options, onProgress);
      }
      return convertWithWebAudioFallback(file, formatSpec, options, onProgress);
    };

    const next = jobQueuePromise.then(runTask, runTask);
    jobQueuePromise = next.catch(() => {});
    return next;
  }

  global.Spac2AudioEngine = {
    AUDIO_FORMATS,
    initEngine,
    convertAudioFile,
    getEngineState: () => engineState
  };
})(window);
