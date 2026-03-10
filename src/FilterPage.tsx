import { useLoaderData, useSearchParams, useNavigate } from 'react-router-dom';

interface Province {
  id: number;
  name: string;
}

interface Regency {
  id: number;
  name: string;
  province_id: number;
}

interface District {
  id: number;
  name: string;
  regency_id: number;
}

interface RegionData {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
}

interface LoaderData {
  regions: RegionData;
  selectedProvince: Province | null;
  selectedRegency: Regency | null;
  selectedDistrict: District | null;
  filteredRegencies: Regency[];
  filteredDistricts: District[];
}

function ProvinceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-gray-400">
      <path d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
    </svg>
  );
}

function RegencyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-gray-400">
      <path d="M3 21h18" />
      <path d="M5 21V7l8-4v18" />
      <path d="M19 21V11l-6-4" />
      <path d="M9 9.01" />
      <path d="M9 12.01" />
      <path d="M9 15.01" />
      <path d="M9 18.01" />
    </svg>
  );
}

function DistrictIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-gray-400">
      <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      <line x1="4" y1="1" x2="20" y2="23" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-blue-100 shrink-0">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-blue-500">
        <path d="M15.75 8.25a.75.75 0 0 1 .75.75c0 1.12-.492 2.126-1.27 2.812a.75.75 0 1 1-.992-1.124A2.243 2.243 0 0 0 15 9a.75.75 0 0 1 .75-.75Z" />
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM4.575 15.6a8.25 8.25 0 0 0 9.348 4.425 1.966 1.966 0 0 0-1.84-1.275.983.983 0 0 1-.97-.822l-.073-.437c-.094-.565.25-1.11.8-1.267l.99-.282c.427-.123.783-.418.982-.816l.036-.073a1.453 1.453 0 0 1 2.328-.377L16.5 15h.628a2.25 2.25 0 0 1 1.983 1.186 8.25 8.25 0 0 0-6.345-12.4c.044.262.18.503.389.676l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.575 15.6Z" clipRule="evenodd" />
      </svg>
    </div>
  );
}

export default function FilterPage() {
  const {
    regions,
    selectedProvince,
    selectedRegency,
    selectedDistrict,
    filteredRegencies,
    filteredDistricts,
  } = useLoaderData<LoaderData>();

  const [, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  function handleProvinceChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (value) {
      setSearchParams({ province: value });
    } else {
      setSearchParams({});
    }
  }

  function handleRegencyChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (value && selectedProvince) {
      setSearchParams({ province: String(selectedProvince.id), regency: value });
    } else if (selectedProvince) {
      setSearchParams({ province: String(selectedProvince.id) });
    }
  }

  function handleDistrictChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (value && selectedProvince && selectedRegency) {
      setSearchParams({
        province: String(selectedProvince.id),
        regency: String(selectedRegency.id),
        district: value,
      });
    } else if (selectedProvince && selectedRegency) {
      setSearchParams({
        province: String(selectedProvince.id),
        regency: String(selectedRegency.id),
      });
    }
  }

  function handleReset() {
    navigate('/', { replace: true });
  }

  const breadcrumbItems = [
    { label: 'Indonesia', active: !selectedProvince },
    selectedProvince ? { label: selectedProvince.name, active: !selectedRegency } : null,
    selectedRegency ? { label: selectedRegency.name, active: !selectedDistrict } : null,
    selectedDistrict ? { label: selectedDistrict.name, active: true } : null,
  ].filter((item): item is { label: string; active: boolean } => item !== null);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <aside className="w-80 shrink-0 border-r border-gray-200 px-8 py-8 flex flex-col gap-12">
        <div className="flex items-center gap-3">
          <GlobeIcon />
          <span className="text-lg font-bold text-slate-900 whitespace-nowrap">Frontend Assessment</span>
        </div>

        <div className="flex flex-col gap-7">
          <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
            Filter Wilayah
          </p>

          <div className="flex flex-col gap-2">
            <label htmlFor="province" className="text-xs font-bold tracking-wider text-gray-600 uppercase">
              Provinsi
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                <ProvinceIcon />
              </span>
              <select
                id="province"
                name="province"
                value={selectedProvince ? String(selectedProvince.id) : ''}
                onChange={handleProvinceChange}
                aria-label="Pilih Provinsi"
                className="w-full h-11 appearance-none rounded-xl border-2 border-slate-400 bg-slate-50 pl-11 pr-10 text-sm font-medium text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Pilih Provinsi</option>
                {regions.provinces.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="regency" className="text-xs font-bold tracking-wider text-gray-600 uppercase">
              Kota/Kabupaten
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                <RegencyIcon />
              </span>
              <select
                id="regency"
                name="regency"
                value={selectedRegency ? String(selectedRegency.id) : ''}
                onChange={handleRegencyChange}
                disabled={!selectedProvince}
                aria-label="Pilih Kota/Kabupaten"
                aria-disabled={!selectedProvince}
                className="w-full h-11 appearance-none rounded-xl border-2 border-slate-400 bg-slate-50 pl-11 pr-10 text-sm font-medium text-gray-900 disabled:bg-gray-100 disabled:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {filteredRegencies.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="district" className="text-xs font-bold tracking-wider text-gray-600 uppercase">
              Kecamatan
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                <DistrictIcon />
              </span>
              <select
                id="district"
                name="district"
                value={selectedDistrict ? String(selectedDistrict.id) : ''}
                onChange={handleDistrictChange}
                disabled={!selectedRegency}
                aria-label="Pilih Kecamatan"
                aria-disabled={!selectedRegency}
                className="w-full h-11 appearance-none rounded-xl border-2 border-slate-400 bg-slate-50 pl-11 pr-10 text-sm font-medium text-gray-900 disabled:bg-gray-100 disabled:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                <option value="">Pilih Kecamatan</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset filter wilayah"
          className="flex w-full h-11 items-center justify-center gap-2 rounded-xl border border-blue-500 text-slate-700 text-xs font-semibold tracking-wider hover:bg-blue-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <FilterIcon />
          RESET
        </button>
      </aside>

      <div className="flex flex-1 flex-col">
        <nav className="border-b border-gray-200 bg-white px-8 py-6">
          <ol className="breadcrumb flex items-center gap-2 text-sm text-gray-500">
            {breadcrumbItems.map((item, index) => (
              <li key={item.label} className="flex items-center gap-2">
                {index > 0 && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-400">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                )}
                <span className={item.active ? 'font-medium text-blue-500' : 'font-medium text-slate-400'}>
                  {item.label}
                </span>
              </li>
            ))}
          </ol>
        </nav>

        <main className="flex flex-1 flex-col items-center justify-center gap-8 px-8 py-16">
          {selectedProvince && (
            <>
              <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                  Provinsi
                </span>
                <h1 className="text-5xl font-bold text-slate-900 md:text-6xl">
                  {selectedProvince.name}
                </h1>
              </div>

              {selectedRegency && (
                <>
                  <ArrowDown />
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                      Kota / Kabupaten
                    </span>
                    <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
                      {selectedRegency.name}
                    </h2>
                  </div>
                </>
              )}

              {selectedDistrict && (
                <>
                  <ArrowDown />
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
                      Kecamatan
                    </span>
                    <h3 className="text-3xl font-bold text-slate-900 md:text-4xl">
                      {selectedDistrict.name}
                    </h3>
                  </div>
                </>
              )}
            </>
          )}

          {!selectedProvince && (
            <p className="text-gray-400">Pilih wilayah untuk menampilkan data</p>
          )}
        </main>
      </div>
    </div>
  );
}
