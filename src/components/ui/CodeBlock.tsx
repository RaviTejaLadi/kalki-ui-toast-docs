import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const JS_KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'function', 'const', 'let', 'var', 'return',
  'if', 'else', 'for', 'of', 'in', 'new', 'async', 'await', 'try', 'catch', 'finally',
  'throw', 'typeof', 'instanceof', 'interface', 'type', 'extends', 'implements',
  'true', 'false', 'null', 'undefined', 'void', 'as', 'readonly',
]);

const BASH_CMDS = new Set(['npm', 'pnpm', 'yarn', 'bun', 'npx', 'install', 'add', 'run', 'i']);

function tokenizeLine(line: string, lang: string): ReactNode[] {
  if (lang === 'bash' || lang === 'sh' || lang === 'shell') {
    if (line.trimStart().startsWith('#')) {
      return [<span key={0} className="tok-com">{line}</span>];
    }
    const parts = line.split(/(\s+)/);
    return parts.map((part, idx) => {
      if (BASH_CMDS.has(part)) return <span key={idx} className="tok-fn">{part}</span>;
      if (part.startsWith('-')) return <span key={idx} className="tok-attr">{part}</span>;
      if (part === 'kalki-ui-toast') return <span key={idx} className="tok-str">{part}</span>;
      return <Fragment key={idx}>{part}</Fragment>;
    });
  }

  if (lang === 'css') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('/*') || trimmed.startsWith('*')) {
      return [<span key={0} className="tok-com">{line}</span>];
    }
    const tokens: ReactNode[] = [];
    const regex = /(--[\w-]+|[\w-]+(?=\s*:)|#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|ms|s)?\b|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\.[a-zA-Z_][\w-]*|\[[^\]]+\])/g;
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > last) tokens.push(line.slice(last, match.index));
      const val = match[0];
      let cls = 'tok-prop';
      if (val.startsWith('--')) cls = 'tok-attr';
      else if (val.startsWith('#') || /^\d/.test(val)) cls = 'tok-num';
      else if (val.startsWith('"') || val.startsWith("'")) cls = 'tok-str';
      else if (val.startsWith('.') || val.startsWith('[')) cls = 'tok-tag';
      tokens.push(<span key={match.index} className={cls}>{val}</span>);
      last = regex.lastIndex;
    }
    if (last < line.length) tokens.push(line.slice(last));
    return tokens;
  }

  // JS / JSX / TS / TSX
  const tokens: ReactNode[] = [];
  const regex =
    /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|<\/?[A-Za-z][A-Za-z0-9._-]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > last) {
      tokens.push(line.slice(last, match.index));
    }
    const val = match[0];
    if (val.startsWith('//') || val.startsWith('/*')) {
      tokens.push(<span key={match.index} className="tok-com">{val}</span>);
    } else if (val.startsWith('"') || val.startsWith("'") || val.startsWith('`')) {
      tokens.push(<span key={match.index} className="tok-str">{val}</span>);
    } else if (val.startsWith('<')) {
      const prefix = val.startsWith('</') ? '</' : '<';
      tokens.push(
        <Fragment key={match.index}>
          <span className="tok-pun">{prefix}</span>
          <span className="tok-tag">{val.slice(prefix.length)}</span>
        </Fragment>
      );
    } else if (/^\d/.test(val)) {
      tokens.push(<span key={match.index} className="tok-num">{val}</span>);
    } else if (JS_KEYWORDS.has(val)) {
      tokens.push(<span key={match.index} className="tok-kw">{val}</span>);
    } else if (line[regex.lastIndex] === '(') {
      tokens.push(<span key={match.index} className="tok-fn">{val}</span>);
    } else if (line[regex.lastIndex] === '=' || (line[regex.lastIndex] === ':' && line[match.index - 1] !== '?')) {
      tokens.push(<span key={match.index} className="tok-attr">{val}</span>);
    } else {
      tokens.push(val);
    }
    last = regex.lastIndex;
  }
  if (last < line.length) {
    tokens.push(line.slice(last));
  }
  return tokens;
}

function legacyCopy(text: string): boolean {
  const prevFocus = document.activeElement as HTMLElement | null;
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;opacity:0';
  document.body.append(area);
  area.select();
  try {
    return document.execCommand('copy');
  } finally {
    area.remove();
    prevFocus?.focus({ preventScroll: true });
  }
}

let lastAnnouncedCopy = '';

export function CodeBlock({
  code,
  language = 'tsx',
  filename,
  lineNumbers = false,
  className,
}: {
  code: string;
  language?: string;
  filename?: string;
  lineNumbers?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveMessage, setLiveMessage] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const announce = useCallback((text: string) => {
    const next = text === lastAnnouncedCopy ? `${text}\u00A0` : text;
    lastAnnouncedCopy = next;
    setLiveMessage(next);
  }, []);

  const handleCopy = useCallback(async () => {
    const text = code.trim();
    if (!text) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error('Copy unavailable');
      }
      setStatus('copied');
      announce('Copied');
    } catch {
      if (legacyCopy(text)) {
        setStatus('copied');
        announce('Copied');
      } else {
        setStatus('failed');
        announce('Copy failed');
      }
    }

    timerRef.current = setTimeout(() => {
      setStatus('idle');
      setLiveMessage('');
    }, 2000);
  }, [announce, code]);

  const trimmed = code.trim();
  const lines = trimmed.split('\n');

  return (
    <div className={cn('code-shell relative min-w-0', className)}>
      {(filename || language) && (
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.03] px-3.5 py-2">
          <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-400">
            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
            <span className="truncate font-mono">{filename ?? language}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="sr-only" role="status">
              {liveMessage}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${filename ?? language} code`}
              className="inline-flex min-h-[26px] min-w-[26px] items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 text-[11px] font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {status === 'copied' ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : status === 'failed' ? (
                <span className="text-rose-400">Failed</span>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <pre className="p-4" tabIndex={0}>
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex min-w-max">
              {lineNumbers && (
                <span
                  aria-hidden="true"
                  className="mr-4 inline-block w-6 shrink-0 select-none text-right text-zinc-600"
                >
                  {i + 1}
                </span>
              )}
              <span>{line === '' ? '\u00A0' : tokenizeLine(line, language)}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
