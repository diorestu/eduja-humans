export type GeocodeResult = {
    latitude: number;
    longitude: number;
    displayName?: string;
    placeName?: string;
    placeType?: string;
};

export async function searchLocations(
    queryInput: string,
    limit = 5,
): Promise<GeocodeResult[]> {
    const query = queryInput.trim();
    if (query.length < 2) {
        return [];
    }

    const mapboxToken = (
        import.meta.env.VITE_MAPBOX_ACCESS_TOKEN as string | undefined
    )?.trim();

    if (mapboxToken) {
        const fetchMapbox = async (typesParam: string): Promise<GeocodeResult[]> => {
            try {
                const res = await fetch(
                    `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                        query,
                    )}.json?access_token=${mapboxToken}&limit=${limit}&language=id&country=id${typesParam}`,
                    {
                        headers: {
                            Accept: 'application/json',
                        },
                    },
                );

                if (!res.ok) {
                    return [];
                }

                const data = (await res.json()) as {
                    features?: Array<{
                        text?: string;
                        center: [number, number];
                        place_name?: string;
                        place_type?: string[];
                    }>;
                };

                return (data.features ?? [])
                    .map((feature): GeocodeResult | null => {
                        const [lng, lat] = feature.center ?? [];
                        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                            return null;
                        }
                        return {
                            latitude: lat,
                            longitude: lng,
                            placeName: feature.text,
                            displayName: feature.place_name,
                            placeType: feature.place_type?.[0],
                        };
                    })
                    .filter((item): item is GeocodeResult => item !== null);
            } catch (error) {
                console.warn(
                    'Mapbox location search failed, trying fallback...',
                    error,
                );
                return [];
            }
        };

        // Prioritize real places/venues (POI) and street addresses over broad regions.
        const poiResults = await fetchMapbox('&types=poi,address');
        if (poiResults.length > 0) {
            return poiResults;
        }

        const broadResults = await fetchMapbox('');
        if (broadResults.length > 0) {
            return broadResults;
        }
    }

    try {
        const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
                query,
            )}&limit=${limit}&countrycodes=id&namedetails=1&addressdetails=1`,
            {
                headers: {
                    Accept: 'application/json',
                },
            },
        );

        if (res.ok) {
            const data = (await res.json()) as Array<{
                lat: string;
                lon: string;
                name?: string;
                display_name?: string;
                class?: string;
                type?: string;
            }>;

            if (Array.isArray(data)) {
                return data
                    .map((item): GeocodeResult | null => {
                        const lat = parseFloat(item.lat);
                        const lon = parseFloat(item.lon);
                        if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
                            return null;
                        }
                        return {
                            latitude: lat,
                            longitude: lon,
                            placeName:
                                item.name ||
                                item.display_name?.split(',')[0]?.trim(),
                            displayName: item.display_name,
                            placeType: item.type || item.class,
                        };
                    })
                    .filter((item): item is GeocodeResult => item !== null);
            }
        }
    } catch (error) {
        console.warn('Nominatim location search failed:', error);
    }

    return [];
}

/**
 * Forward geocodes an address string using Mapbox Geocoding API if token is configured,
 * with fallback to Nominatim (OpenStreetMap).
 */
export async function geocodeAddress(
    address: string,
): Promise<GeocodeResult | null> {
    const query = address.trim();
    if (!query) {
        return null;
    }

    const mapboxToken = (import.meta.env.VITE_MAPBOX_ACCESS_TOKEN as string | undefined)?.trim();
    if (mapboxToken) {
        try {
            const res = await fetch(
                `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
                    query,
                )}.json?access_token=${mapboxToken}&limit=1`,
                {
                    headers: {
                        Accept: 'application/json',
                    },
                },
            );

            if (res.ok) {
                const data = (await res.json()) as {
                    features?: Array<{
                        center: [number, number];
                        place_name?: string;
                    }>;
                };

                if (data.features && data.features.length > 0) {
                    const [lng, lat] = data.features[0].center;
                    if (Number.isFinite(lat) && Number.isFinite(lng)) {
                        return {
                            latitude: lat,
                            longitude: lng,
                            displayName: data.features[0].place_name,
                        };
                    }
                }
            }
        } catch (error) {
            console.warn('Mapbox forward geocoding failed, trying fallback...', error);
        }
    }

    try {
        const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
                query,
            )}&limit=1`,
            {
                headers: {
                    Accept: 'application/json',
                },
            },
        );

        if (res.ok) {
            const data = (await res.json()) as Array<{
                lat: string;
                lon: string;
                display_name?: string;
            }>;

            if (Array.isArray(data) && data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lon = parseFloat(data[0].lon);

                if (Number.isFinite(lat) && Number.isFinite(lon)) {
                    return {
                        latitude: lat,
                        longitude: lon,
                        displayName: data[0].display_name,
                    };
                }
            }
        }
    } catch (error) {
        console.warn('Nominatim forward geocoding failed:', error);
    }

    return null;
}
