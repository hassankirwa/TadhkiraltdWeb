import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Logo from './Logo.jsx'
import { company } from '../data/site.js'
import { products, services } from '../data/products.js'
import useGoTo from '../lib/useGoTo.js'

export default function Footer() {
  const goTo = useGoTo()
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <Logo size={26} />
              <p className="footer__about">ERP, software, AI and government revenue systems for organisations across Africa and the Middle East. Headquartered in Nairobi.</p>
            </div>
            <div>
              <h4>Products</h4>
              <ul>{products.map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>)}</ul>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                {services.map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>)}
                <li><button onClick={() => goTo('process')}>How we work</button></li>
                <li><button onClick={() => goTo('team')}>Leadership</button></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href={company.phoneHref}>{company.phone}</a></li>
                <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
                {company.offices.map((o) => (
                  <li key={o.city}><span style={{ color: 'var(--muted)', fontSize: 14, display: 'block', lineHeight: 1.5 }}><strong style={{ color: 'var(--text)', fontWeight: 600 }}>{o.city}</strong> · {o.address}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span>
            <span>Directors: Issa Ahmed · Hassan Kirwa</span>
          </div>
        </div>
      </footer>
      <a className="wa" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat with Tadhkira on WhatsApp">
        <MessageCircle size={28} />
      </a>
    </>
  )
}
