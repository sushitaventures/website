import { useEffect, useState } from 'react';
import { apiClient } from '../../services/apiClient.js';
import { PageHead, Switch, Chip, useToast, fmtDate } from '../../components/admin/AdminUI.jsx';

const SIZES = [
  { value: 'small', label: 'Small', px: 480 },
  { value: 'medium', label: 'Medium', px: 640 },
  { value: 'large', label: 'Large', px: 860 }
];

const EMPTY = { imageUrl: '', ctaLabel: '', size: 'medium', live: false, startDate: '', endDate: '' };

const fmtKb = (bytes) => (bytes > 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`);

// Shrink the uploaded image in the browser (max 1720px = 2× the largest popup width, WebP) so it can be stored with the offer.
const readImage = (file) => new Promise((resolve, reject) => {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const scale = Math.min(1, 1720 / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    resolve({ dataUrl: canvas.toDataURL('image/webp', 0.85), original: `${img.width} × ${img.height} px · ${fmtKb(file.size)}` });
  };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That file is not an image we can read.')); };
  img.src = url;
});

// The website shows an offer only when it is published AND active — one switch here sets both.
const isLive = (o) => o.active && o.status === 'published';

// Dates are picked in local time: "show from" starts at 00:00, "show until" lasts to 23:59.
const toInputDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const fromInputDate = (day, endOfDay) => (day ? new Date(`${day}T${endOfDay ? '23:59:59' : '00:00:00'}`).toISOString() : null);

const scheduleText = (o) => {
  const now = Date.now();
  if (o.startDate && new Date(o.startDate) > now) return `Starts ${fmtDate(o.startDate, false)}`;
  if (o.endDate && new Date(o.endDate) < now) return `Ended ${fmtDate(o.endDate, false)}`;
  if (o.endDate) return `Until ${fmtDate(o.endDate, false)}`;
  return '';
};

export const AdminOffersPage = () => {
  const [toast, toastNode] = useToast();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null = closed, {} = new, offer = edit
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [imgInfo, setImgInfo] = useState({ original: '', saved: '' });

  const load = async () => {
    try {
      const res = await apiClient.get('/admin/offers');
      setOffers(res?.data?.offers || []);
    } catch (err) {
      toast(err.message || 'Could not load offers.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!editing) return;
    const onKey = (e) => e.key === 'Escape' && setEditing(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing]);

  const openNew = () => { setForm(EMPTY); setImgInfo({ original: '', saved: '' }); setEditing({}); };
  const openEdit = (o) => {
    setImgInfo({ original: '', saved: '' });
    setForm({
      imageUrl: o.imageUrl || '',
      size: o.size || 'medium',
      ctaLabel: o.ctaLabel || '',
      live: isLive(o),
      startDate: toInputDate(o.startDate),
      endDate: toInputDate(o.endDate)
    });
    setEditing(o);
  };

  const toPayload = ({ live, ...f }) => ({
    ...f,
    ctaUrl: '/contact', // the offer button always opens the Contact Us page
    startDate: fromInputDate(f.startDate, false),
    endDate: fromInputDate(f.endDate, true),
    active: live,
    status: live ? 'published' : 'draft'
  });

  const save = async (e) => {
    e.preventDefault();
    if (!form.imageUrl) return toast('Please add an offer image.', 'error');
    setSaving(true);
    try {
      if (editing?._id) await apiClient.patch(`/admin/offers/${editing._id}`, toPayload(form));
      else await apiClient.post('/admin/offers', toPayload(form));
      toast(editing?._id ? 'Offer saved.' : 'Offer created.');
      setEditing(null);
      load();
    } catch (err) {
      toast(err.message || 'Offer could not be saved.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleLive = async (o, on) => {
    setOffers((list) => list.map((x) => (x._id === o._id ? { ...x, active: on, status: on ? 'published' : x.status } : x)));
    try {
      await apiClient.patch(`/admin/offers/${o._id}`, on ? { active: true, status: 'published' } : { active: false });
      toast(on ? 'Offer is now showing on the website.' : 'Offer hidden from the website.');
    } catch (err) {
      toast(err.message, 'error');
      load();
    }
  };

  const remove = async (o) => {
    try {
      await apiClient.delete(`/admin/offers/${o._id}`);
      setOffers((list) => list.filter((x) => x._id !== o._id));
      toast('Offer deleted.');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setConfirmDelete(null);
    }
  };

  const liveCount = offers.filter(isLive).length;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const pickImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, original } = await readImage(file);
      setImgInfo((i) => ({ ...i, original }));
      setForm((f) => ({ ...f, imageUrl: dataUrl }));
    } catch (err) {
      toast(err.message, 'error');
    }
  };

  return (
    <div className="adm-page">
      <PageHead title="Offers" sub="An offer appears as a popup on the homepage. Only one is shown at a time — the most recently edited one that’s switched on.">
        <button className="adm-btn adm-btn-primary" onClick={openNew}>New offer</button>
      </PageHead>

      {liveCount > 1 && (
        <div className="adm-alert">{liveCount} offers are switched on. Visitors only see the most recently edited one.</div>
      )}

      <div className="adm-panel">
        {loading ? (
          [0, 1].map((i) => <div key={i} className="adm-skeleton" />)
        ) : offers.length === 0 ? (
          <div className="adm-empty">
            <strong>No offers yet</strong>
            Create an offer to show a popup to homepage visitors.
            <div><button className="adm-btn adm-btn-primary" onClick={openNew}>New offer</button></div>
          </div>
        ) : (
          offers.map((o) => (
            <div key={o._id} className="adm-offer">
              {o.imageUrl && <img className="adm-offer-thumb" src={o.imageUrl} alt="" />}
              <div style={{ minWidth: 0, flex: '1 1 320px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h3>{o.title || o.ctaLabel || 'Offer'}</h3>
                  {isLive(o) ? <Chip tone="green">On website</Chip> : <Chip>Hidden</Chip>}
                  {scheduleText(o) && <span className="adm-hint">{scheduleText(o)}</span>}
                </div>
                {o.shortDescription && <p>{o.shortDescription}</p>}
              </div>

              <div className="adm-offer-actions">
                <Switch id={`live-${o._id}`} checked={isLive(o)} onChange={(on) => toggleLive(o, on)} label={<span className="adm-hint">Show</span>} />
                <button className="adm-btn adm-btn-sm" onClick={() => openEdit(o)}>Edit</button>
                {confirmDelete === o._id ? (
                  <>
                    <button className="adm-btn adm-btn-sm adm-btn-danger" onClick={() => remove(o)}>Delete offer</button>
                    <button className="adm-btn adm-btn-sm" onClick={() => setConfirmDelete(null)}>Keep</button>
                  </>
                ) : (
                  <button className="adm-btn adm-btn-sm adm-btn-danger" onClick={() => setConfirmDelete(o._id)}>Delete</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {editing && (
        <div className="adm-drawer-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setEditing(null)}>
          <form className="adm-drawer" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="offer-drawer-title" onSubmit={save}>
            <h2 id="offer-drawer-title">{editing._id ? 'Edit offer' : 'New offer'}</h2>

            <div className="adm-offer-layout">
            <div className="adm-form">
              <div className="adm-field">
                <label className="adm-label" htmlFor="of-image">Offer image</label>
                <input id="of-image" type="file" accept="image/png,image/jpeg,image/webp" className="adm-input" onChange={pickImage} />
                <span className="adm-hint">Recommended: <strong>{SIZES.find((z) => z.value === form.size).px * 2} px wide</strong> (2× the popup width, for sharp phones and laptops), landscape 16:9 works best. PNG, JPEG or WebP.</span>
                {imgInfo.original && <span className="adm-hint">Uploaded: {imgInfo.original}</span>}
                {imgInfo.saved && <span className="adm-hint">Saved as: {imgInfo.saved}</span>}
              </div>

              <div className="adm-field">
                <label className="adm-label" htmlFor="of-cta">Button text</label>
                <input id="of-cta" className="adm-input" maxLength={50} value={form.ctaLabel} onChange={set('ctaLabel')} placeholder="Enquire now" />
                <span className="adm-hint">The button opens the Contact Us page.</span>
              </div>

              <div className="adm-field">
                <span className="adm-label" id="of-size-label">Popup size</span>
                <div className="adm-seg" role="radiogroup" aria-labelledby="of-size-label">
                  {SIZES.map((z) => (
                    <button
                      key={z.value}
                      type="button"
                      role="radio"
                      aria-checked={form.size === z.value}
                      className={`adm-seg-btn${form.size === z.value ? ' is-on' : ''}`}
                      onClick={() => setForm((f) => ({ ...f, size: z.value }))}
                    >
                      {z.label} <span className="adm-hint">{z.px}px</span>
                    </button>
                  ))}
                </div>
                <span className="adm-hint">On phones the popup always fits the screen width.</span>
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label" htmlFor="of-start">Show from</label>
                  <input id="of-start" type="date" className="adm-input" value={form.startDate} onChange={set('startDate')} />
                </div>
                <div className="adm-field">
                  <label className="adm-label" htmlFor="of-end">Show until</label>
                  <input id="of-end" type="date" className="adm-input" value={form.endDate} min={form.startDate || undefined} onChange={set('endDate')} />
                </div>
              </div>
              <span className="adm-hint" style={{ marginTop: -10 }}>Leave the dates empty to show it until you switch it off.</span>

              <Switch id="of-live" checked={form.live} onChange={(v) => setForm((f) => ({ ...f, live: v }))} label="Show on website" hint="Visitors see it as a popup on the homepage." />
            </div>

              <div className="adm-field adm-offer-preview">
                <span className="adm-label">Preview <span className="adm-hint">(actual size on the website)</span></span>
                <div className="adm-preview">
                  <div className="adm-preview-media" style={{ width: `min(${SIZES.find((z) => z.value === form.size).px}px, 100%)` }}>
                    {form.imageUrl ? (
                      <img
                        src={form.imageUrl}
                        alt="Offer preview"
                        onLoad={(e) => {
                          const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                          setImgInfo((i) => ({ ...i, saved: `${w} × ${h} px · ${fmtKb(form.imageUrl.length * 0.75)}` }));
                        }}
                      />
                    ) : (
                      <div className="adm-preview-empty">Your offer image appears here.</div>
                    )}
                    <span className="adm-preview-x" aria-hidden="true">×</span>
                  </div>
                  <span className="adm-preview-cta">{form.ctaLabel || 'Enquire now'} →</span>
                </div>
              </div>
            </div>

            <div className="adm-drawer-foot">
              <button type="button" className="adm-btn" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="adm-btn adm-btn-primary" disabled={saving}>
                {saving ? 'Saving…' : editing._id ? 'Save offer' : 'Create offer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {toastNode}
    </div>
  );
};
