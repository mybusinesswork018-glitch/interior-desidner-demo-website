import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO, UI_COPY } from '../data/siteContent';
import type { Language } from '../types/content';

interface StudioMapProps {
  lang: Language;
  quotaExceeded: boolean;
}

const STUDIO_TEXT_QUERY =
  'Naroda Business Point, Nava Naroda, Ahmedabad, Gujarat 382330, India';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedStudioPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

const StudioLocationLocator: React.FC<{
  lang: Language;
  onResolve: (place: ResolvedStudioPlace) => void;
}> = ({ lang, onResolve }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const hasAttemptedRef = useRef(false);
  const onResolveRef = useRef(onResolve);

  useEffect(() => {
    onResolveRef.current = onResolve;
  }, [onResolve]);

  useEffect(() => {
    if (!map || !placesLib || hasAttemptedRef.current) return;
    hasAttemptedRef.current = true;

    let cancelled = false;

    const locateStudio = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: STUDIO_TEXT_QUERY,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          language: lang === 'gu' ? 'gu' : lang === 'hi' ? 'hi' : 'en',
          region: 'in',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          const lat =
            typeof match.location.lat === 'function'
              ? match.location.lat()
              : (match.location as unknown as { lat: number }).lat;
          const lng =
            typeof match.location.lng === 'function'
              ? match.location.lng()
              : (match.location as unknown as { lng: number }).lng;

          const literal = { lat, lng };
          if (match.viewport) {
            map.fitBounds(match.viewport);
            map.setZoom(16);
          } else {
            map.setCenter(literal);
            map.setZoom(16);
          }

          onResolveRef.current({
            location: literal,
            displayName: BUSINESS_INFO.name,
            formattedAddress: match.formattedAddress ?? BUSINESS_INFO.address.en,
          });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        // Halt without retrying on error
      }
    };

    void locateStudio();

    return () => {
      cancelled = true;
    };
  }, [map, placesLib, lang]);

  return null;
};

const StudioMapInner: React.FC<{ lang: Language; quotaExceeded: boolean }> = ({
  lang,
  quotaExceeded,
}) => {
  const status = useApiLoadingStatus();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedStudioPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  if (
    quotaExceeded ||
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-[#1E1D1B]/12 bg-[#EFE8DC]/60 p-6 text-center sm:h-[350px]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8965A]/45 bg-[#FAF7F2] text-[#93743F]">
          <MapPin className="h-5 w-5" />
        </div>
        <h4 className="mt-4 font-serif text-xl font-medium text-[#1E1D1B]">
          {BUSINESS_INFO.name}
        </h4>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#4C4740]">
          {BUSINESS_INFO.address[lang]}
        </p>
        <a
          href={BUSINESS_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1E1D1B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#93743F]"
        >
          <span>{UI_COPY.contact.mapCard.directionsBtn[lang]}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-xl border border-[#1E1D1B]/12 bg-[#EFE8DC] sm:h-[350px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: 22.2587, lng: 71.1924 }}
        defaultZoom={7}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <StudioLocationLocator lang={lang} onResolve={setResolvedPlace} />

        {resolvedPlace && (
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={BUSINESS_INFO.name}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#1E1D1B"
              borderColor="#B8965A"
              glyphColor="#FAF7F2"
              scale={1.15}
            />
          </AdvancedMarker>
        )}

        {resolvedPlace && marker && infoOpen && (
          <InfoWindow
            anchor={marker}
            maxWidth={240}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1E1D1B]">
              <p className="font-serif text-base font-semibold">{BUSINESS_INFO.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4C4740]">
                {resolvedPlace.formattedAddress}
              </p>
              <a
                href={BUSINESS_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#93743F] underline"
              >
                <span>{UI_COPY.contact.mapCard.directionsBtn[lang]}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const StudioMap: React.FC<StudioMapProps> = ({ lang, quotaExceeded }) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!apiKey) {
    return (
      <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-[#1E1D1B]/12 bg-[#EFE8DC]/60 p-6 text-center sm:h-[350px]">
        <MapPin className="h-6 w-6 text-[#93743F]" />
        <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#4C4740]">
          {BUSINESS_INFO.address[lang]}
        </p>
        <a
          href={BUSINESS_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1E1D1B] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#93743F]"
        >
          <span>{UI_COPY.contact.mapCard.directionsBtn[lang]}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div ref={hostRef} className="min-h-[320px] sm:min-h-[350px]">
      {shouldLoadMap ? (
        <APIProvider
          apiKey={apiKey}
          language={lang === 'gu' ? 'gu' : lang === 'hi' ? 'hi' : 'en'}
          region="IN"
          libraries={['places', 'marker']}
        >
          <StudioMapInner lang={lang} quotaExceeded={quotaExceeded} />
        </APIProvider>
      ) : (
        <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-[#1E1D1B]/12 bg-[#EFE8DC]/60 p-6 text-center sm:h-[350px]">
          <MapPin className="h-6 w-6 text-[#B8965A]" />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#4C4740]">
            {BUSINESS_INFO.address[lang]}
          </p>
        </div>
      )}
    </div>
  );
};
