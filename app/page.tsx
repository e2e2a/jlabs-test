'use client';

import React, { useEffect, useState } from 'react';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import IPMap from '@/components/ip-map';
import LogoutButton from '@/components/logout-button';
interface IPInfo {
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  loc?: string;
  org?: string;
  postal?: string;
  timezone?: string;
}

const ipSchema = z.string().regex(/^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/, 'Invalid IP address');

const requestTimeout = 5000;

export default function HomePage() {
  const [ipInfo, setIpInfo] = useState<IPInfo | null>(null);
  const [ipInput, setIpInput] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [selectedIPs, setSelectedIPs] = useState<string[]>([]);

  const fetchIPInfo = async (ip?: string) => {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), requestTimeout);

    try {
      const url = ip ? `/api/ipinfo?ip=${ip}` : `/api/ipinfo`;
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error('Failed to fetch IP info');
      const data: IPInfo = await res.json();
      setIpInfo(data);
      setError('');
      if (ip && !history.includes(ip)) setHistory((prev) => [ip, ...prev]);
    } catch (err) {
      setError((err as Error).message || 'Unknown error');
      setIpInfo(null);
    } finally {
      clearTimeout(id);
    }
  };

  useEffect(() => {
    const fetchInitialIP = async () => {
      try {
        const ipRes = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipRes.json();
        const publicIP = ipData.ip;

        await fetchIPInfo(publicIP);
      } catch (err) {
        setError('Failed to fetch initial IP info');
      }
    };

    fetchInitialIP();
  }, []);

  const handleSearch = () => {
    try {
      ipSchema.parse(ipInput);
      fetchIPInfo(ipInput);
      setIpInput('');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid IP';
      toast.error(message);
    }
  };

  const handleClear = () => {
    setIpInput('');
    setError('');
    fetchIPInfo();
  };

  const handleClickHistory = (ip: string) => {
    fetchIPInfo(ip);
  };

  const handleDeleteHistory = (ip: string) => {
    setHistory((prev) => prev.filter((h) => h !== ip));
  };

  const handleDeleteSelected = () => {
    setHistory((prev) => prev.filter((h) => !selectedIPs.includes(h)));
    setSelectedIPs([]);
  };

  return (
    <div className='p-8 max-w-4xl mx-auto space-y-6'>
      <div className="w-full text-end">
        <LogoutButton />
      </div>
      <h1 className='text-3xl font-bold'>IP & Geolocation Lookup</h1>

      <div className='flex gap-2'>
        <Input placeholder='Enter IP address' value={ipInput} onChange={(e) => setIpInput(e.target.value)} />
        <Button onClick={handleSearch}>Search</Button>
        <Button variant='outline' onClick={handleClear}>
          Clear
        </Button>
      </div>

      {/* Error */}
      {error && <p className='text-red-600'>{error}</p>}

      {/* IP Info */}
      {ipInfo && (
        <div className='border rounded p-4 space-y-2'>
          <p>
            <strong>IP:</strong> {ipInfo.ip}
          </p>
          <p>
            <strong>City:</strong> {ipInfo.city}
          </p>
          <p>
            <strong>Region:</strong> {ipInfo.region}
          </p>
          <p>
            <strong>Country:</strong> {ipInfo.country}
          </p>
          <p>
            <strong>Org:</strong> {ipInfo.org}
          </p>
          <p>
            <strong>Postal:</strong> {ipInfo.postal}
          </p>
          <p>
            <strong>Timezone:</strong> {ipInfo.timezone}
          </p>

          {/* Leaflet map */}
          {ipInfo?.loc && <IPMap lat={parseFloat(ipInfo.loc.split(',')[0])} lng={parseFloat(ipInfo.loc.split(',')[1])} ip={ipInfo.ip} />}
        </div>
      )}

      {/* History */}
      {history.length > 0 && (

        <div className='space-y-2'>
          <div className='flex justify-between items-center'>
            <h2 className='font-semibold'>Search History</h2>
            <Button variant='destructive' size='sm' onClick={handleDeleteSelected}>
              Delete Selected
            </Button>
          </div>
          <ul className='space-y-1'>
            {history.map((ip, idx) => (
              <li key={idx} className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    checked={selectedIPs.includes(ip)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedIPs((prev) => [...prev, ip]);
                      else setSelectedIPs((prev) => prev.filter((x) => x !== ip));
                    }}
                  />
                  <span className='cursor-pointer' onClick={() => handleClickHistory(ip)}>
                    {ip}
                  </span>
                </div>
                <Button size='sm' variant='outline' onClick={() => handleDeleteHistory(ip)}>
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
