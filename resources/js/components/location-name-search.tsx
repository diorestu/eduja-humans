import { Loader2, MapPin, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import type { GeocodeResult } from '@/lib/geocoding';
import { searchLocations } from '@/lib/geocoding';

type LocationNameSearchProps = {
    onSelect: (result: GeocodeResult) => void;
    placeholder?: string;
    className?: string;
};

export function LocationNameSearch({
    onSelect,
    placeholder = 'Cari nama tempat, gedung, kantor, atau toko...',
    className = '',
}: LocationNameSearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<GeocodeResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const requestIdRef = useRef(0);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                wrapperRef.current &&
                !wrapperRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const trimmed = query.trim();
        if (trimmed.length < 2) {
            setResults([]);
            setHasSearched(false);
            setIsSearching(false);
            return;
        }

        const requestId = requestIdRef.current + 1;
        requestIdRef.current = requestId;
        setIsSearching(true);

        const timer = window.setTimeout(async () => {
            try {
                const items = await searchLocations(trimmed, 6);
                if (requestIdRef.current !== requestId) {
                    return;
                }
                setResults(items);
                setHasSearched(true);
                setIsOpen(true);
            } finally {
                if (requestIdRef.current === requestId) {
                    setIsSearching(false);
                }
            }
        }, 350);

        return () => window.clearTimeout(timer);
    }, [query]);

    const handleChoose = (item: GeocodeResult) => {
        setQuery(item.placeName ?? item.displayName ?? '');
        setIsOpen(false);
        setResults([]);
        setHasSearched(false);
        onSelect(item);
    };

    const handleClear = () => {
        setQuery('');
        setResults([]);
        setIsOpen(false);
        setHasSearched(false);
    };

    return (
        <div ref={wrapperRef} className={`relative ${className}`}>
            <div className="relative">
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                    type="text"
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => {
                        if (results.length > 0 || hasSearched) {
                            setIsOpen(true);
                        }
                    }}
                    onKeyDown={async (event) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            event.stopPropagation();
                            const trimmed = query.trim();
                            if (trimmed.length < 2) {
                                return;
                            }
                            const requestId = requestIdRef.current + 1;
                            requestIdRef.current = requestId;
                            setIsSearching(true);
                            try {
                                const items = await searchLocations(trimmed, 6);
                                if (requestIdRef.current !== requestId) {
                                    return;
                                }
                                setResults(items);
                                setHasSearched(true);
                                setIsOpen(true);
                            } finally {
                                if (requestIdRef.current === requestId) {
                                    setIsSearching(false);
                                }
                            }
                            return;
                        }
                        if (event.key === 'Escape') {
                            setIsOpen(false);
                        }
                    }}
                    placeholder={placeholder}
                    className="pr-16 pl-9 text-sm"
                    aria-label="Cari nama lokasi"
                    aria-expanded={isOpen}
                    autoComplete="off"
                />
                <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
                    {isSearching ? (
                        <Loader2
                            aria-hidden="true"
                            className="size-4 animate-spin text-muted-foreground"
                        />
                    ) : null}
                    {query !== '' ? (
                        <button
                            type="button"
                            onClick={handleClear}
                            aria-label="Hapus pencarian lokasi"
                            className="inline-flex size-6 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    ) : null}
                </div>
            </div>

            {isOpen && (results.length > 0 || (hasSearched && !isSearching)) ? (
                <div className="absolute right-0 left-0 z-50 mt-1.5 max-h-60 overflow-y-auto rounded-lg border bg-popover p-1 shadow-md">
                    {results.length === 0 ? (
                        <p className="px-3 py-2.5 text-xs text-muted-foreground">
                            Lokasi tidak ditemukan. Coba kata kunci yang lebih
                            spesifik.
                        </p>
                    ) : (
                        <ul role="listbox" aria-label="Hasil pencarian lokasi">
                            {results.map((item, idx) => (
                                <li
                                    key={`${item.latitude}-${item.longitude}-${idx}`}
                                    role="option"
                                    aria-selected={false}
                                >
                                    <button
                                        type="button"
                                        onClick={() => handleChoose(item)}
                                        className="flex w-full items-start gap-2.5 rounded-md px-2.5 py-2 text-left text-xs transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:outline-none"
                                    >
                                        <MapPin
                                            aria-hidden="true"
                                            className="mt-0.5 size-3.5 shrink-0 text-primary"
                                        />
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-semibold text-foreground">
                                                {item.placeName ||
                                                    item.displayName ||
                                                    'Lokasi terpilih'}
                                            </span>
                                            {item.displayName &&
                                            item.displayName !==
                                                item.placeName ? (
                                                <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                                                    {item.displayName}
                                                </span>
                                            ) : null}
                                            <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground/80">
                                                {item.latitude.toFixed(6)},{' '}
                                                {item.longitude.toFixed(6)}
                                            </span>
                                        </span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            ) : null}
        </div>
    );
}
