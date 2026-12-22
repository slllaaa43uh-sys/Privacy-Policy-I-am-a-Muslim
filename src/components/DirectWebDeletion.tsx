import { useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  deleteUser,
  reauthenticateWithPopup,
} from 'firebase/auth';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import {
  Trash2,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Loader2,
  ArrowDown,
  X,
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  testConnection,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { Lang, TranslationSchema } from '../content/translations';

interface DirectWebDeletionProps {
  lang: Lang;
  t: TranslationSchema;
}

type ModalStep = 'closed' | 'step1' | 'step2';

export function DirectWebDeletion({ lang, t }: DirectWebDeletionProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [profileState, setProfileState] = useState<'idle' | 'loading' | 'found' | 'missing'>('idle');
  const [modalStep, setModalStep] = useState<ModalStep>('closed');
  const [ackChecked, setAckChecked] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [needsReauth, setNeedsReauth] = useState(false);
  const [deletedSuccess, setDeletedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setAvatarFailed(false);
      if (currentUser) {
        setDeletedSuccess(false);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !user) {
      setProfileState('idle');
      return;
    }

    let active = true;
    const checkProfile = async () => {
      setProfileState('loading');
      try {
        const snap = await getDoc(doc(db, 'users', user.uid));
        if (!active) return;
        setProfileState(snap.exists() ? 'found' : 'missing');
      } catch (err) {
        if (!active) return;
        // Log structured context cleanly without crashing the portal if rules restrict get
        try {
          handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
        } catch {
          // Intentionally handled so user can still proceed with email fallback or Auth deletion
        }
        setProfileState('missing');
      }
    };

    void checkProfile();
    return () => {
      active = false;
    };
  }, [authReady, user]);

  const mapAuthError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';
    if (code === 'auth/popup-closed-by-user') return t.method2.errors.popupClosed;
    if (code === 'auth/popup-blocked') return t.method2.errors.popupBlocked;
    if (code === 'auth/unauthorized-domain') return t.method2.errors.unauthorizedDomain;
    return t.method2.errors.generic;
  };

  const handleSignIn = async () => {
    setErrorMsg(null);
    setNeedsReauth(false);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMsg(null);
    setNeedsReauth(false);
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors
    }
  };

  const executeDeletion = async (currentUser: User) => {
    setDeleting(true);
    setErrorMsg(null);
    setNeedsReauth(false);

    try {
      // 1) Remove /users/{uid} Firestore document first while user is authenticated
      try {
        await deleteDoc(doc(db, 'users', currentUser.uid));
      } catch (firestoreErr) {
        const msg = firestoreErr instanceof Error ? firestoreErr.message : String(firestoreErr);
        const isNotFound = msg.toLowerCase().includes('not-found') || msg.toLowerCase().includes('not found');
        if (!isNotFound) {
          try {
            handleFirestoreError(firestoreErr, OperationType.DELETE, `users/${currentUser.uid}`);
          } catch {
            // Structured error logged to console
          }
          setErrorMsg(t.method2.errors.permissionDenied);
          setModalStep('closed');
          setAckChecked(false);
          setDeleting(false);
          return;
        }
      }

      // 2) Delete Firebase Auth user record
      await deleteUser(currentUser);
      setModalStep('closed');
      setAckChecked(false);
      setDeletedSuccess(true);
      setUser(null);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      setModalStep('closed');
      setAckChecked(false);
      if (code === 'auth/requires-recent-login') {
        setNeedsReauth(true);
      } else {
        setErrorMsg(mapAuthError(err));
      }
    } finally {
      setDeleting(false);
    }
  };

  const handleReauthAndDelete = async () => {
    if (!user) return;
    setErrorMsg(null);
    setDeleting(true);
    try {
      await reauthenticateWithPopup(user, googleProvider);
      await executeDeletion(user);
    } catch (err) {
      setDeleting(false);
      setErrorMsg(mapAuthError(err));
    }
  };

  const closeModal = () => {
    if (deleting) return;
    setModalStep('closed');
    setAckChecked(false);
  };

  const initials = (user?.displayName || user?.email || 'A').slice(0, 1).toUpperCase();

  return (
    <section id="web-delete" className="py-16 sm:py-20 border-t border-[#D9E1DD] bg-[#F7F9F8]">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-[#8A6C12] font-code mb-2">{t.method2.index}</p>
          <h2
            className={`text-2xl sm:text-3xl font-bold text-[#0B3D29] text-balance ${
              lang === 'ar' ? 'font-display-ar text-3xl sm:text-4xl' : 'font-display-en text-3xl sm:text-4xl'
            }`}
          >
            {t.method2.title}
          </h2>
          <p className="mt-3 text-base text-[#55665E] leading-relaxed">{t.method2.lead}</p>
        </div>

        <div className="max-w-3xl bg-white border border-[#D9E1DD] rounded-2xl p-6 sm:p-8">
          {deletedSuccess ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#F3F6F4] text-[#0B3D29] flex items-center justify-center mx-auto mb-4 border border-[#D9E1DD]">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-[#0B3D29] mb-2">
                {t.method2.deletedTitle}
              </h3>
              <p className="text-sm text-[#55665E] max-w-lg mx-auto leading-relaxed mb-6">
                {t.method2.deletedBody}
              </p>
              <a
                href="#top"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#0B3D29] text-white rounded-lg hover:bg-[#07291C] transition-colors"
              >
                {t.method2.deletedDoneBtn}
              </a>
            </div>
          ) : !authReady ? (
            <div className="flex items-center justify-center gap-3 py-10 text-sm text-[#55665E]">
              <Loader2 className="w-4 h-4 animate-spin text-[#0B3D29]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'جارٍ تهيئة المصادقة...' : 'Initializing authentication...'}</span>
            </div>
          ) : !user ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-md">
                <div className="flex items-center gap-2 text-[#0B3D29] font-semibold mb-2">
                  <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3>{t.method2.signedOutTitle}</h3>
                </div>
                <p className="text-sm text-[#55665E] leading-relaxed">{t.method2.signedOutBody}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleSignIn()}
                disabled={signingIn}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold bg-[#0B3D29] text-white rounded-lg hover:bg-[#07291C] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path
                      fill="#fff"
                      d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
                    />
                    <path
                      fill="#E5EFE9"
                      d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
                    />
                    <path
                      fill="#D4AF37"
                      d="M6.3 13.75a5.98 5.98 0 0 1 0-3.5V7.61H2.89a10 10 0 0 0 0 8.78l3.41-2.64Z"
                    />
                    <path
                      fill="#fff"
                      d="M12 6.05c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 2.98 14.74 2 12 2A10 10 0 0 0 2.89 7.61l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z"
                    />
                  </svg>
                )}
                <span>{signingIn ? t.method2.signingIn : t.method2.signInGoogle}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Authenticated user identity summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5EBE8]">
                <div className="flex items-center gap-4 min-w-0">
                  {user.photoURL && !avatarFailed ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="w-12 h-12 rounded-full object-cover border border-[#D9E1DD] shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#0B3D29] text-[#D4AF37] font-semibold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs text-[#55665E]">{t.method2.signedInAs}</div>
                    <div className="text-base font-semibold text-[#111C17] truncate">
                      {user.displayName || user.email}
                    </div>
                    <div className="text-sm text-[#55665E] truncate">{user.email}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  disabled={deleting}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#33433C] border border-[#D9E1DD] rounded-lg hover:bg-[#F3F6F4] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.method2.signOut}</span>
                </button>
              </div>

              {/* Account UID & profile document status */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#55665E] mb-1">{t.method2.uidLabel}</dt>
                  <dd className="font-code text-xs text-[#111C17] break-all">{user.uid}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#55665E] mb-1">{t.method2.profileStatusLabel}</dt>
                  <dd className="text-xs text-[#33433C] leading-relaxed">
                    {profileState === 'loading'
                      ? t.method2.profileLoading
                      : profileState === 'found'
                      ? t.method2.profileFound
                      : t.method2.profileMissing}
                  </dd>
                </div>
              </dl>

              {/* Re-authentication banner if required */}
              {needsReauth && (
                <div className="p-4 rounded-xl bg-[#FBF8EE] border border-[#E5D7AA]">
                  <h4 className="text-sm font-semibold text-[#111C17] mb-1">
                    {t.method2.reauthNeededTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#33433C] leading-relaxed mb-3">
                    {t.method2.reauthNeededBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleReauthAndDelete()}
                    disabled={deleting}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-[#A61B2B] text-white rounded-lg hover:bg-[#871421] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {deleting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{deleting ? t.method2.deletingProgress : t.method2.reauthBtn}</span>
                  </button>
                </div>
              )}

              {/* Primary destructive action */}
              {!needsReauth && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setModalStep('step1')}
                    disabled={deleting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#A61B2B] text-white rounded-lg hover:bg-[#871421] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
                  >
                    {deleting ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{deleting ? t.method2.deletingProgress : t.method2.deleteBtn}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Error message */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-5 p-4 rounded-xl bg-[#FDF3F4] border border-[#EDC8CC] text-sm text-[#871421] flex items-start gap-2.5 leading-relaxed"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Required fallback message pointing to Email Method */}
        <div className="max-w-3xl mt-6 text-sm text-[#55665E] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p>
            <strong className="text-[#111C17] font-semibold">{t.method2.fallbackTitle}</strong>{' '}
            {t.method2.fallbackBody}
          </p>
          <a
            href="#email-request"
            className="inline-flex items-center gap-1.5 text-[#0B3D29] font-semibold hover:underline underline-offset-4 decoration-[#D4AF37] whitespace-nowrap shrink-0"
          >
            <span>{t.method2.fallbackLink}</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Double Confirmation Modal */}
      {modalStep !== 'closed' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111C17]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="w-full max-w-md bg-white border border-[#D9E1DD] rounded-2xl p-6 sm:p-7 shadow-[0_24px_64px_-16px_rgba(17,28,23,0.35)]">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5 text-[#A61B2B]">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 id="delete-modal-title" className="text-lg font-bold text-[#111C17]">
                  {modalStep === 'step1' ? t.method2.modal.step1Title : t.method2.modal.step2Title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={deleting}
                className="p-1 text-[#55665E] hover:text-[#111C17] cursor-pointer"
                aria-label={t.method2.modal.cancel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalStep === 'step1' ? (
              <>
                <p className="text-sm text-[#33433C] leading-relaxed mb-3">
                  {t.method2.modal.step1Body}
                </p>
                <ul className="space-y-2 text-sm text-[#55665E] mb-5 list-disc list-inside">
                  {t.method2.modal.step1List.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>

                <label className="flex items-start gap-2.5 text-sm text-[#111C17] mb-6 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={ackChecked}
                    onChange={(e) => setAckChecked(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#A61B2B] cursor-pointer"
                  />
                  <span>{t.method2.modal.step1Check}</span>
                </label>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 text-sm font-medium text-[#33433C] border border-[#D9E1DD] rounded-lg hover:bg-[#F3F6F4] cursor-pointer"
                  >
                    {t.method2.modal.cancel}
                  </button>
                  <button
                    type="button"
                    disabled={!ackChecked}
                    onClick={() => setModalStep('step2')}
                    className="px-5 py-2.5 text-sm font-semibold bg-[#A61B2B] text-white rounded-lg hover:bg-[#871421] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {t.method2.modal.step1Next}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-sm text-[#33433C] leading-relaxed mb-3">
                  {t.method2.modal.step2Body}
                </p>
                {user?.email && (
                  <p className="text-xs font-code text-[#111C17] bg-[#F3F6F4] border border-[#D9E1DD] rounded-lg px-3 py-2 mb-6 break-all">
                    {user.email}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => setModalStep('step1')}
                    className="px-4 py-2.5 text-sm font-medium text-[#33433C] border border-[#D9E1DD] rounded-lg hover:bg-[#F3F6F4] cursor-pointer"
                  >
                    {t.method2.modal.back}
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => {
                      if (user) void executeDeletion(user);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#A61B2B] text-white rounded-lg hover:bg-[#871421] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {deleting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>
                      {deleting ? t.method2.deletingProgress : t.method2.modal.step2Confirm}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
