import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  Globe, Key, Shield, Bell, RefreshCcw, CheckCircle2, XCircle,
  Loader2, Eye, EyeOff, Save,
} from 'lucide-react';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

type TabId = 'connection' | 'credentials' | 'notifications' | 'updates' | 'about';

const tabs: { id: TabId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'connection', label: 'Connection', icon: Globe },
  { id: 'credentials', label: 'Credentials', icon: Key },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'updates', label: 'Updates', icon: RefreshCcw },
  { id: 'about', label: 'About', icon: Shield },
];

export function Settings() {
  const [activeTab, setActiveTab] = useState<TabId>('connection');

  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto animate-fade-in">
      <h1 className="text-2xl font-semibold tracking-tight mb-1">Settings</h1>
      <p className="text-sm text-text-tertiary mb-6">
        Configure your connection, credentials, and app preferences.
      </p>

      <div className="grid grid-cols-[200px_1fr] gap-6">
        {/* Sidebar tabs */}
        <nav className="space-y-0.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={cn(
                'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                activeTab === t.id
                  ? 'bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20'
                  : 'text-text-secondary hover:text-text hover:bg-bg-hover',
              )}
            >
              <t.icon size={15} />
              {t.label}
            </button>
          ))}
        </nav>

        <div>
          {activeTab === 'connection' && <ConnectionTab />}
          {activeTab === 'credentials' && <CredentialsTab />}
          {activeTab === 'notifications' && <NotificationsTab />}
          {activeTab === 'updates' && <UpdatesTab />}
          {activeTab === 'about' && <AboutTab />}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Connection tab
// ============================================================
function ConnectionTab() {
  const [url, setUrl] = useState('https://espacegamers.ma');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    window.palix?.settings.get<string>('siteUrl').then((v) => {
      if (v) setUrl(v);
    });
  }, []);

  const handleSave = async () => {
    if (!url.startsWith('https://')) {
      toast.error('Only HTTPS URLs are allowed');
      return;
    }
    await window.palix?.settings.set('siteUrl', url);
    toast.success('Saved');
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    const [ck, cs] = await Promise.all([
      window.palix?.secure.get('wcConsumerKey'),
      window.palix?.secure.get('wcConsumerSecret'),
    ]);
    const result = await api.testConnection({
      url,
      wcConsumerKey: ck || undefined,
      wcConsumerSecret: cs || undefined,
    });
    setTestResult(result);
    setTesting(false);
    if (result.ok) toast.success('Connected!');
    else toast.error(result.message);
  };

  return (
    <div className="card p-6 space-y-5">
      <div>
        <h2 className="text-base font-semibold mb-1">Site connection</h2>
        <p className="text-xs text-text-tertiary">
          Your WordPress site URL. HTTPS is required for security.
        </p>
      </div>

      <div>
        <label className="block text-xs font-medium text-text-secondary mb-1.5">
          Site URL
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yoursite.com"
          className="input font-mono"
        />
      </div>

      {testResult && (
        <div
          className={cn(
            'flex items-center gap-2 p-3 rounded-lg text-xs',
            testResult.ok
              ? 'bg-accent-green/10 text-accent-green ring-1 ring-accent-green/20'
              : 'bg-accent-red/10 text-accent-red ring-1 ring-accent-red/20',
          )}
        >
          {testResult.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
          {testResult.message}
        </div>
      )}

      <div className="flex items-center gap-2 pt-2 border-t border-border">
        <button onClick={handleTest} disabled={testing} className="btn-secondary text-xs">
          {testing ? <Loader2 size={13} className="animate-spin" /> : <Globe size={13} />}
          Test connection
        </button>
        <button onClick={handleSave} className="btn-primary text-xs">
          <Save size={13} /> Save
        </button>
      </div>
    </div>
  );
}

// ============================================================
// Credentials tab
// ============================================================
function CredentialsTab() {
  const [wcKey, setWcKey] = useState('');
  const [wcSecret, setWcSecret] = useState('');
  const [wpUser, setWpUser] = useState('');
  const [wpPass, setWpPass] = useState('');
  const [show, setShow] = useState({ wcSecret: false, wpPass: false });

  useEffect(() => {
    (async () => {
      const [k, s, u, p] = await Promise.all([
        window.palix?.secure.get('wcConsumerKey'),
        window.palix?.secure.get('wcConsumerSecret'),
        window.palix?.secure.get('wpUsername'),
        window.palix?.secure.get('wpAppPassword'),
      ]);
      if (k) setWcKey(k);
      if (s) setWcSecret(s);
      if (u) setWpUser(u);
      if (p) setWpPass(p);
    })();
  }, []);

  const saveAll = async () => {
    await Promise.all([
      window.palix?.secure.set('wcConsumerKey', wcKey),
      window.palix?.secure.set('wcConsumerSecret', wcSecret),
      window.palix?.secure.set('wpUsername', wpUser),
      window.palix?.secure.set('wpAppPassword', wpPass),
    ]);
    toast.success('Credentials saved & encrypted');
  };

  return (
    <div className="space-y-4">
      <div className="card p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold mb-1">WooCommerce API</h2>
          <p className="text-xs text-text-tertiary">
            Generate in WP Admin → WooCommerce → Settings → Advanced → REST API
          </p>
        </div>

        <SecretField
          label="Consumer Key"
          value={wcKey}
          onChange={setWcKey}
          placeholder="ck_..."
        />
        <SecretField
          label="Consumer Secret"
          value={wcSecret}
          onChange={setWcSecret}
          placeholder="cs_..."
          masked={!show.wcSecret}
          onToggleMask={() => setShow((s) => ({ ...s, wcSecret: !s.wcSecret }))}
        />
      </div>

      <div className="card p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold mb-1">WordPress Application Password</h2>
          <p className="text-xs text-text-tertiary">
            Generate in WP Admin → Users → Profile → Application Passwords
          </p>
        </div>

        <SecretField label="WordPress Username" value={wpUser} onChange={setWpUser} placeholder="admin" />
        <SecretField
          label="Application Password"
          value={wpPass}
          onChange={setWpPass}
          placeholder="xxxx xxxx xxxx xxxx"
          masked={!show.wpPass}
          onToggleMask={() => setShow((s) => ({ ...s, wpPass: !s.wpPass }))}
        />
      </div>

      <div className="card p-4 bg-brand-500/5 border-brand-500/20 flex items-start gap-3">
        <Shield size={18} className="text-brand-400 shrink-0 mt-0.5" />
        <div className="text-xs text-text-secondary leading-relaxed">
          All credentials are encrypted with your operating system's keychain
          (Windows DPAPI on Windows, Keychain on macOS). They never touch disk
          in plain text and never leave this machine.
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={saveAll} className="btn-primary text-xs">
          <Save size={13} /> Save all credentials
        </button>
      </div>
    </div>
  );
}

function SecretField({
  label, value, onChange, placeholder, masked, onToggleMask,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  masked?: boolean;
  onToggleMask?: () => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-text-secondary mb-1.5">{label}</label>
      <div className="relative">
        <input
          type={masked ? 'password' : 'text'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="input font-mono pr-10"
        />
        {onToggleMask && (
          <button
            onClick={onToggleMask}
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-text-tertiary hover:text-text-secondary transition-colors"
          >
            {masked ? <Eye size={14} /> : <EyeOff size={14} />}
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Notifications tab
// ============================================================
function NotificationsTab() {
  const [prefs, setPrefs] = useState({ newOrders: true, lowStock: true, sound: true });

  const testNotif = () => {
    window.palix?.notify('Test notification', 'Desktop notifications are working!');
    toast.success('Notification sent');
  };

  return (
    <div className="card p-6 space-y-4">
      <div>
        <h2 className="text-base font-semibold mb-1">Desktop notifications</h2>
        <p className="text-xs text-text-tertiary">
          Get native Windows toast notifications for important events.
        </p>
      </div>

      <Toggle
        label="New orders"
        description="Notify when a new order is placed"
        checked={prefs.newOrders}
        onChange={(v) => setPrefs({ ...prefs, newOrders: v })}
      />
      <Toggle
        label="Low stock alerts"
        description="Notify when a product hits the low stock threshold"
        checked={prefs.lowStock}
        onChange={(v) => setPrefs({ ...prefs, lowStock: v })}
      />
      <Toggle
        label="Sound"
        description="Play a sound with notifications"
        checked={prefs.sound}
        onChange={(v) => setPrefs({ ...prefs, sound: v })}
      />

      <div className="pt-3 border-t border-border">
        <button onClick={testNotif} className="btn-secondary text-xs">
          <Bell size={13} /> Send test notification
        </button>
      </div>
    </div>
  );
}

function Toggle({
  label, description, checked, onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="text-sm font-medium text-text">{label}</div>
        <div className="text-xs text-text-tertiary mt-0.5">{description}</div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          'relative shrink-0 w-10 h-6 rounded-full transition-colors',
          checked ? 'bg-brand-500' : 'bg-bg-hover',
        )}
      >
        <div
          className={cn(
            'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform',
            checked ? 'translate-x-[18px]' : 'translate-x-0.5',
          )}
        />
      </button>
    </div>
  );
}

// ============================================================
// Updates tab
// ============================================================
function UpdatesTab() {
  const [version, setVersion] = useState('0.1.0');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    window.palix?.app.version().then(setVersion);
  }, []);

  const check = async () => {
    setChecking(true);
    const res = await window.palix?.updater.check();
    setChecking(false);
    toast(JSON.stringify(res));
  };

  return (
    <div className="card p-6 space-y-5">
      <div>
        <h2 className="text-base font-semibold mb-1">Auto-updates</h2>
        <p className="text-xs text-text-tertiary">
          PalixLabs checks GitHub for new releases at startup and installs them silently.
        </p>
      </div>

      <div className="flex items-center justify-between p-4 rounded-lg bg-bg-elevated">
        <div>
          <div className="text-xs text-text-tertiary">Current version</div>
          <div className="text-lg font-semibold font-mono mt-0.5">v{version}</div>
        </div>
        <button onClick={check} disabled={checking} className="btn-secondary text-xs">
          {checking ? <Loader2 size={13} className="animate-spin" /> : <RefreshCcw size={13} />}
          Check now
        </button>
      </div>

      <div className="p-4 rounded-lg bg-bg-elevated text-xs text-text-secondary leading-relaxed">
        Updates are downloaded from <span className="font-mono text-text">GitHub Releases</span>.
        Only signed releases are installed. You'll see a toast when an update is ready —
        click it to restart and apply.
      </div>
    </div>
  );
}

// ============================================================
// About tab
// ============================================================
function AboutTab() {
  return (
    <div className="card p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 via-brand-400 to-accent-cyan flex items-center justify-center shadow-lg shadow-brand-500/30">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
            <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold">PalixLabs</h2>
          <div className="text-xs text-text-tertiary">
            Desktop manager for your WordPress store
          </div>
        </div>
      </div>
      <div className="pt-4 border-t border-border space-y-1.5 text-xs text-text-secondary">
        <div>Version <span className="font-mono text-text">0.1.0</span></div>
        <div>Built for espacegamers.ma</div>
        <div>Made with Electron, React & TypeScript</div>
      </div>
    </div>
  );
}
