window.__ModuleLoader__.load({
  id: 'dsh-html-run-preview',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;

    const NS = 'dshHtmlRunPreview';
    const TAB_ID = 'dsh-html-run-preview/preview';
    const TAB_KIND = 'html-run-preview';
    const STORAGE_PREFIX = 'dsh-html-run-preview:v1:';
    const STREAM_DEBOUNCE_MS = 450;

    const LOCALES = {
      en: {
        run: 'Run',
        running: 'Previewing',
        runAria: 'Run HTML in sidebar preview',
        tabTitle: 'HTML Preview',
        streaming: 'Streaming…',
        viewportDesktop: 'Switch to mobile width (375px)',
        viewportMobile: 'Switch to full width',
        copy: 'Copy HTML',
        copied: 'Copied',
        download: 'Download HTML',
        rerun: 'Re-run',
        empty: 'Click Run on an HTML code block in chat to preview it here.',
        frameTitle: 'HTML live preview',
        error: 'Failed to render HTML preview.',
      },
      zh: {
        run: '运行',
        running: '预览中',
        runAria: '在侧边栏运行并预览 HTML',
        tabTitle: 'HTML 预览',
        streaming: '生成中…',
        viewportDesktop: '切换至移动端宽度 (375px)',
        viewportMobile: '切换至自适应全宽',
        copy: '复制 HTML',
        copied: '已复制',
        download: '下载 HTML',
        rerun: '重新运行',
        empty: '点击聊天中 HTML 代码块上的「运行」按钮即可在此预览。',
        frameTitle: 'HTML 实时预览',
        error: 'HTML 预览渲染失败。',
      },
    };

    const CSS = `
.dsh-hrp-fence {
  position: relative;
  margin: 0;
}
.dsh-hrp-run-btn {
  order: -1;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  margin: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-family);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex: none;
  transition: background-color 0.12s ease, color 0.12s ease;
}
@media (hover: hover) {
  .dsh-hrp-run-btn:hover:not(:disabled) {
    color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-hrp-run-btn[data-active='true'] {
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-button-ghost-active-fill, var(--dsw-alias-interactive-bg-hover));
}
.dsh-hrp-run-btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.dsh-hrp-run-btn:focus-visible {
  outline: 1px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -1px;
}
.dsh-hrp-fallback {
  position: absolute;
  top: 8px;
  right: 72px;
  z-index: 7;
}
.dsh-hrp-root {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
}
.dsh-hrp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 0 0 auto;
  box-sizing: border-box;
  height: 38px;
  padding: 0 6px 0 14px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l3);
}
.dsh-hrp-header-title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
}
.dsh-hrp-title-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--dsh-content-font-size-secondary, 13px);
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.dsh-hrp-badge {
  flex: none;
  padding: 1px 6px;
  border-radius: var(--dsw-radius-xs, 4px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}
.dsh-hrp-tools {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.dsh-hrp-tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm, 6px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
@media (hover: hover) {
  .dsh-hrp-tool:hover:not(:disabled) {
    color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-hrp-tool[aria-pressed='true'] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-hrp-tool:disabled {
  opacity: 0.45;
  cursor: default;
}
.dsh-hrp-tool:focus-visible {
  outline: 1px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -1px;
}
.dsh-hrp-stage {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  justify-content: center;
  align-items: stretch;
  overflow: hidden;
  background: var(--dsw-alias-bg-base);
}
.dsh-hrp-stage[data-viewport='mobile'] {
  padding: 12px;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-hrp-frame-wrap {
  display: flex;
  flex: 1 1 auto;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
.dsh-hrp-stage[data-viewport='mobile'] .dsh-hrp-frame-wrap {
  flex: 0 1 375px;
  max-width: 375px;
  width: 100%;
  height: 100%;
  border-radius: var(--dsw-radius-md, 10px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  overflow: hidden;
  box-shadow: var(--dsw-elevation-panel, 0 2px 8px rgba(0, 0, 0, 0.08));
}
.dsh-hrp-iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #ffffff;
}
html:has([data-dockkit-pointer]) .dsh-hrp-iframe {
  pointer-events: none;
}
.dsh-hrp-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1 1 auto;
  height: 100%;
  padding: 24px;
  box-sizing: border-box;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
  font-size: var(--dsh-content-font-size-secondary, 13px);
  line-height: 1.6;
}
.dsh-hrp-empty p {
  margin: 0;
  max-width: 260px;
}
.dsh-hrp-title-icon {
  flex: 0 0 auto;
  margin-right: 5px;
}
`;

    function extractHtmlTitle(code) {
      if (typeof code !== 'string') return undefined;
      const match = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(code);
      if (!match) return undefined;
      const decoded = match[1]
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
      if (!decoded) return undefined;
      return decoded.length > 60 ? decoded.slice(0, 59) + '…' : decoded;
    }

    function prepareHtmlDocument(code) {
      const source = typeof code === 'string' ? code : '';
      if (/^\s*(?:<!doctype\b|<html\b)/i.test(source)) {
        return source;
      }
      return (
        '<!DOCTYPE html>\n' +
        '<html>\n' +
        '<head>\n' +
        '<meta charset="utf-8">\n' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
        '</head>\n' +
        '<body>\n' +
        source +
        '\n</body>\n' +
        '</html>'
      );
    }

    function writePersistedPreview(sessionId, data) {
      try {
        if (typeof sessionStorage === 'undefined' || !sessionId) return;
        sessionStorage.setItem(STORAGE_PREFIX + sessionId, JSON.stringify({
          code: data.code,
          lang: data.lang,
          title: data.title,
        }));
      } catch {
        // Ignore storage quota or private browsing errors.
      }
    }

    function readPersistedPreview(sessionId) {
      try {
        if (typeof sessionStorage === 'undefined' || !sessionId) return undefined;
        const raw = sessionStorage.getItem(STORAGE_PREFIX + sessionId);
        if (!raw) return undefined;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.code === 'string') return parsed;
      } catch {
        // Ignore corrupted or inaccessible storage.
      }
      return undefined;
    }

    async function copyText(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          // Fall back to execCommand below.
        }
      }
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        area.style.pointerEvents = 'none';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        return ok;
      } catch {
        return false;
      }
    }

    function sanitizeFilename(name) {
      const cleaned = (name || 'preview')
        .replace(/[\\/:*?"<>|]/g, '-')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 48);
      return (cleaned || 'preview') + '.html';
    }

    function PlayIcon(props) {
      const size = (props && props.size) || 12;
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      }, h('path', {
        d: 'M4.5 3.15C4.5 2.57 5.13 2.21 5.63 2.51L13.38 7.11C13.87 7.4 13.87 8.1 13.38 8.39L5.63 12.99C5.13 13.29 4.5 12.93 4.5 12.35V3.15Z',
        fill: 'currentColor',
      }));
    }

    function TabWindowIcon(props) {
      const className = props && props.className;
      return h('svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 16 16',
        fill: 'none',
        className,
        'aria-hidden': 'true',
      },
      h('rect', {
        x: 1.75,
        y: 2.5,
        width: 12.5,
        height: 11,
        rx: 2,
        stroke: 'currentColor',
        'stroke-width': 1.3,
      }),
      h('path', {
        d: 'M2 5.5H14',
        stroke: 'currentColor',
        'stroke-width': 1.2,
      }),
      h('path', {
        d: 'M6.6 7.5L10.3 9.6L6.6 11.7V7.5Z',
        fill: 'currentColor',
      }));
    }

    function RefreshIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M13.2 8A5.2 5.2 0 1 1 11.68 4.32',
        stroke: 'currentColor',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
      }),
      h('path', {
        d: 'M12.2 2.2V4.9H9.5',
        stroke: 'currentColor',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }));
    }

    function MobileIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('rect', {
        x: 4.25,
        y: 1.75,
        width: 7.5,
        height: 12.5,
        rx: 1.5,
        stroke: 'currentColor',
        'stroke-width': 1.3,
      }),
      h('path', {
        d: 'M7 11.75H9',
        stroke: 'currentColor',
        'stroke-width': 1.3,
        'stroke-linecap': 'round',
      }));
    }

    function CopyIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('rect', {
        x: 5.5,
        y: 5.5,
        width: 8,
        height: 8.5,
        rx: 1.5,
        stroke: 'currentColor',
        'stroke-width': 1.3,
      }),
      h('path', {
        d: 'M10.5 5.5V3.75C10.5 2.92 9.83 2.25 9 2.25H3.75C2.92 2.25 2.25 2.92 2.25 3.75V9C2.25 9.83 2.92 10.5 3.75 10.5H5.5',
        stroke: 'currentColor',
        'stroke-width': 1.3,
      }));
    }

    function CheckIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M3.2 8.4L6.4 11.6L12.8 4.8',
        stroke: 'currentColor',
        'stroke-width': 1.5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }));
    }

    function DownloadIcon() {
      return h('svg', {
        width: 15,
        height: 15,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M8 2.25V10.25M8 10.25L4.75 7M8 10.25L11.25 7',
        stroke: 'currentColor',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('path', {
        d: 'M2.75 12.25V12.75C2.75 13.3 3.2 13.75 3.75 13.75H12.25C12.8 13.75 13.25 13.3 13.25 12.75V12.25',
        stroke: 'currentColor',
        'stroke-width': 1.4,
        'stroke-linecap': 'round',
      }));
    }

    class SafeBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { hasError: false };
      }
      static getDerivedStateFromError() {
        return { hasError: true };
      }
      componentDidCatch(error) {
        console.error('[dsh-html-run-preview] boundary caught:', error);
      }
      render() {
        if (this.state.hasError) return this.props.fallback;
        return this.props.children;
      }
    }

    return {
      inject: ['slots', 'sidebarRight', 'sidebarRightTabs', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);
        ctx.effect(() => ctx.locale.register(NS, LOCALES), 'dsh-html-run-preview: locales');

        ctx.effect(() => {
          if (typeof document === 'undefined') return () => {};
          const styleId = 'dsh-html-run-preview/styles';
          const existing = document.querySelector(`style[data-plugin-css="${styleId}"]`);
          if (existing) existing.remove();
          const tag = document.createElement('style');
          tag.dataset.plugin = 'dsh-html-run-preview';
          tag.dataset.pluginCss = styleId;
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return () => {
            tag.remove();
          };
        }, 'dsh-html-run-preview: styles');

        let seqCounter = 0;
        const previewBySession = new Map();
        const listenersBySession = new Map();

        function notifySession(sessionId) {
          const listeners = listenersBySession.get(sessionId);
          if (!listeners) return;
          for (const listener of listeners) {
            try {
              listener();
            } catch (error) {
              console.error('[dsh-html-run-preview] listener error:', error);
            }
          }
        }

        function subscribeSession(sessionId, listener) {
          if (!sessionId) return () => {};
          let set = listenersBySession.get(sessionId);
          if (!set) {
            set = new Set();
            listenersBySession.set(sessionId, set);
          }
          set.add(listener);
          return () => {
            set.delete(listener);
            if (set.size === 0) listenersBySession.delete(sessionId);
          };
        }

        function getSessionPreview(sessionId) {
          return sessionId ? previewBySession.get(sessionId) : undefined;
        }

        function publishPreview(sessionId, payload, openSidebar) {
          if (!sessionId) return;
          const title = extractHtmlTitle(payload.code);
          const next = {
            instanceId: payload.instanceId,
            code: payload.code,
            lang: payload.lang || 'html',
            title,
            streaming: Boolean(payload.streaming),
            active: true,
            seq: ++seqCounter,
          };
          previewBySession.set(sessionId, next);
          writePersistedPreview(sessionId, next);
          notifySession(sessionId);

          if (openSidebar) {
            try {
              if (ctx.sidebarRight.mounted.getSnapshot() === sessionId) {
                ctx.sidebarRight.openTab(TAB_KIND, { params: next });
              } else if (typeof ctx.sidebarRight.openTabIn === 'function') {
                ctx.sidebarRight.openTabIn(sessionId, TAB_KIND, { params: next });
              }
            } catch (error) {
              console.error('[dsh-html-run-preview] failed to open sidebar tab:', error);
            }
          }
        }

        function deactivateInstance(sessionId, instanceId) {
          if (!sessionId) return;
          const cur = previewBySession.get(sessionId);
          if (!cur) return;
          if (instanceId === undefined || cur.instanceId === instanceId) {
            previewBySession.set(sessionId, { ...cur, active: false });
            notifySession(sessionId);
          }
        }

        function useSessionPreview(sessionId) {
          const subscribe = React.useCallback(
            (cb) => subscribeSession(sessionId, cb),
            [sessionId]
          );
          const getSnapshot = React.useCallback(
            () => getSessionPreview(sessionId),
            [sessionId]
          );
          return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
        }

        function HtmlFenceInner(props) {
          const { lang, code, streaming, children, sessionId } = props;
          const instanceId = React.useId();
          const rootRef = React.useRef(null);
          const [actionsHost, setActionsHost] = React.useState(null);
          const livePreview = useSessionPreview(sessionId);
          const isActive = Boolean(
            livePreview && livePreview.active && livePreview.instanceId === instanceId
          );

          const hasCode = typeof code === 'string' && code.trim().length > 0;
          const lastPublishedCodeRef = React.useRef('');
          const wasStreamingRef = React.useRef(Boolean(streaming));

          React.useLayoutEffect(() => {
            const root = rootRef.current;
            if (!root) return;
            const banner = root.querySelector('[data-code-block-banner]');
            const host = banner && banner.lastElementChild instanceof HTMLElement
              ? banner.lastElementChild
              : null;
            if (host !== actionsHost) {
              setActionsHost(host);
            }
          });

          React.useEffect(() => {
            if (!isActive || !hasCode) {
              wasStreamingRef.current = Boolean(streaming);
              return;
            }
            if (code === lastPublishedCodeRef.current && Boolean(streaming) === wasStreamingRef.current) {
              return;
            }
            if (!streaming) {
              wasStreamingRef.current = false;
              lastPublishedCodeRef.current = code;
              publishPreview(sessionId, { instanceId, code, lang, streaming: false }, false);
              return;
            }
            wasStreamingRef.current = true;
            const timer = window.setTimeout(() => {
              lastPublishedCodeRef.current = code;
              publishPreview(sessionId, { instanceId, code, lang, streaming: true }, false);
            }, STREAM_DEBOUNCE_MS);
            return () => {
              window.clearTimeout(timer);
            };
          }, [isActive, hasCode, code, lang, streaming, sessionId, instanceId]);

          const handleRun = React.useCallback((event) => {
            if (event) {
              event.preventDefault();
              event.stopPropagation();
            }
            if (!hasCode) return;
            lastPublishedCodeRef.current = code;
            publishPreview(sessionId, { instanceId, code, lang, streaming }, true);
          }, [hasCode, sessionId, instanceId, code, lang, streaming]);

          const labelText = isActive ? t('running') : t('run');
          const runButton = h('button', {
            type: 'button',
            className: 'dsh-hrp-run-btn',
            'data-active': isActive ? 'true' : undefined,
            'data-text-interaction-exclude': '',
            'aria-label': t('runAria'),
            'aria-pressed': isActive,
            title: t('runAria'),
            disabled: !hasCode,
            onClick: handleRun,
          },
          h(PlayIcon, { size: 12 }),
          h('span', null, labelText));

          const canPortal = Boolean(actionsHost && actionsHost.isConnected);

          return h('div', {
            ref: rootRef,
            className: 'dsh-hrp-fence',
            'data-dsh-hrp-fence': '',
          },
          children,
          canPortal
            ? ReactDOM.createPortal(runButton, actionsHost)
            : h('div', { className: 'dsh-hrp-fallback' }, runButton));
        }

        function HtmlFenceLayer(props) {
          return h(SafeBoundary, { fallback: props.children },
            h(HtmlFenceInner, props)
          );
        }

        function HtmlPreviewBodyInner(props) {
          const { useTabInfo, sessionId } = props;
          const { tab } = useTabInfo();
          const livePreview = useSessionPreview(sessionId);

          const navParams = tab && tab.navigation ? tab.navigation.params : undefined;
          const activeData = React.useMemo(() => {
            if (livePreview && (!navParams || (livePreview.seq || 0) >= (navParams.seq || 0))) {
              return livePreview;
            }
            if (navParams && typeof navParams.code === 'string') {
              return navParams;
            }
            return readPersistedPreview(sessionId);
          }, [livePreview, navParams, sessionId]);

          const [viewport, setViewport] = React.useState('desktop');
          const [runNonce, setRunNonce] = React.useState(0);
          const [copied, setCopied] = React.useState(false);
          const [blobUrl, setBlobUrl] = React.useState(undefined);

          const code = activeData && typeof activeData.code === 'string' ? activeData.code : '';
          const hasCode = code.trim().length > 0;
          const isStreaming = Boolean(activeData && activeData.streaming);
          const displayTitle = (activeData && activeData.title) || extractHtmlTitle(code) || t('tabTitle');

          const activeInstanceId = activeData && activeData.instanceId;
          React.useEffect(() => {
            if (!tab || !tab.signal) return;
            const onAbort = () => {
              deactivateInstance(sessionId, activeInstanceId);
            };
            tab.signal.addEventListener('abort', onAbort, { once: true });
            return () => {
              tab.signal.removeEventListener('abort', onAbort);
            };
          }, [tab, sessionId, activeInstanceId]);

          const handleRerun = React.useCallback(() => {
            setRunNonce((n) => n + 1);
          }, []);

          React.useEffect(() => {
            if (!tab || !tab.actions || typeof tab.actions.bindCommands !== 'function') return;
            return tab.actions.bindCommands({ refresh: handleRerun });
          }, [tab, handleRerun]);

          React.useEffect(() => {
            if (!hasCode) {
              setBlobUrl(undefined);
              return;
            }
            const htmlDoc = prepareHtmlDocument(code);
            const url = URL.createObjectURL(new Blob([htmlDoc], { type: 'text/html;charset=utf-8' }));
            setBlobUrl(url);
            return () => {
              URL.revokeObjectURL(url);
            };
          }, [hasCode, code, runNonce]);

          const copyTimerRef = React.useRef(null);
          React.useEffect(() => () => {
            if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
          }, []);

          const handleCopy = React.useCallback(() => {
            if (!hasCode) return;
            void copyText(code).then((ok) => {
              if (!ok) return;
              setCopied(true);
              if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
              copyTimerRef.current = window.setTimeout(() => {
                setCopied(false);
              }, 1200);
            });
          }, [hasCode, code]);

          const handleDownload = React.useCallback(() => {
            if (!hasCode) return;
            const htmlDoc = prepareHtmlDocument(code);
            const url = URL.createObjectURL(new Blob([htmlDoc], { type: 'text/html;charset=utf-8' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = sanitizeFilename(activeData && activeData.title);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          }, [hasCode, code, activeData]);

          const toggleViewport = React.useCallback(() => {
            setViewport((v) => (v === 'desktop' ? 'mobile' : 'desktop'));
          }, []);

          const viewportLabel = viewport === 'mobile' ? t('viewportMobile') : t('viewportDesktop');

          return h('div', { className: 'dsh-hrp-root' },
            h('div', { className: 'dsh-hrp-header' },
              h('div', { className: 'dsh-hrp-header-title' },
                h(TabWindowIcon),
                h('span', { className: 'dsh-hrp-title-text', title: displayTitle }, displayTitle),
                isStreaming ? h('span', { className: 'dsh-hrp-badge' }, t('streaming')) : null
              ),
              h('div', { className: 'dsh-hrp-tools' },
                h('button', {
                  type: 'button',
                  className: 'dsh-hrp-tool',
                  'aria-label': viewportLabel,
                  'aria-pressed': viewport === 'mobile',
                  title: viewportLabel,
                  disabled: !hasCode,
                  onClick: toggleViewport,
                }, h(MobileIcon)),
                h('button', {
                  type: 'button',
                  className: 'dsh-hrp-tool',
                  'aria-label': copied ? t('copied') : t('copy'),
                  title: copied ? t('copied') : t('copy'),
                  disabled: !hasCode,
                  onClick: handleCopy,
                }, copied ? h(CheckIcon) : h(CopyIcon)),
                h('button', {
                  type: 'button',
                  className: 'dsh-hrp-tool',
                  'aria-label': t('download'),
                  title: t('download'),
                  disabled: !hasCode,
                  onClick: handleDownload,
                }, h(DownloadIcon)),
                h('button', {
                  type: 'button',
                  className: 'dsh-hrp-tool',
                  'aria-label': t('rerun'),
                  title: t('rerun'),
                  disabled: !hasCode,
                  onClick: handleRerun,
                }, h(RefreshIcon))
              )
            ),
            hasCode && blobUrl
              ? h('div', { className: 'dsh-hrp-stage', 'data-viewport': viewport },
                  h('div', { className: 'dsh-hrp-frame-wrap' },
                    h('iframe', {
                      key: `${blobUrl}#${runNonce}`,
                      className: 'dsh-hrp-iframe',
                      src: blobUrl,
                      sandbox: 'allow-scripts allow-forms allow-modals',
                      title: `${t('frameTitle')}: ${displayTitle}`,
                    })
                  )
                )
              : h('div', { className: 'dsh-hrp-empty' },
                  h(TabWindowIcon),
                  h('p', null, t('empty'))
                )
          );
        }

        function HtmlPreviewBody(props) {
          return h(SafeBoundary, {
            fallback: h('div', { className: 'dsh-hrp-empty' }, h('p', null, t('error'))),
          }, h(HtmlPreviewBodyInner, props));
        }

        function HtmlPreviewTitle(props) {
          const { useTabInfo, sessionId } = props;
          const { tab } = useTabInfo();
          const livePreview = useSessionPreview(sessionId);
          const navParams = tab && tab.navigation ? tab.navigation.params : undefined;
          const activeData =
            (livePreview && (!navParams || (livePreview.seq || 0) >= (navParams.seq || 0)))
              ? livePreview
              : (navParams || readPersistedPreview(sessionId));
          const title = (activeData && activeData.title) || t('tabTitle') || tab.title;
          return h(React.Fragment, null,
            h(TabWindowIcon, { className: 'dsh-hrp-title-icon' }),
            title
          );
        }

        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: TAB_ID,
          kind: TAB_KIND,
          priority: 'extension',
          title: () => t('tabTitle'),
        }), 'dsh-html-run-preview: tab type');

        ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: TAB_ID,
          locale: NS,
        }, HtmlPreviewBody)), 'dsh-html-run-preview: tab body');

        ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab.title', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab.title',
          key: TAB_ID,
          locale: NS,
        }, HtmlPreviewTitle)), 'dsh-html-run-preview: tab title');

        ctx.effect(() => ctx.slots.inject('conversation.chat.markdown.fence', function* () {
          yield ctx.slots.register({
            name: 'conversation.chat.markdown.fence',
            key: 'html',
            id: 'dsh-html-run-preview/fence/html',
            locale: NS,
          }, HtmlFenceLayer);
          yield ctx.slots.register({
            name: 'conversation.chat.markdown.fence',
            key: 'htm',
            id: 'dsh-html-run-preview/fence/htm',
            locale: NS,
          }, HtmlFenceLayer);
        }), 'dsh-html-run-preview: fence layers');

        ctx.effect(() => () => {
          previewBySession.clear();
          listenersBySession.clear();
        }, 'dsh-html-run-preview: state cleanup');
      },
    };
  },
});
