/* ==========================================================================
   Spac2 Checkin — Camera, Precision Timecode & Multi-Country Engine
   ========================================================================== */

(() => {
    'use strict';

    const I18N = {
        en: {
            camPromptTitle: 'Camera Access Required',
            camPromptDesc: 'Allow camera access to capture your verified timecode check-in photo.',
            camDeniedTitle: 'Camera Permission Blocked',
            camDeniedDesc: 'Please enable camera permission in your browser settings and retry.',
            enableCam: 'Enable Camera',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: 'Add check-in note (optional)...',
            gpsBtn: 'GPS',
            gpsLoading: 'Locating...',
            gridBtn: 'Grid',
            mirrorBtn: 'Mirror',
            settingsTitle: 'Timecode & Camera Settings',
            tzLabel: 'Country / Timezone',
            tzAuto: 'Auto-detect (User Local Time)',
            tcFormatLabel: 'Timecode Format',
            stampStyleLabel: 'Watermark Style',
            styleMinimal: 'Minimalist Glass',
            styleSolid: 'High-Contrast Bar',
            styleCorner: 'Clean Corner Text',
            cameraDeviceLabel: 'Camera Device',
            previewTitle: 'Check-in Captured',
            retakeBtn: 'Retake',
            copyBtn: 'Copy',
            copiedBtn: 'Copied!',
            downloadBtn: 'Download Photo',
            historyTitle: 'Recent Check-ins',
            clearBtn: 'Clear',
            emptyHistory: 'No check-in photos yet.'
        },
        vi: {
            camPromptTitle: 'Cần quyền truy cập Camera',
            camPromptDesc: 'Cho phép mở camera để chụp ảnh check-in kèm timecode chính xác.',
            camDeniedTitle: 'Quyền Camera bị chặn',
            camDeniedDesc: 'Vui lòng cấp quyền camera trong cài đặt trình duyệt rồi thử lại.',
            enableCam: 'Bật Camera',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: 'Thêm ghi chú check-in (tùy chọn)...',
            gpsBtn: 'GPS',
            gpsLoading: 'Đang định vị...',
            gridBtn: 'Lưới',
            mirrorBtn: 'Lật gương',
            settingsTitle: 'Cài đặt Timecode & Camera',
            tzLabel: 'Quốc gia / Múi giờ',
            tzAuto: 'Tự động (Giờ thiết bị người dùng)',
            tcFormatLabel: 'Định dạng Timecode',
            stampStyleLabel: 'Kiểu dấu thời gian',
            styleMinimal: 'Kính mờ tối giản',
            styleSolid: 'Thanh tương phản cao',
            styleCorner: 'Chữ góc gọn nhẹ',
            cameraDeviceLabel: 'Thiết bị Camera',
            previewTitle: 'Đã chụp Check-in',
            retakeBtn: 'Chụp lại',
            copyBtn: 'Sao chép',
            copiedBtn: 'Đã chép!',
            downloadBtn: 'Tải ảnh về',
            historyTitle: 'Lịch sử Check-in',
            clearBtn: 'Xóa hết',
            emptyHistory: 'Chưa có ảnh check-in nào.'
        },
        ja: {
            camPromptTitle: 'カメラへのアクセスが必要です',
            camPromptDesc: '正確なタイムコード付きチェックイン写真を撮影するにはカメラを許可してください。',
            camDeniedTitle: 'カメラがブロックされています',
            camDeniedDesc: 'ブラウザの設定でカメラの権限を許可して再試行してください。',
            enableCam: 'カメラを有効にする',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: 'メモを追加（任意）...',
            gpsBtn: 'GPS',
            gpsLoading: '測位中...',
            gridBtn: 'グリッド',
            mirrorBtn: '反転',
            settingsTitle: 'タイムコード・カメラ設定',
            tzLabel: '国 / タイムゾーン',
            tzAuto: '自動検出（ローカル時刻）',
            tcFormatLabel: 'タイムコード形式',
            stampStyleLabel: 'スタンプスタイル',
            styleMinimal: 'ミニマルガラス',
            styleSolid: '高コントラストバー',
            styleCorner: 'コーナーテキスト',
            cameraDeviceLabel: 'カメラデバイス',
            previewTitle: 'チェックイン撮影完了',
            retakeBtn: '撮り直す',
            copyBtn: 'コピー',
            copiedBtn: 'コピー完了',
            downloadBtn: '写真を保存',
            historyTitle: '最近のチェックイン',
            clearBtn: '消去',
            emptyHistory: 'まだ写真がありません。'
        },
        ko: {
            camPromptTitle: '카메라 권한 필요',
            camPromptDesc: '정확한 타임코드 체크인 사진을 촬영하려면 카메라를 허용하세요.',
            camDeniedTitle: '카메라 권한 차단됨',
            camDeniedDesc: '브라우저 설정에서 카메라 권한을 허용한 후 다시 시도하세요.',
            enableCam: '카메라 켜기',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: '체크인 메모 추가 (선택)...',
            gpsBtn: 'GPS',
            gpsLoading: '위치 확인 중...',
            gridBtn: '격자',
            mirrorBtn: '좌우 반전',
            settingsTitle: '타임코드 및 카메라 설정',
            tzLabel: '국가 / 시간대',
            tzAuto: '자동 감지 (사용자 현지 시간)',
            tcFormatLabel: '타임코드 형식',
            stampStyleLabel: '워터마크 스타일',
            styleMinimal: '미니멀 글래스',
            styleSolid: '고대비 바',
            styleCorner: '코너 텍스트',
            cameraDeviceLabel: '카메라 장치',
            previewTitle: '체크인 촬영 완료',
            retakeBtn: '다시 찍기',
            copyBtn: '복사',
            copiedBtn: '복사됨!',
            downloadBtn: '사진 다운로드',
            historyTitle: '최근 체크인',
            clearBtn: '지우기',
            emptyHistory: '저장된 체크인 사진이 없습니다.'
        },
        zh: {
            camPromptTitle: '需要相机权限',
            camPromptDesc: '请允许访问相机以拍摄带精准时间码的打卡照片。',
            camDeniedTitle: '相机权限已被阻止',
            camDeniedDesc: '请在浏览器设置中开启相机权限后重试。',
            enableCam: '启用相机',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: '添加打卡备注（可选）...',
            gpsBtn: 'GPS',
            gpsLoading: '定位中...',
            gridBtn: '网格',
            mirrorBtn: '镜像',
            settingsTitle: '时间码与相机设置',
            tzLabel: '国家 / 时区',
            tzAuto: '自动检测（用户当地时间）',
            tcFormatLabel: '时间码格式',
            stampStyleLabel: '水印样式',
            styleMinimal: '极简毛玻璃',
            styleSolid: '高对比度底栏',
            styleCorner: '简洁角落文字',
            cameraDeviceLabel: '相机设备',
            previewTitle: '打卡拍摄成功',
            retakeBtn: '重拍',
            copyBtn: '复制',
            copiedBtn: '已复制!',
            downloadBtn: '下载照片',
            historyTitle: '最近打卡',
            clearBtn: '清空',
            emptyHistory: '暂无打卡照片。'
        },
        fr: {
            camPromptTitle: 'Accès caméra requis',
            camPromptDesc: 'Autorisez la caméra pour capturer votre photo check-in horodatée.',
            camDeniedTitle: 'Caméra bloquée',
            camDeniedDesc: 'Activez l’autorisation caméra dans votre navigateur et réessayez.',
            enableCam: 'Activer la caméra',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: 'Ajouter une note (optionnel)...',
            gpsBtn: 'GPS',
            gpsLoading: 'Localisation...',
            gridBtn: 'Grille',
            mirrorBtn: 'Miroir',
            settingsTitle: 'Paramètres Timecode & Caméra',
            tzLabel: 'Pays / Fuseau horaire',
            tzAuto: 'Détection auto (heure locale)',
            tcFormatLabel: 'Format Timecode',
            stampStyleLabel: 'Style du filigrane',
            styleMinimal: 'Verre minimaliste',
            styleSolid: 'Barre contraste élevé',
            styleCorner: 'Texte en coin',
            cameraDeviceLabel: 'Appareil photo',
            previewTitle: 'Check-in capturé',
            retakeBtn: 'Reprendre',
            copyBtn: 'Copier',
            copiedBtn: 'Copié !',
            downloadBtn: 'Télécharger',
            historyTitle: 'Check-ins récents',
            clearBtn: 'Effacer',
            emptyHistory: 'Aucune photo enregistrée.'
        },
        es: {
            camPromptTitle: 'Se requiere acceso a la cámara',
            camPromptDesc: 'Permite el acceso a la cámara para tomar tu foto check-in con código de tiempo.',
            camDeniedTitle: 'Cámara bloqueada',
            camDeniedDesc: 'Activa el permiso de cámara en tu navegador e inténtalo de nuevo.',
            enableCam: 'Activar cámara',
            verifiedLabel: 'SPAC2 CHECKIN',
            notePlaceholder: 'Añadir nota de check-in (opcional)...',
            gpsBtn: 'GPS',
            gpsLoading: 'Ubicando...',
            gridBtn: 'Cuadrícula',
            mirrorBtn: 'Espejo',
            settingsTitle: 'Ajustes de Timecode y Cámara',
            tzLabel: 'País / Zona horaria',
            tzAuto: 'Detección automática (hora local)',
            tcFormatLabel: 'Formato de Timecode',
            stampStyleLabel: 'Estilo de marca',
            styleMinimal: 'Cristal minimalista',
            styleSolid: 'Barra alto contraste',
            styleCorner: 'Texto en esquina',
            cameraDeviceLabel: 'Dispositivo de cámara',
            previewTitle: 'Check-in capturado',
            retakeBtn: 'Repetir',
            copyBtn: 'Copiar',
            copiedBtn: '¡Copiado!',
            downloadBtn: 'Descargar foto',
            historyTitle: 'Check-ins recientes',
            clearBtn: 'Limpiar',
            emptyHistory: 'Aún no hay fotos de check-in.'
        }
    };

    const RATIOS = ['4:3', '16:9', '1:1', '3:4'];
    const TIMERS = [0, 3, 5];
    const STORAGE_KEY = 'spac2_checkin_history_v1';
    const PREFS_KEY = 'spac2_checkin_prefs_v1';

    const state = {
        stream: null,
        facingMode: 'user',
        deviceId: '',
        mirrored: true,
        ratioIndex: 0,
        timerIndex: 0,
        grid: false,
        lang: 'auto',
        timezone: 'auto',
        tcFormat: 'ms',
        stampStyle: 'minimal',
        gpsText: '',
        gpsAddress: '',
        noteText: '',
        lastCaptureDataUrl: '',
        lastCaptureFilename: '',
        history: []
    };

    // DOM Elements
    const el = {
        video: document.getElementById('camera-video'),
        viewfinder: document.getElementById('viewfinder'),
        vfGrid: document.getElementById('vf-grid'),
        countdownOverlay: document.getElementById('countdown-overlay'),
        countdownNum: document.getElementById('countdown-num'),
        flashOverlay: document.getElementById('flash-overlay'),
        camFallback: document.getElementById('cam-fallback'),
        fallbackTitle: document.getElementById('fallback-title'),
        fallbackDesc: document.getElementById('fallback-desc'),
        btnRetryCam: document.getElementById('btn-retry-cam'),

        headerTimecode: document.getElementById('header-timecode'),
        headerTz: document.getElementById('header-tz'),
        stampOverlay: document.getElementById('stamp-overlay'),
        stampTimecode: document.getElementById('stamp-timecode'),
        stampDate: document.getElementById('stamp-date'),
        stampTz: document.getElementById('stamp-tz'),
        stampLocation: document.getElementById('stamp-location'),
        stampLocText: document.getElementById('stamp-loc-text'),
        stampAddress: document.getElementById('stamp-address'),
        stampAddrText: document.getElementById('stamp-addr-text'),
        stampNote: document.getElementById('stamp-note'),

        inputNote: document.getElementById('input-note'),
        btnGps: document.getElementById('btn-gps'),
        gpsLabel: document.getElementById('gps-label'),

        btnRatio: document.getElementById('btn-ratio'),
        btnGrid: document.getElementById('btn-grid'),
        btnTimer: document.getElementById('btn-timer'),
        btnMirror: document.getElementById('btn-mirror'),
        btnShutter: document.getElementById('btn-shutter'),
        btnSwitchCam: document.getElementById('btn-switch-cam'),

        langSelect: document.getElementById('lang-select'),
        tzSelect: document.getElementById('tz-select'),
        tcFormatSelect: document.getElementById('tc-format-select'),
        stampStyleSelect: document.getElementById('stamp-style-select'),
        camSelect: document.getElementById('cam-select'),

        btnSettings: document.getElementById('btn-settings'),
        settingsModal: document.getElementById('settings-modal'),
        btnCloseSettings: document.getElementById('btn-close-settings'),

        previewModal: document.getElementById('preview-modal'),
        previewImg: document.getElementById('preview-img'),
        btnClosePreview: document.getElementById('btn-close-preview'),
        btnRetake: document.getElementById('btn-retake'),
        btnCopyImg: document.getElementById('btn-copy-img'),
        btnDownloadImg: document.getElementById('btn-download-img'),

        btnHistory: document.getElementById('btn-history'),
        historyModal: document.getElementById('history-modal'),
        btnCloseHistory: document.getElementById('btn-close-history'),
        btnClearHistory: document.getElementById('btn-clear-history'),
        historyGrid: document.getElementById('history-grid'),
        lastThumbImg: document.getElementById('last-thumb-img'),
        lastThumbIcon: document.getElementById('last-thumb-icon'),
        historyCount: document.getElementById('history-count'),

        canvas: document.getElementById('capture-canvas')
    };

    /* -------------------- Preferences & i18n -------------------- */
    function loadPrefs() {
        try {
            const raw = localStorage.getItem(PREFS_KEY);
            if (raw) {
                const p = JSON.parse(raw);
                if (p.lang) state.lang = p.lang;
                if (p.timezone) state.timezone = p.timezone;
                if (p.tcFormat) state.tcFormat = p.tcFormat;
                if (p.stampStyle) state.stampStyle = p.stampStyle;
                if (typeof p.mirrored === 'boolean') state.mirrored = p.mirrored;
                if (typeof p.grid === 'boolean') state.grid = p.grid;
                if (typeof p.ratioIndex === 'number') state.ratioIndex = p.ratioIndex % RATIOS.length;
            }
        } catch (_) {}

        try {
            const hist = localStorage.getItem(STORAGE_KEY);
            if (hist) state.history = JSON.parse(hist) || [];
        } catch (_) {
            state.history = [];
        }
    }

    function savePrefs() {
        try {
            localStorage.setItem(PREFS_KEY, JSON.stringify({
                lang: state.lang,
                timezone: state.timezone,
                tcFormat: state.tcFormat,
                stampStyle: state.stampStyle,
                mirrored: state.mirrored,
                grid: state.grid,
                ratioIndex: state.ratioIndex
            }));
        } catch (_) {}
    }

    function getActiveLang() {
        if (state.lang !== 'auto' && I18N[state.lang]) return state.lang;
        const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
        return I18N[nav] ? nav : 'en';
    }

    function t(key) {
        const lang = getActiveLang();
        return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    }

    function applyI18n() {
        document.documentElement.lang = getActiveLang();
        document.querySelectorAll('[data-i18n]').forEach(node => {
            const key = node.getAttribute('data-i18n');
            if (key) node.textContent = t(key);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
            const key = node.getAttribute('data-i18n-placeholder');
            if (key) node.placeholder = t(key);
        });
    }

    /* -------------------- Precision Timecode & Timezone -------------------- */
    function getResolvedTimezone() {
        if (state.timezone && state.timezone !== 'auto') return state.timezone;
        try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
        } catch (_) {
            return 'UTC';
        }
    }

    function getUtcOffsetLabel(date, timeZone) {
        try {
            const parts = new Intl.DateTimeFormat('en-US', {
                timeZone,
                timeZoneName: 'longOffset'
            }).formatToParts(date);
            const tzPart = parts.find(p => p.type === 'timeZoneName');
            if (tzPart && tzPart.value) {
                return tzPart.value.replace('GMT', 'UTC');
            }
        } catch (_) {}
        return 'UTC';
    }

    function getClockSnapshot(now = new Date()) {
        const tz = getResolvedTimezone();
        const locale = getActiveLang() === 'vi' ? 'vi-VN' : navigator.language || 'en-US';

        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: tz,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).formatToParts(now);

        const map = {};
        for (const p of parts) map[p.type] = p.value;

        const hh = map.hour === '24' ? '00' : map.hour;
        const mm = map.minute;
        const ss = map.second;
        const ms = now.getMilliseconds();
        const msStr = String(ms).padStart(3, '0');
        const frameStr = String(Math.floor((ms * 30) / 1000)).padStart(2, '0');

        let timecode = `${hh}:${mm}:${ss}.${msStr}`;
        if (state.tcFormat === 'smpte30') timecode = `${hh}:${mm}:${ss}:${frameStr}`;
        else if (state.tcFormat === 'sec') timecode = `${hh}:${mm}:${ss}`;

        const weekday = new Intl.DateTimeFormat(locale, {
            timeZone: tz,
            weekday: 'short'
        }).format(now);

        const dateStr = `${weekday}, ${map.year}-${map.month}-${map.day}`;
        const offsetStr = getUtcOffsetLabel(now, tz);

        return {
            timecode,
            dateStr,
            offsetStr,
            tzName: tz,
            tzLabel: `${offsetStr} (${tz})`,
            fileStamp: `${map.year}${map.month}${map.day}-${hh}${mm}${ss}`
        };
    }

    function tickClock() {
        const snap = getClockSnapshot(new Date());
        el.headerTimecode.textContent = snap.timecode;
        el.headerTz.textContent = snap.offsetStr;
        el.stampTimecode.textContent = snap.timecode;
        el.stampDate.textContent = snap.dateStr;
        el.stampTz.textContent = snap.tzLabel;
        requestAnimationFrame(tickClock);
    }

    /* -------------------- Camera Engine -------------------- */
    async function populateCameraDevices() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const cams = devices.filter(d => d.kind === 'videoinput');
            el.camSelect.innerHTML = '';
            cams.forEach((cam, idx) => {
                const opt = document.createElement('option');
                opt.value = cam.deviceId;
                opt.textContent = cam.label || `Camera ${idx + 1}`;
                if (cam.deviceId === state.deviceId) opt.selected = true;
                el.camSelect.appendChild(opt);
            });
        } catch (_) {}
    }

    async function startCamera() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            showCameraError(true);
            return;
        }

        if (state.stream) {
            state.stream.getTracks().forEach(tr => tr.stop());
            state.stream = null;
        }

        const videoConstraints = state.deviceId
            ? { deviceId: { exact: state.deviceId }, width: { ideal: 1920 }, height: { ideal: 1080 } }
            : { facingMode: state.facingMode, width: { ideal: 1920 }, height: { ideal: 1080 } };

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: videoConstraints,
                audio: false
            });
            state.stream = stream;
            el.video.srcObject = stream;
            el.camFallback.classList.add('hidden');

            const track = stream.getVideoTracks()[0];
            if (track && track.getSettings) {
                const settings = track.getSettings();
                if (settings.deviceId) state.deviceId = settings.deviceId;
                if (settings.facingMode) {
                    state.facingMode = settings.facingMode;
                    state.mirrored = settings.facingMode === 'user';
                    syncMirrorUI();
                }
            }
            await populateCameraDevices();
        } catch (err) {
            const denied = err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
            showCameraError(denied);
        }
    }

    function showCameraError(denied) {
        el.camFallback.classList.remove('hidden');
        el.fallbackTitle.textContent = t(denied ? 'camDeniedTitle' : 'camPromptTitle');
        el.fallbackDesc.textContent = t(denied ? 'camDeniedDesc' : 'camPromptDesc');
    }

    function syncMirrorUI() {
        el.video.classList.toggle('mirrored', state.mirrored);
        el.btnMirror.classList.toggle('active', state.mirrored);
    }

    function syncRatioUI() {
        const ratio = RATIOS[state.ratioIndex];
        el.viewfinder.setAttribute('data-ratio', ratio);
        el.btnRatio.textContent = ratio;
    }

    function syncGridUI() {
        el.vfGrid.classList.toggle('hidden', !state.grid);
        el.btnGrid.classList.toggle('active', state.grid);
    }

    function syncStampUI() {
        el.stampOverlay.setAttribute('data-style', state.stampStyle);
        if (state.gpsText) {
            el.stampLocText.textContent = state.gpsText;
            el.stampLocation.classList.remove('hidden');
        } else {
            el.stampLocation.classList.add('hidden');
        }
        if (state.gpsAddress) {
            el.stampAddrText.textContent = state.gpsAddress;
            el.stampAddress.classList.remove('hidden');
        } else {
            el.stampAddress.classList.add('hidden');
        }
        if (state.noteText.trim()) {
            el.stampNote.textContent = state.noteText.trim();
            el.stampNote.classList.remove('hidden');
        } else {
            el.stampNote.classList.add('hidden');
        }
    }

    /* -------------------- Capture & Burned-in Watermark -------------------- */
    function parseRatio(ratioStr) {
        const [w, h] = ratioStr.split(':').map(Number);
        return w / h;
    }

    function triggerFlash() {
        el.flashOverlay.classList.add('active');
        requestAnimationFrame(() => {
            setTimeout(() => el.flashOverlay.classList.remove('active'), 40);
        });
    }

    function drawRoundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function capturePhoto() {
        if (!state.stream || !el.video.videoWidth) return;

        triggerFlash();
        const snap = getClockSnapshot(new Date());

        const vw = el.video.videoWidth;
        const vh = el.video.videoHeight;
        const targetRatio = parseRatio(RATIOS[state.ratioIndex]);
        const videoRatio = vw / vh;

        let sx = 0, sy = 0, sw = vw, sh = vh;
        if (videoRatio > targetRatio) {
            sw = vh * targetRatio;
            sx = (vw - sw) / 2;
        } else if (videoRatio < targetRatio) {
            sh = vw / targetRatio;
            sy = (vh - sh) / 2;
        }

        const outW = Math.round(sw);
        const outH = Math.round(sh);
        const canvas = el.canvas;
        canvas.width = outW;
        canvas.height = outH;

        const ctx = canvas.getContext('2d');
        ctx.save();
        if (state.mirrored) {
            ctx.translate(outW, 0);
            ctx.scale(-1, 1);
        }
        ctx.drawImage(el.video, sx, sy, sw, sh, 0, 0, outW, outH);
        ctx.restore();

        // Draw burned-in verifiable timestamp stamp
        const scale = Math.max(0.75, Math.min(outW, outH) / 720);
        const pad = Math.round(20 * scale);
        const boxPadX = Math.round(18 * scale);
        const boxPadY = Math.round(14 * scale);

        const badgeFont = `700 ${Math.round(11 * scale)}px "Plus Jakarta Sans", sans-serif`;
        const tcFont = `700 ${Math.round(28 * scale)}px "JetBrains Mono", monospace`;
        const metaFont = `500 ${Math.round(13 * scale)}px "JetBrains Mono", monospace`;
        const extraFont = `500 ${Math.round(13 * scale)}px "Plus Jakarta Sans", sans-serif`;

        const metaText = `${snap.dateStr}  •  ${snap.tzLabel}`;
        const lines = [
            { text: t('verifiedLabel'), font: badgeFont, color: '#fc8424', h: Math.round(16 * scale) },
            { text: snap.timecode, font: tcFont, color: '#ffffff', h: Math.round(34 * scale) },
            { text: metaText, font: metaFont, color: 'rgba(244,244,245,0.88)', h: Math.round(18 * scale) }
        ];
        if (state.gpsText) {
            lines.push({ text: `GPS: ${state.gpsText}`, font: extraFont, color: 'rgba(244,244,245,0.92)', h: Math.round(18 * scale) });
        }
        if (state.gpsAddress) {
            const maxAddrW = Math.max(180, outW - pad * 2 - boxPadX * 2);
            ctx.font = extraFont;
            const words = state.gpsAddress.split(/\s+/);
            let curLine = '';
            for (let wi = 0; wi < words.length; wi++) {
                const testLine = curLine ? `${curLine} ${words[wi]}` : words[wi];
                if (ctx.measureText(testLine).width > maxAddrW && curLine) {
                    lines.push({ text: curLine, font: extraFont, color: 'rgba(244,244,245,0.84)', h: Math.round(18 * scale) });
                    curLine = words[wi];
                } else {
                    curLine = testLine;
                }
            }
            if (curLine) {
                lines.push({ text: curLine, font: extraFont, color: 'rgba(244,244,245,0.84)', h: Math.round(18 * scale) });
            }
        }
        if (state.noteText.trim()) {
            lines.push({ text: state.noteText.trim(), font: extraFont, color: '#ffffff', h: Math.round(18 * scale) });
        }

        let maxW = 0;
        let totalH = boxPadY * 2;
        lines.forEach((l, i) => {
            ctx.font = l.font;
            const w = ctx.measureText(l.text).width;
            if (w > maxW) maxW = w;
            totalH += l.h + (i > 0 ? Math.round(4 * scale) : 0);
        });

        const boxW = Math.min(outW - pad * 2, Math.ceil(maxW + boxPadX * 2));
        const boxX = pad;
        const boxY = outH - pad - totalH;

        ctx.save();
        if (state.stampStyle !== 'corner') {
            drawRoundRect(ctx, boxX, boxY, boxW, totalH, Math.round(14 * scale));
            ctx.fillStyle = state.stampStyle === 'solid' ? 'rgba(9, 9, 11, 0.88)' : 'rgba(9, 9, 11, 0.62)';
            ctx.fill();
            ctx.lineWidth = Math.max(1, scale);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
            ctx.stroke();
        } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
            ctx.shadowBlur = Math.round(8 * scale);
        }

        let curY = boxY + boxPadY;
        lines.forEach((l, i) => {
            ctx.font = l.font;
            ctx.fillStyle = l.color;
            ctx.textBaseline = 'top';
            ctx.fillText(l.text, boxX + boxPadX, curY, boxW - boxPadX * 2);
            curY += l.h + Math.round(4 * scale);
        });
        ctx.restore();

        const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
        const filename = `spac2-checkin-${snap.fileStamp}.jpg`;

        state.lastCaptureDataUrl = dataUrl;
        state.lastCaptureFilename = filename;

        addToHistory({
            dataUrl,
            filename,
            label: `${snap.timecode} • ${snap.offsetStr}`
        });

        openPreview(dataUrl);
    }

    function handleShutterClick() {
        const secs = TIMERS[state.timerIndex];
        if (secs === 0) {
            capturePhoto();
            return;
        }
        let left = secs;
        el.countdownNum.textContent = String(left);
        el.countdownOverlay.classList.remove('hidden');
        const timer = setInterval(() => {
            left -= 1;
            if (left <= 0) {
                clearInterval(timer);
                el.countdownOverlay.classList.add('hidden');
                capturePhoto();
            } else {
                el.countdownNum.textContent = String(left);
            }
        }, 1000);
    }

    /* -------------------- History & Modals -------------------- */
    function addToHistory(item) {
        state.history.unshift(item);
        if (state.history.length > 12) state.history = state.history.slice(0, 12);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
        } catch (_) {
            // Trim if quota exceeded
            state.history = state.history.slice(0, 4);
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history)); } catch (_) {}
        }
        renderHistoryThumb();
    }

    function renderHistoryThumb() {
        const count = state.history.length;
        if (count > 0) {
            el.lastThumbImg.src = state.history[0].dataUrl;
            el.lastThumbImg.classList.remove('hidden');
            el.lastThumbIcon.classList.add('hidden');
            el.historyCount.textContent = String(count);
            el.historyCount.classList.remove('hidden');
        } else {
            el.lastThumbImg.classList.add('hidden');
            el.lastThumbIcon.classList.remove('hidden');
            el.historyCount.classList.add('hidden');
        }
    }

    function openPreview(dataUrl) {
        el.previewImg.src = dataUrl;
        el.btnCopyImg.textContent = t('copyBtn');
        el.previewModal.classList.remove('hidden');
    }

    function renderHistoryModal() {
        el.historyGrid.innerHTML = '';
        if (state.history.length === 0) {
            const empty = document.createElement('p');
            empty.style.color = 'var(--text-muted)';
            empty.style.gridColumn = '1 / -1';
            empty.style.textAlign = 'center';
            empty.textContent = t('emptyHistory');
            el.historyGrid.appendChild(empty);
            return;
        }
        state.history.forEach(item => {
            const card = document.createElement('div');
            card.className = 'history-item';
            const img = document.createElement('img');
            img.src = item.dataUrl;
            img.alt = item.label;
            const meta = document.createElement('div');
            meta.className = 'history-item-meta';
            meta.textContent = item.label;
            card.appendChild(img);
            card.appendChild(meta);
            card.addEventListener('click', () => {
                state.lastCaptureDataUrl = item.dataUrl;
                state.lastCaptureFilename = item.filename;
                el.historyModal.classList.add('hidden');
                openPreview(item.dataUrl);
            });
            el.historyGrid.appendChild(card);
        });
    }

    /* -------------------- GPS Location & Reverse Geocoding -------------------- */
    function formatNominatimAddress(data) {
        if (!data) return '';
        const a = data.address || {};
        const street = [a.house_number, a.road || a.pedestrian || a.footway || a.path].filter(Boolean).join(' ');
        const area = a.neighbourhood || a.quarter || a.suburb || a.hamlet || a.village || a.town;
        const district = a.city_district || a.district || a.county;
        const city = a.city || a.state_district || a.state || a.province;
        const country = a.country;

        const parts = [];
        [street, area, district, city, country].forEach(p => {
            if (p && !parts.includes(p)) parts.push(p);
        });
        return parts.length ? parts.join(', ') : (data.display_name || '');
    }

    async function reverseGeocode(lat, lon) {
        const lang = getActiveLang() === 'vi' ? 'vi' : (navigator.language || 'en').split('-')[0];
        try {
            const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&zoom=18&addressdetails=1&accept-language=${encodeURIComponent(lang)}`;
            const res = await fetch(url, { headers: { Accept: 'application/json' } });
            if (res.ok) {
                const data = await res.json();
                const formatted = formatNominatimAddress(data);
                if (formatted) return formatted;
            }
        } catch (_) {}

        try {
            const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=${encodeURIComponent(lang)}`;
            const res = await fetch(bdcUrl);
            if (res.ok) {
                const d = await res.json();
                const parts = [d.locality, d.city, d.principalSubdivision, d.countryName].filter(Boolean);
                const uniq = [];
                parts.forEach(p => { if (!uniq.includes(p)) uniq.push(p); });
                if (uniq.length) return uniq.join(', ');
            }
        } catch (_) {}

        return '';
    }

    function toggleGPS() {
        if (state.gpsText) {
            state.gpsText = '';
            state.gpsAddress = '';
            el.btnGps.classList.remove('active');
            el.gpsLabel.textContent = t('gpsBtn');
            syncStampUI();
            return;
        }
        if (!navigator.geolocation) return;
        el.gpsLabel.textContent = t('gpsLoading');
        navigator.geolocation.getCurrentPosition(
            async pos => {
                const lat = pos.coords.latitude.toFixed(6);
                const lon = pos.coords.longitude.toFixed(6);
                const acc = Number.isFinite(pos.coords.accuracy) ? Math.round(pos.coords.accuracy) : null;
                state.gpsText = acc ? `${lat}, ${lon} (±${acc}m)` : `${lat}, ${lon}`;
                state.gpsAddress = getActiveLang() === 'vi' ? 'Đang lấy địa chỉ...' : 'Resolving address...';
                el.btnGps.classList.add('active');
                syncStampUI();

                const address = await reverseGeocode(lat, lon);
                if (!state.gpsText) return;
                state.gpsAddress = address;
                el.gpsLabel.textContent = t('gpsBtn');
                syncStampUI();
            },
            () => {
                state.gpsText = '';
                state.gpsAddress = '';
                el.btnGps.classList.remove('active');
                el.gpsLabel.textContent = t('gpsBtn');
                syncStampUI();
            },
            { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
        );
    }

    /* -------------------- Events & Init -------------------- */
    function bindEvents() {
        el.btnRetryCam.addEventListener('click', startCamera);
        el.btnShutter.addEventListener('click', handleShutterClick);

        el.btnSwitchCam.addEventListener('click', () => {
            state.deviceId = '';
            state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
            state.mirrored = state.facingMode === 'user';
            syncMirrorUI();
            startCamera();
        });

        el.btnMirror.addEventListener('click', () => {
            state.mirrored = !state.mirrored;
            syncMirrorUI();
            savePrefs();
        });

        el.btnRatio.addEventListener('click', () => {
            state.ratioIndex = (state.ratioIndex + 1) % RATIOS.length;
            syncRatioUI();
            savePrefs();
        });

        el.btnGrid.addEventListener('click', () => {
            state.grid = !state.grid;
            syncGridUI();
            savePrefs();
        });

        el.btnTimer.addEventListener('click', () => {
            state.timerIndex = (state.timerIndex + 1) % TIMERS.length;
            el.btnTimer.textContent = `${TIMERS[state.timerIndex]}s`;
            el.btnTimer.classList.toggle('active', TIMERS[state.timerIndex] > 0);
        });

        el.inputNote.addEventListener('input', () => {
            state.noteText = el.inputNote.value;
            syncStampUI();
        });

        el.btnGps.addEventListener('click', toggleGPS);

        el.langSelect.addEventListener('change', () => {
            state.lang = el.langSelect.value;
            applyI18n();
            savePrefs();
        });

        el.tzSelect.addEventListener('change', () => {
            state.timezone = el.tzSelect.value;
            savePrefs();
        });

        el.tcFormatSelect.addEventListener('change', () => {
            state.tcFormat = el.tcFormatSelect.value;
            savePrefs();
        });

        el.stampStyleSelect.addEventListener('change', () => {
            state.stampStyle = el.stampStyleSelect.value;
            syncStampUI();
            savePrefs();
        });

        el.camSelect.addEventListener('change', () => {
            state.deviceId = el.camSelect.value;
            startCamera();
        });

        // Modals
        el.btnSettings.addEventListener('click', () => el.settingsModal.classList.remove('hidden'));
        el.btnCloseSettings.addEventListener('click', () => el.settingsModal.classList.add('hidden'));
        el.settingsModal.addEventListener('click', e => {
            if (e.target === el.settingsModal) el.settingsModal.classList.add('hidden');
        });

        el.btnClosePreview.addEventListener('click', () => el.previewModal.classList.add('hidden'));
        el.btnRetake.addEventListener('click', () => el.previewModal.classList.add('hidden'));
        el.previewModal.addEventListener('click', e => {
            if (e.target === el.previewModal) el.previewModal.classList.add('hidden');
        });

        el.btnDownloadImg.addEventListener('click', () => {
            if (!state.lastCaptureDataUrl) return;
            const a = document.createElement('a');
            a.href = state.lastCaptureDataUrl;
            a.download = state.lastCaptureFilename || 'spac2-checkin.jpg';
            a.click();
        });

        el.btnCopyImg.addEventListener('click', async () => {
            if (!state.lastCaptureDataUrl || !navigator.clipboard || !window.ClipboardItem) return;
            try {
                const res = await fetch(state.lastCaptureDataUrl);
                const blob = await res.blob();
                await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
                el.btnCopyImg.textContent = t('copiedBtn');
            } catch (_) {}
        });

        el.btnHistory.addEventListener('click', () => {
            renderHistoryModal();
            el.historyModal.classList.remove('hidden');
        });
        el.btnCloseHistory.addEventListener('click', () => el.historyModal.classList.add('hidden'));
        el.historyModal.addEventListener('click', e => {
            if (e.target === el.historyModal) el.historyModal.classList.add('hidden');
        });
        el.btnClearHistory.addEventListener('click', () => {
            state.history = [];
            try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
            renderHistoryThumb();
            renderHistoryModal();
        });
    }

    function init() {
        loadPrefs();
        el.langSelect.value = state.lang;
        el.tzSelect.value = state.timezone;
        el.tcFormatSelect.value = state.tcFormat;
        el.stampStyleSelect.value = state.stampStyle;

        applyI18n();
        syncMirrorUI();
        syncRatioUI();
        syncGridUI();
        syncStampUI();
        renderHistoryThumb();
        bindEvents();

        requestAnimationFrame(tickClock);
        startCamera();
    }

    init();
})();
