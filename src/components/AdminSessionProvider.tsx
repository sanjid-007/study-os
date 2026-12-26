"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Lock, Unlock, X } from "lucide-react";

interface AdminSessionContextValue {
  isAdmin: boolean;
  adminConfigured: boolean;
  storageConfigured: boolean;
  loading: boolean;
  openAuthModal: () => void;
  refreshSession: () => Promise<void>;
}

const AdminSessionContext = createContext<AdminSessionContextValue>({
  isAdmin: false,
  adminConfigured: false,
  storageConfigured: false,
  loading: true,
  openAuthModal: () => {},
  refreshSession: async () => {},
});

export function useAdminSession() {
  return useContext(AdminSessionContext);
}

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(false);
  const [storageConfigured, setStorageConfigured] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [passcode, setPasscode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        isAdmin?: boolean;
        adminConfigured?: boolean;
        storageConfigured?: boolean;
      };
      setIsAdmin(Boolean(data.isAdmin));
      setAdminConfigured(Boolean(data.adminConfigured));
      setStorageConfigured(Boolean(data.storageConfigured));
    } catch {
      // Ignore transient network failures on background session check
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            isAdmin?: boolean;
            adminConfigured?: boolean;
            storageConfigured?: boolean;
          } | null
        ) => {
          if (!active || !data) return;
          setIsAdmin(Boolean(data.isAdmin));
          setAdminConfigured(Boolean(data.adminConfigured));
          setStorageConfigured(Boolean(data.storageConfigured));
        }
      )
      .catch(() => {
        // Ignore transient network failures on background session check
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalOpen]);

  const openAuthModal = useCallback(() => {
    setErrorMsg(null);
    setPasscode("");
    setModalOpen(true);
  }, []);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    if (!passcode.trim()) {
      setErrorMsg("Please enter your admin passcode.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = (await res.json()) as {
        isAdmin?: boolean;
        storageConfigured?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || "Could not unlock admin mode.");
        return;
      }
      setIsAdmin(Boolean(data.isAdmin));
      setAdminConfigured(true);
      setStorageConfigured(Boolean(data.storageConfigured));
      setPasscode("");
      setModalOpen(false);
    } catch {
      setErrorMsg("Network error while verifying passcode.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await fetch("/api/admin/session", { method: "DELETE" });
      setIsAdmin(false);
      setModalOpen(false);
    } catch {
      setErrorMsg("Could not lock admin session.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminSessionContext.Provider
      value={{
        isAdmin,
        adminConfigured,
        storageConfigured,
        loading,
        openAuthModal,
        refreshSession,
      }}
    >
      {children}

      {modalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-none border border-[var(--hairline-strong)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-4">
              <div className="flex items-center gap-2">
                {isAdmin ? (
                  <Unlock
                    className="h-4 w-4 text-[var(--ink)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Lock
                    className="h-4 w-4 text-[var(--ink-muted)]"
                    aria-hidden="true"
                  />
                )}
                <h2
                  id="admin-modal-title"
                  className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase"
                >
                  {isAdmin ? "ADMIN MODE ACTIVE" : "ADMIN ACCESS"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close admin dialog"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {isAdmin ? (
              <div className="flex flex-col gap-4 p-5">
                <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                  You can paste and publish your own explanations and extra
                  concepts directly on any study card. Regular visitors can read
                  them but cannot edit.
                </p>

                <div className="flex items-center justify-between border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 py-2.5 font-mono text-[11px] tracking-[0.06em] uppercase">
                  <span className="text-[var(--ink-muted)]">CLOUD SYNC</span>
                  <span className="text-[var(--ink)]">
                    {storageConfigured ? "CONNECTED" : "SETUP NEEDED"}
                  </span>
                </div>

                {!storageConfigured ? (
                  <p className="border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs leading-[18px] text-[var(--ink-muted)]">
                    Connect Vercel Blob (<code className="font-mono text-[var(--ink)]">BLOB_READ_WRITE_TOKEN</code>) or add{" "}
                    <code className="font-mono text-[var(--ink)]">GITHUB_NOTES_TOKEN</code>{" "}
                    in Vercel Environment Variables to save notes across devices.
                  </p>
                ) : null}

                {errorMsg ? (
                  <p className="border border-[var(--errata)] bg-[var(--errata-surface)] px-3 py-2 text-xs text-[var(--errata-ink)]">
                    {errorMsg}
                  </p>
                ) : null}

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleLogout}
                    className="cursor-pointer rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--primary-fg)] uppercase transition-opacity duration-100 ease-out hover:opacity-85 disabled:opacity-50"
                  >
                    {submitting ? "Locking..." : "Lock Admin Mode"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="flex flex-col gap-4 p-5">
                <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                  Enter your personal admin passcode to unlock uploading{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    My Explanation
                  </strong>{" "}
                  and{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    Extra Concepts
                  </strong>{" "}
                  on study cards.
                </p>

                {!loading && !adminConfigured ? (
                  <p className="border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs leading-[18px] text-[var(--ink-muted)]">
                    Server setup pending: add{" "}
                    <code className="font-mono text-[var(--ink)]">ADMIN_PASSCODE</code>{" "}
                    and{" "}
                    <code className="font-mono text-[var(--ink)]">GITHUB_NOTES_TOKEN</code>{" "}
                    in Vercel Environment Variables, then redeploy.
                  </p>
                ) : null}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="admin-passcode-input"
                    className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase"
                  >
                    ADMIN PASSCODE
                  </label>
                  <input
                    id="admin-passcode-input"
                    type="password"
                    autoFocus
                    autoComplete="current-password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode..."
                    className="w-full rounded-none border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>

                {errorMsg ? (
                  <p
                    role="alert"
                    className="border border-[var(--errata)] bg-[var(--errata-surface)] px-3 py-2 text-xs text-[var(--errata-ink)]"
                  >
                    {errorMsg}
                  </p>
                ) : null}

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--primary-fg)] uppercase transition-opacity duration-100 ease-out hover:opacity-85 disabled:opacity-50"
                  >
                    {submitting ? "Checking..." : "Unlock"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </AdminSessionContext.Provider>
  );
}

export function AdminLockButton() {
  const { isAdmin, openAuthModal } = useAdminSession();

  return (
    <button
      type="button"
      onClick={openAuthModal}
      aria-label={isAdmin ? "Admin mode unlocked" : "Admin access"}
      title={isAdmin ? "Admin mode active (click to manage)" : "Admin login"}
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border transition-colors duration-100 ease-out focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2 ${
        isAdmin
          ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:bg-[var(--surface-hover)]"
          : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
      }`}
    >
      {isAdmin ? (
        <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
