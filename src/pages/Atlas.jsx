import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const width = 10000, height = 8300;
const nativeZoom = 5;
const factor = 2 ** nativeZoom;
const location = (x, y) => L.latLng(-y / factor, x / factor);
const bounds = L.latLngBounds(location(0, height), location(width, 0));
const places = [
  ['Winterfell', 1660, 2880, 'The seat of House Stark in the north.'],
  ['King’s Landing', 1920, 4640, 'The royal capital beside Blackwater Bay.'],
  ['Dragonstone', 2380, 4382, 'The Targaryens’ island stronghold off the eastern coast of Westeros.'],
  ['Riverrun', 1470, 4132, 'House Tully’s castle at the meeting of the Tumblestone and the Red Fork.'],
  ['Pyke', 1060, 4056, 'The Greyjoy stronghold in the Iron Islands.'],
  ['Casterly Rock', 1050, 4450, 'The Lannister seat above the western coast.'],
  ['Highgarden', 1150, 5077, 'House Tyrell’s seat on the Mander.'],
  ['Oldtown', 1050, 5379, 'The port of the Hightower and home of the Citadel.'],
  ['Braavos', 2870, 3678, 'A Free City of islands and canals across the narrow sea.'],
  ['Pentos', 2870, 4635, 'The western Essosi port where Daenerys’s story opens.'],
  ['Meereen', 5400, 5385, 'The city of pyramids on Slaver’s Bay where Daenerys rules.'],
  ['Asshai', 8690, 7431, 'The port at the far eastern approach to the Shadow Lands.']
];
export default function Atlas() {
  useDocumentTitle('World map');
  const element = useRef(null), mapRef = useRef(null);
  const [focus, setFocus] = useState('');
  useEffect(() => {
    const map = L.map(element.current, { crs:L.CRS.Simple, minZoom:-1, maxZoom:6,
      zoomSnap:0.25, zoomDelta:0.5, maxBounds:bounds.pad(0.4), maxBoundsViscosity:0.85,
      attributionControl:false });
    L.tileLayer(import.meta.env.BASE_URL + 'lore/map/{z}/{x}/{y}.webp', {
      tileSize:512, minZoom:-1, minNativeZoom:0, maxNativeZoom:nativeZoom, maxZoom:6,
      bounds, noWrap:true, keepBuffer:1
    }).addTo(map);
    map.fitBounds(bounds);
    mapRef.current=map;
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(element.current);
    return () => { observer.disconnect(); map.remove(); mapRef.current=null; };
  }, []);
  function select(value) {
    setFocus(value);
    const place = places.find(p => p[0] === value);
    if (place) mapRef.current?.setView(location(place[1],place[2]),4.5);
    else mapRef.current?.fitBounds(bounds);
  }
  return <div className="mx-auto max-w-6xl px-4 pt-8">
    <h1 className="text-4xl font-bold">Atlas of the Known World</h1>
    <div className="my-4 flex flex-wrap items-end gap-3">
      <label>Jump to a place
        <select className="mt-1 block rounded border border-line bg-paper px-3 py-2" value={focus} onChange={e=>select(e.target.value)}>
          <option value="">World overview</option>{places.map(([name])=><option key={name}>{name}</option>)}
        </select>
      </label>
      <button className="rounded border border-line px-3 py-2 hover:border-brass-light" onClick={()=>select('')}>Reset map</button>
    </div>
    <div className="atlas-map" role="region" aria-label="Interactive map of Westeros and Essos" ref={element} />
    <p className="mt-3" aria-live="polite">{places.find(p=>p[0]===focus)?.[3]}</p>
    <p className="mt-2 text-sm text-ash">Drag to move. Pinch, scroll or use the zoom buttons to inspect towns, roads and terrain. With the map focused, use the arrow keys to pan.</p>
    <a className="mt-3 inline-block text-sm text-ash underline" href="https://atlasoficeandfireblog.wordpress.com/2019/12/23/a-new-song-of-ice-and-fire-game-of-thrones-world-map/" target="_blank" rel="noreferrer">Map by Adam Whitehead · Atlas of Ice and Fire</a>
  </div>;
}
