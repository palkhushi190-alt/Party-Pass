export function PartyFilters() {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-slate-400">Location</label>
        <select className="h-11 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white">
          <option>Any city</option>
          <option>Mumbai</option>
          <option>Goa</option>
          <option>Delhi</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-slate-400">Date</label>
        <select className="h-11 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white">
          <option>Any time</option>
          <option>This week</option>
          <option>This weekend</option>
          <option>Next month</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-slate-400">Type</label>
        <select className="h-11 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white">
          <option>All types</option>
          <option>Rooftop</option>
          <option>Beach Party</option>
          <option>Dinner</option>
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-slate-400">Visibility</label>
        <select className="h-11 w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 text-sm text-white">
          <option>Public & private</option>
          <option>Public</option>
          <option>Private</option>
        </select>
      </div>
    </div>
  );
}
