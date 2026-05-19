'use client';
// components/admin/SettingsForm.tsx

import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import {
  ImagePlus, X as XIcon, Plus, Trash2, ChevronUp, ChevronDown,
  FileText, Info, BarChart3, Columns2, Type,
} from 'lucide-react';

interface HeroImage {
  url: string;
  publicId: string;
}

// ─── Page section types ────────────────────────────────────────────
// Single flexible interface avoids TypeScript discriminated-union spread errors.
interface PageSection {
  id: string;
  type: string;
  // two-col fields
  badge?: string;
  title?: string;
  paragraphs?: string[];
  // disclaimer / generic fields
  body?: string;
  // stats fields
  stats?: { number: string; label: string }[];
  // terms-section fields
  number?: string;
  iconPath?: string;
  items?: string[];
}

// Convenience aliases (used only as local casts for readability — same underlying type)
type TwoColSection   = PageSection & { type: 'two-col'; badge: string; title: string; paragraphs: string[] };
type DisclaimerSection = PageSection & { type: 'disclaimer'; title: string; body: string };
type StatsSection    = PageSection & { type: 'stats'; stats: { number: string; label: string }[] };
type TermsSection    = PageSection & { type: 'terms-section'; number: string; title: string; iconPath: string; items: string[] };
type GenericSection  = PageSection & { type: 'generic' };

interface Props {
  heroImages: HeroImage[];
  phone: string;
  email: string;
  terms: string;
  homeHeading: string;
  homeSubtext: string;
  homeBadge: string;
  logoText: string;
  logoSubtext: string;
  faviconUrl: string;
  aboutSections: PageSection[];
  termsSections: PageSection[];
  privacySections: PageSection[];
  officeLocationName: string;
  officeMapLink: string;
}

// ─── helpers ─────────────────────────────────────────────────────
async function deleteFromCloudinary(publicId: string) {
  try {
    await fetch('/api/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId }),
    });
  } catch { /* ignore */ }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

// ─── Sub-components ───────────────────────────────────────────────

function SectionCard({
  title, children, className = '',
}: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl p-6 border border-stone-100 ${className}`}>
      <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}

// ─── Terms sections editor ────────────────────────────────────────
function TermsSectionsEditor({
  sections, onChange,
}: { sections: TermsSection[]; onChange: (s: TermsSection[]) => void }) {
  function addSection() {
    const num = String(sections.length + 1).padStart(2, '0');
    onChange([
      ...sections,
      {
        id: uid(),
        type: 'terms-section',
        number: num,
        title: 'New Section',
        iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        items: ['Enter your policy point here.'],
      },
    ]);
  }

  function updateSection(id: string, patch: Partial<TermsSection>) {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function removeSection(id: string) {
    onChange(sections.filter((s) => s.id !== id));
  }

  function moveSection(id: string, dir: -1 | 1) {
    const idx = sections.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const next = [...sections];
    const swap = idx + dir;
    if (swap < 0 || swap >= next.length) return;
    [next[idx], next[swap]] = [next[swap], next[idx]];
    // renumber
    onChange(next.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0') })));
  }

  function addItem(sectionId: string) {
    const sec = sections.find((s) => s.id === sectionId) as TermsSection;
    if (!sec) return;
    updateSection(sectionId, { items: [...sec.items, 'New point.'] });
  }

  function updateItem(sectionId: string, itemIdx: number, value: string) {
    const sec = sections.find((s) => s.id === sectionId) as TermsSection;
    if (!sec) return;
    const items = [...sec.items];
    items[itemIdx] = value;
    updateSection(sectionId, { items });
  }

  function removeItem(sectionId: string, itemIdx: number) {
    const sec = sections.find((s) => s.id === sectionId) as TermsSection;
    if (!sec) return;
    updateSection(sectionId, { items: sec.items.filter((_, i) => i !== itemIdx) });
  }

  return (
    <div className="flex flex-col gap-4">
      {sections.map((sec, idx) => (
        <div key={sec.id} className="border border-stone-200 rounded-xl overflow-hidden">
          {/* Section header */}
          <div className="bg-stone-50 px-5 py-3 flex items-center gap-3">
            <span className="font-display text-2xl text-stone-200 font-light w-10 select-none">{sec.number}</span>
            <div className="flex-1 flex items-center gap-2">
              <input
                className="font-body text-sm text-stone-900 bg-transparent border-b border-stone-200 focus:border-stone-900 focus:outline-none flex-1 py-0.5"
                value={sec.title}
                onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                placeholder="Section title"
              />
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => moveSection(sec.id, -1)} disabled={idx === 0}
                className="p-1.5 rounded text-stone-400 hover:text-stone-700 disabled:opacity-30 transition">
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => moveSection(sec.id, 1)} disabled={idx === sections.length - 1}
                className="p-1.5 rounded text-stone-400 hover:text-stone-700 disabled:opacity-30 transition">
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => removeSection(sec.id)}
                className="p-1.5 rounded text-red-400 hover:text-red-600 transition">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Items */}
          <div className="px-5 py-4 flex flex-col gap-2">
            {sec.items.map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                <textarea
                  className="flex-1 border border-stone-200 rounded-lg px-3 py-2 font-body text-stone-800 text-sm focus:outline-none focus:ring-1 focus:ring-stone-900 resize-none"
                  rows={2}
                  value={item}
                  onChange={(e) => updateItem(sec.id, i, e.target.value)}
                />
                <button onClick={() => removeItem(sec.id, i)}
                  className="mt-2 p-1 text-red-400 hover:text-red-600 transition">
                  <XIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button onClick={() => addItem(sec.id)}
              className="mt-1 flex items-center gap-2 font-body text-xs text-gold-600 hover:text-gold-700 transition">
              <Plus className="w-3.5 h-3.5" /> Add point
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={addSection}
        className="flex items-center gap-2 border-2 border-dashed border-stone-200 rounded-xl px-5 py-4 font-body text-sm text-stone-500 hover:border-stone-400 hover:text-stone-700 transition"
      >
        <Plus className="w-4 h-4" /> Add new section
      </button>
    </div>
  );
}

// ─── Privacy sections editor ──────────────────────────────────────
interface PrivacySection extends PageSection {
  type: 'privacy-section';
  number: string;
  title: string;
  iconPath: string;
  body: string;
}

function PrivacySectionsEditor({
  sections, onChange,
}: { sections: PageSection[]; onChange: (s: PageSection[]) => void }) {
  const privSections = sections as PrivacySection[];

  function addSection() {
    const num = String(privSections.length + 1).padStart(2, '0');
    onChange([
      ...privSections,
      {
        id: uid(),
        type: 'privacy-section',
        number: num,
        title: 'New Section',
        iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        body: 'Describe your privacy practice here.',
      },
    ]);
  }

  function updateSection(id: string, patch: Partial<PrivacySection>) {
    onChange(privSections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function removeSection(id: string) {
    const updated = privSections.filter((s) => s.id !== id);
    onChange(updated.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0') })));
  }

  function moveSection(id: string, dir: -1 | 1) {
    const idx = privSections.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const next = [...privSections];
    const swap = idx + dir;
    if (swap < 0 || swap >= next.length) return;
    [next[idx], next[swap]] = [next[swap], next[idx]];
    onChange(next.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, '0') })));
  }

  return (
    <div className="flex flex-col gap-4">
      {privSections.map((sec, idx) => (
        <div key={sec.id} className="border border-stone-200 rounded-xl p-4 bg-stone-50">
          <div className="flex items-center justify-between mb-3">
            <span className="font-body text-xs text-stone-500 font-medium">{sec.number}</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => moveSection(sec.id, -1)} disabled={idx === 0}
                className="p-1.5 rounded-lg hover:bg-stone-200 disabled:opacity-30 transition"><ChevronUp className="w-3.5 h-3.5 text-stone-500" /></button>
              <button type="button" onClick={() => moveSection(sec.id, 1)} disabled={idx === privSections.length - 1}
                className="p-1.5 rounded-lg hover:bg-stone-200 disabled:opacity-30 transition"><ChevronDown className="w-3.5 h-3.5 text-stone-500" /></button>
              <button type="button" onClick={() => removeSection(sec.id)}
                className="p-1.5 rounded-lg hover:bg-red-100 transition"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <label className="font-body text-xs text-stone-500 mb-1 block">Section Title</label>
              <input type="text" value={sec.title}
                onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition bg-white" />
            </div>
            <div>
              <label className="font-body text-xs text-stone-500 mb-1 block">Body Text</label>
              <textarea value={sec.body} rows={4}
                onChange={(e) => updateSection(sec.id, { body: e.target.value })}
                className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-y bg-white" />
            </div>
          </div>
        </div>
      ))}
      <button type="button" onClick={addSection}
        className="flex items-center gap-2 font-body text-sm text-stone-600 border border-dashed border-stone-300 rounded-xl px-4 py-3 hover:border-stone-500 hover:text-stone-900 transition">
        <Plus className="w-4 h-4" /> Add Section
      </button>
    </div>
  );
}

// ─── About sections editor ────────────────────────────────────────
type AboutSectionType = 'two-col' | 'disclaimer' | 'generic';

function AboutSectionsEditor({
  sections, onChange,
}: { sections: PageSection[]; onChange: (s: PageSection[]) => void }) {
  const [addingType, setAddingType] = useState<AboutSectionType | null>(null);

  function addSection(type: AboutSectionType) {
    let newSec: PageSection;
    if (type === 'two-col') {
      newSec = { id: uid(), type: 'two-col', badge: 'Our Badge', title: 'Section Title', paragraphs: ['Your content here.'] };
    } else if (type === 'disclaimer') {
      newSec = { id: uid(), type: 'disclaimer', title: 'Important Notice', body: 'Your disclaimer text here.' };
    } else {
      newSec = { id: uid(), type: 'generic', badge: '', title: 'Custom Section', body: 'Content here.' };
    }
    onChange([...sections, newSec]);
    setAddingType(null);
  }

  function updateSection(id: string, patch: Partial<PageSection>) {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function removeSection(id: string) {
    onChange(sections.filter((s) => s.id !== id));
  }

  function moveSection(id: string, dir: -1 | 1) {
    const idx = sections.findIndex((s) => s.id === id);
    if (idx < 0) return;
    const next = [...sections];
    const swap = idx + dir;
    if (swap < 0 || swap >= next.length) return;
    [next[idx], next[swap]] = [next[swap], next[idx]];
    onChange(next);
  }

  const typeIcons: Record<string, React.ReactNode> = {
    'two-col': <Columns2 className="w-3.5 h-3.5" />,
    'disclaimer': <Info className="w-3.5 h-3.5" />,
    'stats': <BarChart3 className="w-3.5 h-3.5" />,
    'generic': <Type className="w-3.5 h-3.5" />,
  };

  const typeLabel: Record<string, string> = {
    'two-col': 'Two-column', 'disclaimer': 'Disclaimer box',
    'stats': 'Stats grid', 'generic': 'Text section',
  };

  return (
    <div className="flex flex-col gap-4">
      {sections.map((sec, idx) => (
        <div key={sec.id} className="border border-stone-200 rounded-xl overflow-hidden">
          {/* Header bar */}
          <div className="bg-stone-50 px-5 py-3 flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-stone-400 text-xs font-body">
              {typeIcons[sec.type] ?? <FileText className="w-3.5 h-3.5" />}
              {typeLabel[sec.type] ?? sec.type}
            </span>
            <div className="flex-1" />
            <div className="flex items-center gap-1">
              <button onClick={() => moveSection(sec.id, -1)} disabled={idx === 0}
                className="p-1.5 rounded text-stone-400 hover:text-stone-700 disabled:opacity-30 transition">
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => moveSection(sec.id, 1)} disabled={idx === sections.length - 1}
                className="p-1.5 rounded text-stone-400 hover:text-stone-700 disabled:opacity-30 transition">
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {sec.type !== 'stats' && (
                <button onClick={() => removeSection(sec.id)}
                  className="p-1.5 rounded text-red-400 hover:text-red-600 transition">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-4 flex flex-col gap-3">
            {(sec.type === 'two-col') && (() => {
              const s = sec as TwoColSection;
              return (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-body text-xs text-stone-500 mb-1">Badge label</label>
                      <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                        value={s.badge} onChange={(e) => updateSection(s.id, { badge: e.target.value })} />
                    </div>
                    <div>
                      <label className="block font-body text-xs text-stone-500 mb-1">Section title</label>
                      <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                        value={s.title} onChange={(e) => updateSection(s.id, { title: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs text-stone-500 mb-1">Paragraphs (one per line)</label>
                    <textarea
                      rows={5}
                      className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-y"
                      value={s.paragraphs.join('\n\n')}
                      onChange={(e) => updateSection(s.id, { paragraphs: e.target.value.split('\n\n').map(p => p.trim()).filter(Boolean) })}
                    />
                    <p className="font-body text-xs text-stone-400 mt-1">Separate paragraphs with a blank line. You can use &lt;strong&gt; for bold text.</p>
                  </div>
                </>
              );
            })()}

            {sec.type === 'disclaimer' && (() => {
              const s = sec as DisclaimerSection;
              return (
                <>
                  <div>
                    <label className="block font-body text-xs text-stone-500 mb-1">Heading</label>
                    <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                      value={s.title} onChange={(e) => updateSection(s.id, { title: e.target.value })} />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-stone-500 mb-1">Body text</label>
                    <textarea rows={4} className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-y"
                      value={s.body} onChange={(e) => updateSection(s.id, { body: e.target.value })} />
                    <p className="font-body text-xs text-stone-400 mt-1">You can use &lt;strong&gt; for bold text.</p>
                  </div>
                </>
              );
            })()}

            {sec.type === 'stats' && (() => {
              const s = sec as StatsSection;
              return (
                <div className="flex flex-col gap-3">
                  {s.stats.map((stat, i) => (
                    <div key={i} className="grid grid-cols-2 gap-3 items-center">
                      <div>
                        <label className="block font-body text-xs text-stone-500 mb-1">Number / Value</label>
                        <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                          value={stat.number}
                          onChange={(e) => {
                            const stats = [...s.stats];
                            stats[i] = { ...stats[i], number: e.target.value };
                            updateSection(s.id, { stats });
                          }} />
                      </div>
                      <div>
                        <label className="block font-body text-xs text-stone-500 mb-1">Label</label>
                        <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                          value={stat.label}
                          onChange={(e) => {
                            const stats = [...s.stats];
                            stats[i] = { ...stats[i], label: e.target.value };
                            updateSection(s.id, { stats });
                          }} />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => updateSection(s.id, { stats: [...s.stats, { number: '0', label: 'New Stat' }] })}
                    className="flex items-center gap-2 font-body text-xs text-gold-600 hover:text-gold-700 transition mt-1">
                    <Plus className="w-3.5 h-3.5" /> Add stat
                  </button>
                </div>
              );
            })()}

            {sec.type === 'generic' && (() => {
              const s = sec as GenericSection;
              return (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-body text-xs text-stone-500 mb-1">Badge (optional)</label>
                      <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                        value={s.badge ?? ''} onChange={(e) => updateSection(s.id, { badge: e.target.value })} />
                    </div>
                    <div>
                      <label className="block font-body text-xs text-stone-500 mb-1">Title (optional)</label>
                      <input className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900"
                        value={s.title ?? ''} onChange={(e) => updateSection(s.id, { title: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block font-body text-xs text-stone-500 mb-1">Body</label>
                    <textarea rows={4} className="w-full border border-stone-200 rounded-lg px-3 py-2 font-body text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 resize-y"
                      value={s.body ?? ''} onChange={(e) => updateSection(s.id, { body: e.target.value })} />
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      ))}

      {/* Add section buttons */}
      {addingType === null ? (
        <button
          onClick={() => setAddingType('two-col')}
          className="flex items-center gap-2 border-2 border-dashed border-stone-200 rounded-xl px-5 py-4 font-body text-sm text-stone-500 hover:border-stone-400 hover:text-stone-700 transition"
        >
          <Plus className="w-4 h-4" /> Add new section
        </button>
      ) : (
        <div className="border-2 border-dashed border-stone-300 rounded-xl p-4">
          <p className="font-body text-xs text-stone-500 mb-3">Choose section type:</p>
          <div className="flex flex-wrap gap-2">
            {(['two-col', 'disclaimer', 'generic'] as AboutSectionType[]).map((t) => (
              <button key={t} onClick={() => addSection(t)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-200 font-body text-sm text-stone-700 hover:bg-stone-50 transition">
                {typeIcons[t]} {typeLabel[t]}
              </button>
            ))}
            <button onClick={() => setAddingType(null)}
              className="px-4 py-2 rounded-lg font-body text-sm text-stone-400 hover:text-stone-600 transition">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────
export default function SettingsForm({
  heroImages: initial,
  phone: initPhone,
  email: initEmail,
  terms: initTerms,
  homeHeading: initHeading,
  homeSubtext: initSubtext,
  homeBadge: initBadge,
  logoText: initLogoText,
  logoSubtext: initLogoSubtext,
  faviconUrl: initFaviconUrl,
  aboutSections: initAboutSections,
  termsSections: initTermsSections,
  privacySections: initPrivacySections,
  officeLocationName: initLocationName,
  officeMapLink: initMapLink,
}: Props) {
  const [heroImages, setHeroImages]         = useState<HeroImage[]>(initial);
  const [phone, setPhone]                   = useState(initPhone);
  const [email, setEmail]                   = useState(initEmail);
  const [terms, setTerms]                   = useState(initTerms);
  const [homeHeading, setHomeHeading]       = useState(initHeading);
  const [homeSubtext, setHomeSubtext]       = useState(initSubtext);
  const [homeBadge, setHomeBadge]           = useState(initBadge);
  const [logoText, setLogoText]             = useState(initLogoText);
  const [logoSubtext, setLogoSubtext]       = useState(initLogoSubtext);
  const [faviconUrl]                        = useState(initFaviconUrl);
  const [officeLocationName, setOfficeLocationName] = useState(initLocationName);
  const [officeMapLink, setOfficeMapLink]   = useState(initMapLink);
  const [aboutSections, setAboutSections]   = useState<PageSection[]>(initAboutSections);
  const [termsSections, setTermsSections]   = useState<TermsSection[]>(initTermsSections as TermsSection[]);
  const [privacySections, setPrivacySections] = useState<PageSection[]>(initPrivacySections);
  const [uploading, setUploading]           = useState(false);
  const [uploadingFavicon, setUploadingFavicon] = useState(false);
  const [uploadingLogo, setUploadingLogo]   = useState(false);
  const [faviconPreview, setFaviconPreview] = useState(initFaviconUrl);
  const [logoUrl, setLogoUrl]               = useState('');
  const [saving, setSaving]                 = useState(false);
  const [activeTab, setActiveTab]           = useState<'homepage' | 'pages' | 'branding' | 'contact'>('homepage');
  const [pagesSubTab, setPagesSubTab]       = useState<'about' | 'terms' | 'booking' | 'privacy'>('about');

  // ── Hero upload ──────────────────────────────────────────────
  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);
    const uploaded: HeroImage[] = [];
    for (const file of Array.from(files)) {
      try {
        const base64 = await fileToBase64(file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64, folder: 'centaurus/hero' }),
        });
        const data = await res.json();
        uploaded.push({ url: data.url, publicId: data.publicId });
      } catch { toast.error(`Failed to upload ${file.name}`); }
    }
    setHeroImages((prev) => [...prev, ...uploaded]);
    setUploading(false);
    if (uploaded.length) toast.success(`${uploaded.length} hero image(s) uploaded`);
    e.target.value = '';
  }

  function removeHeroImage(publicId: string) {
    setHeroImages((prev) => prev.filter((i) => i.publicId !== publicId));
    deleteFromCloudinary(publicId);
  }

  // ── Favicon upload ───────────────────────────────────────────
  async function handleFaviconUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFavicon(true);
    try {
      const base64 = await fileToBase64(file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base64, folder: 'centaurus/branding' }),
      });
      const data = await res.json();
      setFaviconPreview(data.url);
      toast.success('Favicon uploaded! Save settings to apply.');
    } catch { toast.error('Failed to upload favicon'); }
    setUploadingFavicon(false);
    e.target.value = '';
  }

  // ── Logo upload ──────────────────────────────────────────────
  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    try {
      const base64 = await fileToBase64(file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base64, folder: 'centaurus/branding' }),
      });
      const data = await res.json();
      setLogoUrl(data.url);
      toast.success('Logo uploaded! Save settings to apply.');
    } catch { toast.error('Failed to upload logo'); }
    setUploadingLogo(false);
    e.target.value = '';
  }

  // ── Save ─────────────────────────────────────────────────────
  async function handleSave() {
    setSaving(true);
    try {
      const [settingsRes, aboutRes, termsRes] = await Promise.all([
        fetch('/api/settings', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            hero: heroImages,
            contact_phone: phone,
            contact_email: email,
            terms_and_conditions: terms,
            home_heading: homeHeading,
            home_subtext: homeSubtext,
            home_badge: homeBadge,
            logo_text: logoText,
            logo_subtext: logoSubtext,
            favicon_url: faviconPreview,
            logo_url: logoUrl,
            office_location_name: officeLocationName,
            office_map_link: officeMapLink,
          }),
        }),
        fetch('/api/page-sections', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ page: 'about', sections: aboutSections }),
        }),
        fetch('/api/page-sections', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ page: 'terms', sections: termsSections }),
        }),
        fetch('/api/page-sections', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ page: 'privacy', sections: privacySections }),
        }),
      ]);

      if (!settingsRes.ok || !aboutRes.ok || !termsRes.ok) throw new Error();
      toast.success('All settings saved!');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  }

  const tabs = [
    { id: 'homepage', label: 'Homepage' },
    { id: 'pages',    label: 'Pages' },
    { id: 'branding', label: 'Branding' },
    { id: 'contact',  label: 'Contact' },
  ] as const;

  return (
    <div className="flex flex-col gap-6">
      {/* Tab bar */}
      <div className="flex gap-1 bg-stone-100 p-1 rounded-xl w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`font-body text-sm px-5 py-2 rounded-lg transition-all ${
              activeTab === t.id
                ? 'bg-white text-stone-900 shadow-sm'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── HOMEPAGE TAB ── */}
      {activeTab === 'homepage' && (
        <>
          <SectionCard title="Homepage Text">
            <p className="font-body text-stone-400 text-sm mb-5">
              Controls the heading, description, and label shown in the apartments section on the home page.
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block font-body text-sm text-stone-700 mb-2">Section Heading</label>
                <input type="text" value={homeHeading} onChange={(e) => setHomeHeading(e.target.value)}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                  placeholder="Centaurus Luxury Living" />
                <p className="font-body text-xs text-stone-400 mt-1">The large heading above the apartment cards.</p>
              </div>
              <div>
                <label className="block font-body text-sm text-stone-700 mb-2">Section Description</label>
                <textarea value={homeSubtext} onChange={(e) => setHomeSubtext(e.target.value)} rows={3}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-y"
                  placeholder="Each apartment at Centaurus has been thoughtfully appointed…" />
              </div>
              <div>
                <label className="block font-body text-sm text-stone-700 mb-2">Collection Label</label>
                <input type="text" value={homeBadge} onChange={(e) => setHomeBadge(e.target.value)}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                  placeholder="Our Collection" />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Hero Slider Images">
            <p className="font-body text-stone-400 text-sm mb-5">Ideal size: 1920×1080px.</p>
            <label className="flex items-center gap-3 border-2 border-dashed border-stone-200 rounded-xl p-5 cursor-pointer hover:border-stone-400 hover:bg-stone-50 transition mb-4">
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleHeroUpload} disabled={uploading} />
              <ImagePlus className="w-5 h-5 text-stone-400" />
              <span className="font-body text-sm text-stone-600">{uploading ? 'Uploading…' : 'Upload hero images'}</span>
            </label>
            {heroImages.length === 0 ? (
              <p className="font-body text-stone-400 text-sm text-center py-4">No hero images yet.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {heroImages.map((img) => (
                  <div key={img.publicId} className="relative group aspect-video rounded-lg overflow-hidden bg-stone-100">
                    <Image src={img.url} alt="Hero" fill className="object-cover" sizes="250px" />
                    <button type="button" onClick={() => removeHeroImage(img.publicId)}
                      className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <XIcon className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </>
      )}

      {/* ── PAGES TAB ── */}
      {activeTab === 'pages' && (
        <>
          {/* Pages sub-tab bar */}
          <div className="flex gap-1 bg-stone-50 p-1 rounded-xl w-fit border border-stone-100">
            {([
              { id: 'about',   label: 'About Us' },
              { id: 'terms',   label: 'Terms & Conditions' },
              { id: 'booking', label: 'Booking Terms' },
              { id: 'privacy', label: 'Privacy Policy' },
            ] as const).map((t) => (
              <button
                key={t.id}
                onClick={() => setPagesSubTab(t.id)}
                className={`font-body text-sm px-4 py-1.5 rounded-lg transition-all ${
                  pagesSubTab === t.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-500 hover:text-stone-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {pagesSubTab === 'about' && (
            <SectionCard title="About Us Page — Sections">
              <p className="font-body text-stone-400 text-sm mb-5">
                Edit, reorder, or add sections that appear on the About Us page. Changes go live after saving.
              </p>
              <AboutSectionsEditor sections={aboutSections} onChange={setAboutSections} />
            </SectionCard>
          )}

          {pagesSubTab === 'terms' && (
            <SectionCard title="Terms & Conditions Page — Sections">
              <p className="font-body text-stone-400 text-sm mb-5">
                Edit, reorder, or add numbered policy sections shown on the Terms &amp; Conditions page.
              </p>
              <TermsSectionsEditor sections={termsSections} onChange={setTermsSections} />
            </SectionCard>
          )}

          {pagesSubTab === 'booking' && (
            <SectionCard title="Booking Terms (in Booking Modal)">
              <p className="font-body text-stone-400 text-sm mb-4">
                This shorter text is shown to guests inside the booking request modal.
              </p>
              <textarea value={terms} onChange={(e) => setTerms(e.target.value)} rows={8}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-y"
                placeholder={'1. Check-in is from 2:00 PM and check-out by 12:00 PM.\n2. Guests are responsible for any damages to the property.'} />
            </SectionCard>
          )}

          {pagesSubTab === 'privacy' && (
            <SectionCard title="Privacy Policy Page — Sections">
              <p className="font-body text-stone-400 text-sm mb-5">
                Edit the sections shown on the Privacy Policy page at <code className="text-xs bg-stone-100 px-1 py-0.5 rounded">/privacy</code>. Each section has a title and a paragraph of body text. Changes go live after saving.
              </p>
              <PrivacySectionsEditor sections={privacySections} onChange={setPrivacySections} />
            </SectionCard>
          )}
        </>
      )}

      {/* ── BRANDING TAB ── */}
      {activeTab === 'branding' && (
        <>
          <SectionCard title="Logo / Brand Name">
            <p className="font-body text-stone-400 text-sm mb-5">
              Change the brand name and tagline shown in the navbar and admin sidebar.
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block font-body text-sm text-stone-700 mb-2">Brand Name</label>
                <input type="text" value={logoText} onChange={(e) => setLogoText(e.target.value)}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                  placeholder="Centaurus" />
                <p className="font-body text-xs text-stone-400 mt-1">The large text in the top-left of the navbar.</p>
              </div>
              <div>
                <label className="block font-body text-sm text-stone-700 mb-2">Tagline / Sub-brand</label>
                <input type="text" value={logoSubtext} onChange={(e) => setLogoSubtext(e.target.value)}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                  placeholder="Luxury Living" />
                <p className="font-body text-xs text-stone-400 mt-1">The small gold uppercase text below the brand name.</p>
              </div>
              {/* Live preview */}
              <div className="mt-2 bg-stone-900 rounded-xl px-6 py-4 inline-flex flex-col leading-none w-fit">
                <span className="font-display text-2xl text-white">{logoText || 'Centaurus'}</span>
                <span className="font-body text-[10px] tracking-[0.3em] uppercase text-yellow-400 mt-0.5">
                  {logoSubtext || 'Luxury Living'}
                </span>
              </div>
              <p className="font-body text-xs text-stone-400">Live preview of how the logo will look on dark backgrounds.</p>
            </div>
          </SectionCard>

          <SectionCard title="Favicon / Site Icon">
            <p className="font-body text-stone-400 text-sm mb-5">
              Upload a square image (ideally 512×512 PNG or ICO) to use as the browser tab icon. By default the brand name text is used.
            </p>
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                {faviconPreview ? (
                  <div className="w-16 h-16 rounded-lg border border-stone-200 overflow-hidden bg-stone-50 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={faviconPreview} alt="Favicon" className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg border border-stone-200 bg-stone-50 flex items-center justify-center">
                    <span className="font-display text-xl text-stone-300">C</span>
                  </div>
                )}
                <p className="font-body text-xs text-stone-400 mt-1.5 text-center">Current</p>
              </div>
              <div className="flex-1">
                <label className="flex items-center gap-3 border-2 border-dashed border-stone-200 rounded-xl p-4 cursor-pointer hover:border-stone-400 hover:bg-stone-50 transition">
                  <input type="file" accept="image/*,.ico" className="hidden" onChange={handleFaviconUpload} disabled={uploadingFavicon} />
                  <ImagePlus className="w-5 h-5 text-stone-400" />
                  <span className="font-body text-sm text-stone-600">{uploadingFavicon ? 'Uploading…' : 'Upload new favicon'}</span>
                </label>
                <p className="font-body text-xs text-stone-400 mt-2">Supported: PNG, ICO, SVG. Square images recommended (512×512).</p>
                {faviconPreview && faviconPreview !== initFaviconUrl && (
                  <p className="font-body text-xs text-gold-600 mt-2">✓ New favicon ready — click Save Settings to apply.</p>
                )}
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Site Logo Image">
            <p className="font-body text-stone-400 text-sm mb-5">
              Upload a logo image to display in the navbar instead of the text brand name. Recommended: transparent PNG, at least 200×60px.
            </p>
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                {logoUrl ? (
                  <div className="w-32 h-16 rounded-lg border border-stone-200 overflow-hidden bg-stone-900 flex items-center justify-center px-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-32 h-16 rounded-lg border border-stone-200 bg-stone-900 flex flex-col items-center justify-center leading-none px-3">
                    <span className="font-display text-lg text-white">{logoText || 'Centaurus'}</span>
                    <span className="font-body text-[8px] tracking-[0.2em] uppercase text-yellow-400 mt-0.5">{logoSubtext || 'Luxury Living'}</span>
                  </div>
                )}
                <p className="font-body text-xs text-stone-400 mt-1.5 text-center">{logoUrl ? 'Logo image' : 'Text (default)'}</p>
              </div>
              <div className="flex-1">
                <label className="flex items-center gap-3 border-2 border-dashed border-stone-200 rounded-xl p-4 cursor-pointer hover:border-stone-400 hover:bg-stone-50 transition">
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={uploadingLogo} />
                  <ImagePlus className="w-5 h-5 text-stone-400" />
                  <span className="font-body text-sm text-stone-600">{uploadingLogo ? 'Uploading…' : logoUrl ? 'Replace logo image' : 'Upload logo image'}</span>
                </label>
                <p className="font-body text-xs text-stone-400 mt-2">Transparent PNG recommended. If no image is uploaded, the text brand name above is used.</p>
                {logoUrl && (
                  <button
                    onClick={() => setLogoUrl('')}
                    className="mt-2 font-body text-xs text-red-400 hover:text-red-600 transition"
                  >
                    Remove logo image (revert to text)
                  </button>
                )}
                {logoUrl && (
                  <p className="font-body text-xs text-gold-600 mt-1">✓ Logo ready — click Save Settings to apply.</p>
                )}
              </div>
            </div>
          </SectionCard>
        </>
      )}

      {/* ── CONTACT TAB ── */}
      {activeTab === 'contact' && (
        <SectionCard title="Contact Information">
          <div className="flex flex-col gap-4">
            <div>
              <label className="block font-body text-sm text-stone-700 mb-2">Phone Number</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                placeholder="+92 300 0000000" />
            </div>
            <div>
              <label className="block font-body text-sm text-stone-700 mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                placeholder="info@centaurusapartments.com" />
            </div>

            {/* Divider */}
            <div className="border-t border-stone-100 pt-4 mt-2">
              <p className="font-body text-sm font-medium text-stone-700 mb-1">Office / Location</p>
              <p className="font-body text-xs text-stone-400 mb-4">
                Shown as a clickable location chip in the navbar and footer. When clicked, it opens your map link. Leave blank to hide.
              </p>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block font-body text-sm text-stone-700 mb-2">Location Display Name</label>
                  <input
                    type="text"
                    value={officeLocationName}
                    onChange={(e) => setOfficeLocationName(e.target.value)}
                    className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                    placeholder="e.g. F-8, The Centaurus"
                  />
                  <p className="font-body text-xs text-stone-400 mt-1">Short label shown in the navbar corner and footer — e.g. &quot;F-8 · Tower 1&quot; or &quot;The Centaurus, Islamabad&quot;.</p>
                </div>
                <div>
                  <label className="block font-body text-sm text-stone-700 mb-2">Map Link</label>
                  <input
                    type="url"
                    value={officeMapLink}
                    onChange={(e) => setOfficeMapLink(e.target.value)}
                    className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
                    placeholder="https://maps.google.com/?q=The+Centaurus+Islamabad"
                  />
                  <p className="font-body text-xs text-stone-400 mt-1">Paste a Google Maps, Apple Maps, or any other map URL. Users will be taken here when they tap the location chip.</p>
                </div>

                {/* Live preview */}
                {officeLocationName && (
                  <div className="mt-2">
                    <p className="font-body text-xs text-stone-500 mb-2">Preview (how it appears in navbar):</p>
                    <div className="flex items-center gap-1.5 border border-stone-200 rounded-full px-3 py-1.5 w-fit bg-white">
                      <svg className="w-3 h-3 text-yellow-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="font-body text-xs text-stone-600 tracking-wide">{officeLocationName}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── Save ── */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={saving || uploading}
          className="bg-stone-900 text-white font-body px-8 py-3 rounded-xl hover:bg-stone-800 transition disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save All Settings'}
        </button>
        {saving && <span className="font-body text-sm text-stone-400">Updating all pages…</span>}
      </div>
    </div>
  );
}
