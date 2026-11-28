import './portal.css';
import { Providers } from './providers';

export const metadata = {
  title: 'Portal de Comunicados - IFMS',
};

export default function PortalLayout({ children }) {
  return <Providers>{children}</Providers>;
}