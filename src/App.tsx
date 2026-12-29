import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AppRoutes } from './router';
import CustomCursor from './components/base/CustomCursor';
import SeoSync from './components/feature/SeoSync';
import './i18n';

const KWETU_FAVICON = '/media/photos/kwetu-connect-logo-best-size-for-favicon-ilrvqn.webp';
const CROP_FAVICON = '/media/photos/artboard-3-copy-2-2x-nxsxcz.webp';

function FaviconUpdater() {
  const location = useLocation();
  useEffect(() => {
    const link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    const isCrop = location.pathname.startsWith('/crop2026');
    const newHref = isCrop ? CROP_FAVICON : KWETU_FAVICON;
    if (link) {
      link.href = newHref;
      link.type = isCrop ? 'image/png' : 'image/jpeg';
    }
  }, [location.pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <SeoSync />
      <FaviconUpdater />
      <CustomCursor />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;