import { Link } from 'react-router-dom';
import '../../styles/Button.css';

export default function Button({ to, href, variant = 'primary', children, external = false }) {
  const className = `button button-${variant}`;
  if (href) return <a className={className} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}</a>;
  return <Link className={className} to={to}>{children}</Link>;
}
