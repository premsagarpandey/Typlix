import { Routes, Route } from 'react-router-dom';
import Home from '../../pages/Home';
import Game from '../../pages/Game';
import Stats from '../../pages/Stats';
import AboutDeveloper from '../../pages/AboutDeveloper';
import PrivacyPolicy from '../../pages/PrivacyPolicy';
import TermsOfService from '../../pages/TermsOfService';
import CookiesPolicy from '../../pages/CookiesPolicy';
import RefundPolicy from '../../pages/RefundPolicy';
import NotFound from '../../pages/NotFound';

export default function SsrRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game" element={<Game />} />
      <Route path="/stats" element={<Stats />} />
      <Route path="/about" element={<AboutDeveloper />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/cookies" element={<CookiesPolicy />} />
      <Route path="/refund" element={<RefundPolicy />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
