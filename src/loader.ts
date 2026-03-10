import type { LoaderFunctionArgs } from 'react-router-dom';
import type { LoaderData, RegionData } from './types';

export async function loader({ request }: LoaderFunctionArgs): Promise<LoaderData> {
  const url = new URL(request.url);
  const provinceId = url.searchParams.get('province');
  const regencyId = url.searchParams.get('regency');
  const districtId = url.searchParams.get('district');

  const response = await fetch('/data/indonesia_regions.json');
  if (!response.ok) throw new Response('Gagal memuat data wilayah', { status: 500 });
  const regions: RegionData = await response.json();

  const selectedProvince = provinceId
    ? regions.provinces.find((p) => p.id === Number(provinceId)) ?? null
    : null;

  const selectedRegency = regencyId
    ? regions.regencies.find((r) => r.id === Number(regencyId)) ?? null
    : null;

  const selectedDistrict = districtId
    ? regions.districts.find((d) => d.id === Number(districtId)) ?? null
    : null;

  const filteredRegencies = selectedProvince
    ? regions.regencies.filter((r) => r.province_id === selectedProvince.id)
    : [];

  const filteredDistricts = selectedRegency
    ? regions.districts.filter((d) => d.regency_id === selectedRegency.id)
    : [];

  return {
    regions,
    selectedProvince,
    selectedRegency,
    selectedDistrict,
    filteredRegencies,
    filteredDistricts,
  };
}
