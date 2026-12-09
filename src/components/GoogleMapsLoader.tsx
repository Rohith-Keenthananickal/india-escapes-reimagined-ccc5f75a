import { useJsApiLoader, Libraries } from '@react-google-maps/api';

interface GoogleMapsLoaderProps {
  children: React.ReactNode;
}

const libraries: Libraries = ['places'];

/**
 * Loads the Google Maps Places script silently in the background without
 * blocking the UI or rendering a loading spinner.
 */
export const GoogleMapsLoader: React.FC<GoogleMapsLoaderProps> = ({ children }) => {
  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: googleMapsApiKey || '',
    libraries,
  });

  return <>{children}</>;
};
