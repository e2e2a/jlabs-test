'use client';
import dynamic from 'next/dynamic';

interface IPMapProps {
  lat: number;
  lng: number;
  ip: string;
}

const Map = dynamic(() => import('./ip-map-leaflet'), { ssr: false });

export default function IPMap(props: IPMapProps) {
  return <Map {...props} />;
}
