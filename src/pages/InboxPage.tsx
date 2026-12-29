import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MapPin,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { auth, googleProvider } from '../firebase';
import {
  checkIsStudioAdmin,
  deleteInquiryFromCloud,
  fetchAllInquiries,
  updateInquiryStatusAndNotes,
} from '../services/inquiryService';
import { deleteLaunchSignup, fetchLaunchSignups } from '../services/waitlistService';
import type { InquiryStatus, InquirySubmission, LaunchSignup } from '../types/site';
import {
  formatFileSize,
  INQUIRY_STATUS_LABELS,
  INQUIRY_STATUSES,
} from '../utils/inquiryValidation';
import {
  dedupeWaitlistEmails,
  formatWaitlistCsv,
  WAITLIST_SOURCE_LABELS,
} from '../utils/waitlistValidation';

type StatusFilter = 'all' | InquiryStatus;
type InboxTab = 'inquiries' | 'waitlist';

function formatSubmittedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function getStatusAccentClass(status: InquiryStatus): string {
  switch (status) {
    case 'new':
      return 'text-[#102A43] font-semibold';
    case 'in_review':
      return 'text-[#2C5282] font-medium';
    case 'in_progress':
      return 'text-[#744210] font-medium';
    case 'delivered':
      return 'text-[#22543D] font-medium';
    case 'archived':
      return 'text-[#627D98] font-normal';
  }
}

export function InboxPage() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquirySubmission[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [draftStatus, setDraftStatus] = useState<InquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<InboxTab>('inquiries');
  const [waitlist, setWaitlist] = useState<LaunchSignup[]>([]);
  const [waitlistLoaded, setWaitlistLoaded] = useState(false);
  const [loadingWaitlist, setLoadingWaitlist] = useState(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);
  const [waitlistSearch, setWaitlistSearch] = useState('');
  const [copiedWaitlist, setCopiedWaitlist] = useState(false);
  const [confirmDeleteWaitlistId, setConfirmDeleteWaitlistId] = useState<string | null>(null);
  const [deletingWaitlistId, setDeletingWaitlistId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAuthError(null);
      setInquiries([]);
      setSelectedId(null);
      setWaitlist([]);
      setWaitlistLoaded(false);

      if (!nextUser) {
        setIsAdmin(false);
        setCheckingRole(false);
        return;
      }

      setCheckingRole(true);
      try {
        const allowed = await checkIsStudioAdmin();
        setIsAdmin(allowed);
      } catch {
        setIsAdmin(false);
      } finally {
        setCheckingRole(false);
      }
    });
    return unsubscribe;
  }, []);

  const loadInquiries = async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const rows = await fetchAllInquiries(100);
      setInquiries(rows);
      setSelectedId((prev) => {
        if (prev && rows.some((item) => item.id === prev)) return prev;
        return rows[0]?.id ?? null;
      });
    } catch {
      setListError('Could not load inquiries right now. Please try refreshing.');
    } finally {
      setLoadingList(false);
    }
  };

  const loadWaitlist = async () => {
    setLoadingWaitlist(true);
    setWaitlistError(null);
    try {
      const rows = await fetchLaunchSignups(200);
      setWaitlist(rows);
      setWaitlistLoaded(true);
    } catch {
      setWaitlistError('Could not load the launch waitlist right now. Please try refreshing.');
    } finally {
      setLoadingWaitlist(false);
    }
  };

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadInquiries();
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin && activeTab === 'waitlist' && !waitlistLoaded && !loadingWaitlist) {
      void loadWaitlist();
    }
  }, [authReady, isAdmin, activeTab, waitlistLoaded, loadingWaitlist]);

  const selectedInquiry = useMemo(
    () => inquiries.find((item) => item.id === selectedId) ?? null,
    [inquiries, selectedId]
  );

  useEffect(() => {
    if (selectedInquiry) {
      setDraftStatus(selectedInquiry.status ?? 'new');
      setDraftNotes(selectedInquiry.studioNotes ?? '');
      setSaveMessage(null);
      setConfirmDeleteId(null);
    }
  }, [selectedInquiry]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      const itemStatus = item.status ?? 'new';
      if (statusFilter !== 'all' && itemStatus !== statusFilter) return false;
      if (!q) return true;
      return [
        item.fullName,
        item.email,
        item.companyName,
        item.propertyAddress,
        item.projectType,
        item.referenceCode,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [inquiries, statusFilter, searchQuery]);

  const statusCounts = useMemo(() => {
    const counts: Record<StatusFilter, number> = {
      all: inquiries.length,
      new: 0,
      in_review: 0,
      in_progress: 0,
      delivered: 0,
      archived: 0,
    };
    inquiries.forEach((item) => {
      const s = item.status ?? 'new';
      counts[s] += 1;
    });
    return counts;
  }, [inquiries]);

  const filteredWaitlist = useMemo(() => {
    const q = waitlistSearch.trim().toLowerCase();
    if (!q) return waitlist;
    return waitlist.filter((row) =>
      [row.email, WAITLIST_SOURCE_LABELS[row.source] ?? row.source]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [waitlist, waitlistSearch]);

  const uniqueWaitlistEmails = useMemo(() => dedupeWaitlistEmails(waitlist), [waitlist]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Sign-in was canceled or blocked by the browser. Please try again.');
    }
  };

  const handleSignOut = async () => {
    setIsAdmin(false);
    setInquiries([]);
    setSelectedId(null);
    setWaitlist([]);
    setWaitlistLoaded(false);
    await signOut(auth);
  };

  const handleSave = async () => {
    if (!selectedInquiry) return;
    setSavingId(selectedInquiry.id);
    setSaveMessage(null);
    try {
      await updateInquiryStatusAndNotes(selectedInquiry.id, draftStatus, draftNotes);
      const nowIso = new Date().toISOString();
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === selectedInquiry.id
            ? { ...item, status: draftStatus, studioNotes: draftNotes.trim(), updatedAt: nowIso }
            : item
        )
      );
      setSaveMessage('Changes saved.');
    } catch {
      setSaveMessage('Unable to save changes. Please verify your connection and retry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteInquiryFromCloud(id);
      setInquiries((prev) => {
        const next = prev.filter((item) => item.id !== id);
        if (selectedId === id) {
          setSelectedId(next[0]?.id ?? null);
        }
        return next;
      });
      setConfirmDeleteId(null);
    } catch {
      setSaveMessage('Unable to delete this inquiry. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyWaitlistEmails = () => {
    if (uniqueWaitlistEmails.length === 0) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(uniqueWaitlistEmails.join(', ')).catch(() => {});
    }
    setCopiedWaitlist(true);
    window.setTimeout(() => setCopiedWaitlist(false), 2000);
  };

  const handleExportWaitlistCsv = () => {
    if (waitlist.length === 0) return;
    const csv = formatWaitlistCsv(waitlist);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'harborline-launch-waitlist.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDeleteWaitlistEntry = async (id: string) => {
    setDeletingWaitlistId(id);
    try {
      await deleteLaunchSignup(id);
      setWaitlist((prev) => prev.filter((row) => row.id !== id));
      setConfirmDeleteWaitlistId(null);
    } catch {
      setWaitlistError('Unable to delete this signup. Please try again.');
    } finally {
      setDeletingWaitlistId(null);
    }
  };

  if (!authReady || checkingRole) {
    return (
      <section className="min-h-[65vh] bg-[#F3F5F7] flex items-center justify-center px-5 py-20">
        <div className="text-sm text-[#627D98]">Checking studio access…</div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[70vh] bg-[#F3F5F7] flex items-center justify-center px-5 py-20">
        <div className="max-w-md w-full bg-white border border-[#DCE3EA] rounded-lg p-8 sm:p-10 space-y-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <BrandLogo variant="full" alt="HarborLine Visuals" className="w-28 h-28" />
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#627D98]">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Private Administrator Desk</span>
            </p>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#102A43] tracking-tight">
              Studio Inbox
            </h1>
            <p className="text-sm text-[#202B35]/80 leading-relaxed">
              Sign in with your HarborLine Visuals administrator Google account to review
              agent inquiries, footage links, and attached file lists.
            </p>
          </div>
          {authError && (
            <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="w-full py-3 px-6 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
          >
            Sign in with Google
          </button>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[70vh] bg-[#F3F5F7] flex items-center justify-center px-5 py-20">
        <div className="max-w-md w-full bg-white border border-[#DCE3EA] rounded-lg p-8 sm:p-10 space-y-5 text-center">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#102A43] tracking-tight">
              Access Restricted
            </h1>
            <p className="text-sm text-[#202B35]/80 leading-relaxed">
              Signed in as <span className="font-medium text-[#102A43]">{user.email}</span>.
              This private inbox is restricted to authorized HarborLine Visuals studio
              administrators.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#102A43] border border-[#DCE3EA] rounded-md hover:border-[#102A43] transition-colors"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F3F5F7] min-h-[80vh]">
      {/* Header Band */}
      <section className="bg-white border-b border-[#DCE3EA] pt-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#627D98]">Private Administrator Desk</p>
              <h1 className="text-3xl font-bold tracking-tight text-[#102A43]">Studio Inbox</h1>
              <p className="text-sm text-[#627D98]">
                {activeTab === 'inquiries' ? (
                  <>
                    {inquiries.length} {inquiries.length === 1 ? 'submission' : 'submissions'} ·{' '}
                    {statusCounts.new} new · Signed in as {user.email}
                  </>
                ) : (
                  <>
                    {waitlistLoaded
                      ? `${uniqueWaitlistEmails.length} unique ${
                          uniqueWaitlistEmails.length === 1 ? 'email' : 'emails'
                        } (${waitlist.length} total) · `
                      : ''}
                    Signed in as {user.email}
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={activeTab === 'inquiries' ? loadInquiries : loadWaitlist}
                disabled={activeTab === 'inquiries' ? loadingList : loadingWaitlist}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#102A43] bg-white border border-[#DCE3EA] rounded-md hover:border-[#102A43] transition-colors disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    (activeTab === 'inquiries' ? loadingList : loadingWaitlist)
                      ? 'animate-spin'
                      : ''
                  }`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#627D98] hover:text-[#102A43] border border-[#DCE3EA] rounded-md bg-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Primary Section Tabs */}
          <div
            role="tablist"
            aria-label="Studio inbox sections"
            className="flex items-center gap-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'inquiries'}
              onClick={() => setActiveTab('inquiries')}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'inquiries'
                  ? 'border-[#102A43] text-[#102A43]'
                  : 'border-transparent text-[#627D98] hover:text-[#102A43]'
              }`}
            >
              Project Inquiries{' '}
              <span className="font-mono tabular-nums text-xs opacity-75 ml-1">
                {inquiries.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'waitlist'}
              onClick={() => setActiveTab('waitlist')}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'waitlist'
                  ? 'border-[#102A43] text-[#102A43]'
                  : 'border-transparent text-[#627D98] hover:text-[#102A43]'
              }`}
            >
              Launch Waitlist{' '}
              {waitlistLoaded && (
                <span className="font-mono tabular-nums text-xs opacity-75 ml-1">
                  {waitlist.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-6">
        {activeTab === 'waitlist' ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search
                  className="w-4 h-4 text-[#627D98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={waitlistSearch}
                  onChange={(e) => setWaitlistSearch(e.target.value)}
                  placeholder="Search email or source…"
                  aria-label="Search launch waitlist"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-[#DCE3EA] rounded-md text-[#202B35] placeholder:text-[#627D98]/70 focus:border-[#102A43]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyWaitlistEmails}
                  disabled={uniqueWaitlistEmails.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#102A43] bg-white border border-[#DCE3EA] rounded-md hover:border-[#102A43] transition-colors disabled:opacity-50"
                >
                  {copiedWaitlist ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#22543D]" aria-hidden="true" />
                      <span>Copied {uniqueWaitlistEmails.length}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Unique Emails</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleExportWaitlistCsv}
                  disabled={waitlist.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {waitlistError && (
              <div
                role="alert"
                className="p-4 rounded-md bg-red-50 border border-red-200 text-xs text-red-800"
              >
                {waitlistError}
              </div>
            )}

            {loadingWaitlist && waitlist.length === 0 ? (
              <div className="bg-white border border-[#DCE3EA] rounded-lg p-12 text-center text-sm text-[#627D98]">
                Loading launch waitlist…
              </div>
            ) : filteredWaitlist.length === 0 ? (
              <div className="bg-white border border-[#DCE3EA] rounded-lg p-12 text-center space-y-2">
                <Mail className="w-6 h-6 text-[#627D98] mx-auto" aria-hidden="true" />
                <p className="text-sm font-medium text-[#102A43]">No launch signups yet</p>
                <p className="text-xs text-[#627D98]">
                  Visitors who enter their email for launch-day alerts will appear here.
                </p>
              </div>
            ) : (
              <div className="bg-white border border-[#DCE3EA] rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE3EA] bg-[#F3F5F7]/70 text-xs font-semibold text-[#627D98]">
                      <th className="py-3 px-4">Email Address</th>
                      <th className="py-3 px-4">Source</th>
                      <th className="py-3 px-4">Signed Up</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE3EA]">
                    {filteredWaitlist.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F3F5F7]/40 transition-colors">
                        <td className="py-3 px-4 font-medium text-[#102A43] break-all">
                          {row.email}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#627D98] whitespace-nowrap">
                          {WAITLIST_SOURCE_LABELS[row.source] ?? row.source}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono tabular-nums text-[#627D98] whitespace-nowrap">
                          {formatSubmittedDate(row.createdAt)}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          {confirmDeleteWaitlistId === row.id ? (
                            <span className="inline-flex items-center gap-2 text-xs">
                              <button
                                type="button"
                                onClick={() => handleDeleteWaitlistEntry(row.id)}
                                disabled={deletingWaitlistId === row.id}
                                className="px-2.5 py-1 font-semibold text-white bg-red-700 rounded hover:bg-red-800 transition-colors"
                              >
                                {deletingWaitlistId === row.id ? 'Removing…' : 'Confirm'}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteWaitlistId(null)}
                                className="text-[#627D98] hover:text-[#102A43]"
                              >
                                Cancel
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteWaitlistId(row.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#627D98] hover:text-red-700 transition-colors"
                              aria-label={`Remove ${row.email}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <>
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b lg:border-b-0 border-[#DCE3EA] pb-2 lg:pb-0">
            {(['all', ...INQUIRY_STATUSES] as StatusFilter[]).map((status) => {
              const label = status === 'all' ? 'All' : INQUIRY_STATUS_LABELS[status];
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`pb-1.5 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#102A43] text-[#102A43]'
                      : 'border-transparent text-[#627D98] hover:text-[#102A43]'
                  }`}
                >
                  {label}{' '}
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    {statusCounts[status]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#627D98] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search agent, property, or ref…"
              aria-label="Search inquiries"
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-[#DCE3EA] rounded-md text-[#202B35] placeholder:text-[#627D98]/70 focus:border-[#102A43]"
            />
          </div>
        </div>

        {listError && (
          <div
            role="alert"
            className="p-4 rounded-md bg-red-50 border border-red-200 text-xs text-red-800"
          >
            {listError}
          </div>
        )}

        {loadingList && inquiries.length === 0 ? (
          <div className="bg-white border border-[#DCE3EA] rounded-lg p-12 text-center text-sm text-[#627D98]">
            Loading client submissions…
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="bg-white border border-[#DCE3EA] rounded-lg p-12 text-center space-y-2">
            <Inbox className="w-6 h-6 text-[#627D98] mx-auto" aria-hidden="true" />
            <p className="text-sm font-medium text-[#102A43]">No matching inquiries</p>
            <p className="text-xs text-[#627D98]">
              New submissions from agents and brokerages will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* List Column */}
            <div className="lg:col-span-5 bg-white border border-[#DCE3EA] rounded-lg divide-y divide-[#DCE3EA] overflow-hidden">
              {filteredInquiries.map((item) => {
                const status = item.status ?? 'new';
                const active = item.id === selectedInquiry?.id;
                const fileCount = item.attachments?.length ?? 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-4 transition-colors space-y-1.5 ${
                      active ? 'bg-[#EBF0F5]' : 'bg-white hover:bg-[#F3F5F7]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#102A43] truncate">
                        {item.fullName}
                      </span>
                      <span className={`text-[11px] shrink-0 ${getStatusAccentClass(status)}`}>
                        {INQUIRY_STATUS_LABELS[status]}
                      </span>
                    </div>
                    <p className="text-xs text-[#202B35]/85 truncate">
                      {item.propertyAddress || item.projectType}
                    </p>
                    <p className="text-[11px] text-[#627D98] font-mono tabular-nums truncate">
                      {item.referenceCode}
                      {item.companyName ? ` · ${item.companyName}` : ''}
                      {fileCount > 0 ? ` · ${fileCount} ${fileCount === 1 ? 'file' : 'files'}` : ''}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Detail Column */}
            {selectedInquiry && (
              <div className="lg:col-span-7 bg-white border border-[#DCE3EA] rounded-lg p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#DCE3EA]">
                  <div className="space-y-1">
                    <p className="text-xs font-mono tabular-nums text-[#627D98]">
                      {selectedInquiry.referenceCode} ·{' '}
                      {formatSubmittedDate(selectedInquiry.submittedAt)}
                    </p>
                    <h2 className="text-2xl font-bold text-[#102A43] tracking-tight">
                      {selectedInquiry.fullName}
                    </h2>
                    {selectedInquiry.companyName && (
                      <p className="text-sm text-[#627D98]">{selectedInquiry.companyName}</p>
                    )}
                  </div>
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
                      `HarborLine Visuals — ${selectedInquiry.referenceCode}`
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#102A43] border border-[#DCE3EA] rounded-md hover:border-[#102A43] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email Agent</span>
                  </a>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#627D98]">Email</dt>
                    <dd className="text-[#102A43] font-medium mt-0.5 break-all">
                      {selectedInquiry.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#627D98]">Type of Project</dt>
                    <dd className="text-[#102A43] font-medium mt-0.5">
                      {selectedInquiry.projectType}
                    </dd>
                  </div>
                  {selectedInquiry.propertyAddress && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#627D98]">Property Address</dt>
                      <dd className="text-[#102A43] font-medium mt-0.5 inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#627D98]" aria-hidden="true" />
                        <span>{selectedInquiry.propertyAddress}</span>
                      </dd>
                    </div>
                  )}
                  {selectedInquiry.footageLink && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#627D98]">Cloud Footage Link</dt>
                      <dd className="mt-1">
                        <a
                          href={selectedInquiry.footageLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] underline underline-offset-4 hover:text-[#627D98] break-all"
                        >
                          <span>{selectedInquiry.footageLink}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#627D98]">Project Description</dt>
                    <dd className="text-[#202B35] mt-1 leading-relaxed whitespace-pre-wrap">
                      {selectedInquiry.projectDescription}
                    </dd>
                  </div>
                  {selectedInquiry.additionalInfo && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#627D98]">Additional Information</dt>
                      <dd className="text-[#202B35]/85 mt-1 leading-relaxed whitespace-pre-wrap">
                        {selectedInquiry.additionalInfo}
                      </dd>
                    </div>
                  )}
                </dl>

                {selectedInquiry.attachments && selectedInquiry.attachments.length > 0 && (
                  <div className="pt-4 border-t border-[#DCE3EA] space-y-2.5">
                    <h3 className="text-xs font-semibold text-[#102A43]">
                      Selected File Details ({selectedInquiry.attachments.length})
                    </h3>
                    <ul className="space-y-1.5">
                      {selectedInquiry.attachments.map((file) => (
                        <li
                          key={file.id}
                          className="flex items-center justify-between gap-3 py-1.5 px-3 rounded bg-[#F3F5F7] border border-[#DCE3EA] text-xs"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {file.kind === 'video' ? (
                              <Film
                                className="w-3.5 h-3.5 text-[#102A43] shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <ImageIcon
                                className="w-3.5 h-3.5 text-[#102A43] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span className="font-medium text-[#102A43] truncate">
                              {file.name}
                            </span>
                          </span>
                          <span className="text-[#627D98] font-mono tabular-nums shrink-0">
                            {file.kind === 'video' ? 'Video' : 'Photo'} ·{' '}
                            {formatFileSize(file.sizeBytes)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Status & Internal Notes Editor */}
                <div className="pt-5 border-t border-[#DCE3EA] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="inbox-status"
                        className="block text-xs font-semibold text-[#102A43]"
                      >
                        Project Status
                      </label>
                      <select
                        id="inbox-status"
                        value={draftStatus}
                        onChange={(e) => setDraftStatus(e.target.value as InquiryStatus)}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DCE3EA] rounded-md text-[#102A43] focus:border-[#102A43]"
                      >
                        {INQUIRY_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {INQUIRY_STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </div>
                    {saveMessage && (
                      <p className="text-xs text-[#22543D] font-medium">{saveMessage}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="inbox-notes"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Private Studio Notes
                    </label>
                    <textarea
                      id="inbox-notes"
                      rows={3}
                      value={draftNotes}
                      onChange={(e) => setDraftNotes(e.target.value)}
                      placeholder="Track music choices, quote amount, editor assignment, or delivery link..."
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#DCE3EA] rounded-md text-[#202B35] placeholder:text-[#627D98]/60 focus:border-[#102A43] resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={savingId === selectedInquiry.id}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors disabled:opacity-60"
                    >
                      {savingId === selectedInquiry.id ? 'Saving…' : 'Save Updates'}
                    </button>

                    {confirmDeleteId === selectedInquiry.id ? (
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[#627D98]">Delete permanently?</span>
                        <button
                          type="button"
                          onClick={() => handleDelete(selectedInquiry.id)}
                          disabled={deletingId === selectedInquiry.id}
                          className="px-3 py-1.5 font-semibold text-white bg-red-700 rounded hover:bg-red-800 transition-colors"
                        >
                          {deletingId === selectedInquiry.id ? 'Deleting…' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 text-[#627D98] hover:text-[#102A43]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(selectedInquiry.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#627D98] hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Delete Inquiry</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
          </>
        )}
      </section>
    </div>
  );
}
