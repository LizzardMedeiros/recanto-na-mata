import { useEffect, useState } from "react";
import { site, getWhatsAppUrl } from "./config/site";
import { accommodations } from "./data/accommodations";
import { faqs } from "./data/faq";
import { Bird, BirdLogo } from "./components/Bird";

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.3" /><line x1="17.3" y1="6.7" x2="17.31" y2="6.7" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

const navItems = [
  { label: "A pousada", href: "#sobre" },
  { label: "Acomodações", href: "#acomodacoes" },
  { label: "Comodidades", href: "#comodidades" },
  { label: "Galeria", href: "#galeria" },
  { label: "Localização", href: "#localizacao" },
  { label: "Dúvidas", href: "#faq" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lightbox]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a className="brand" href="#inicio" aria-label="Pousada Recanto na Mata - início">
            <span className="brand-mark" aria-hidden="true">
              <BirdLogo />
            </span>
            <span className="brand-name">
              <span className="brand-name-main">Recanto na Mata</span>
              <span className="brand-name-sub">Pousada · Costa Dourada</span>
            </span>
          </a>

          <button className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="nav-principal" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          <nav id="nav-principal" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.href}><a className="nav-link" href={item.href} onClick={closeMenu}>{item.label}</a></li>
              ))}
            </ul>
            <a className="nav-instagram" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.contact.instagramHandle}`} onClick={closeMenu}>
              <InstagramIcon size={22} /> <span className="nav-instagram-text">{site.contact.instagramHandle}</span>
            </a>
            <a className="btn btn-primary btn-sm nav-cta" href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <WhatsAppIcon size={18} /> Consultar disponibilidade
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="hero-media" aria-hidden="true">
            <img src="/images/hero.jpg" alt="" width="1600" height="1067" fetchPriority="high" decoding="async" />
            <div className="hero-overlay" />
          </div>
          <div className="container hero-content">
            <p className="hero-eyebrow">Costa Dourada · Mucuri · Bahia</p>
            <h1 className="hero-title">
              <span className="hero-title-top">Pousada</span>
              Recanto na <span className="hero-perch">Mata<Bird kind="cantor" /></span>
            </h1>
            <p className="hero-tagline">Seu refúgio de tranquilidade em Costa Dourada, pertinho do mar.</p>
            <p className="hero-sub">Conforto, natureza e momentos especiais para aproveitar o melhor do litoral de Mucuri, na Bahia.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Consultar disponibilidade
              </a>
              <a className="btn btn-light hero-btn-secondary" href="#acomodacoes">Conheça as acomodações</a>
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section className="section section-alt" id="sobre">
          <div className="container about-grid">
            <div className="about-media">
              <img src="/images/pousada-recanto-na-mata-area-verde.jpg" alt="Área verde e jardim da Pousada Recanto na Mata em Costa Dourada" loading="lazy" width="800" height="1067" />
            </div>
            <div className="about-content">
              <p className="section-kicker">A pousada</p>
              <h2 className="section-title">Natureza, conforto e tranquilidade</h2>
              <p className="about-text">
                A Pousada Recanto na Mata é um espaço de descanso em Costa Dourada, Mucuri, Bahia.
                Oferecemos diferentes opções de hospedagem para quem deseja aproveitar a região com
                conforto e tranquilidade: suítes e um chalé equipado para proporcionar uma estadia
                independente.
              </p>
              <p className="about-text">
                Aqui, o ritmo é mais calmo. Um lugar para descansar, estar perto da natureza e
                aproveitar a praia com a sensação de estar em casa.
              </p>
              <ul className="about-highlights">
                <li><span className="about-highlight-icon" aria-hidden="true">🌿</span><span>Integrada à natureza, em meio a jardins e Mata Atlântica</span></li>
                <li><span className="about-highlight-icon" aria-hidden="true">🌊</span><span>Em Costa Dourada, pertinho do mar</span></li>
                <li><span className="about-highlight-icon" aria-hidden="true">🏡</span><span>Suítes para casais e famílias, e um chalé completo para grupos</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* ACOMODAÇÕES */}
        <section className="section" id="acomodacoes">
          <div className="container">
            <div className="section-head section-head-center">
              <p className="section-kicker">Acomodações</p>
              <h2 className="section-title">Um espaço pensado para o seu descanso</h2>
              <p className="section-lead">Escolha a opção ideal para a sua estadia: conforto nas suítes ou independência no chalé.</p>
            </div>

            <div className="accom-list">
              {accommodations.map((a, idx) => (
                <article className={`accom-card ${idx % 2 === 1 ? "is-reverse" : ""}`} id={a.id} key={a.id}>
                  <div className="accom-media">
                    <button className="accom-media-btn" onClick={() => setLightbox(a.images[0])} aria-label={`Ampliar foto: ${a.images[0].alt}`}>
                      <img src={a.images[0].src} alt={a.images[0].alt} loading="lazy" width="800" height="600" />
                    </button>
                    <div className="accom-thumbs">
                      {a.images.slice(1, 4).map((img) => (
                        <button className="accom-thumb" key={img.src} onClick={() => setLightbox(img)} aria-label={`Ampliar foto: ${img.alt}`}>
                          <img src={img.src} alt={img.alt} loading="lazy" width="300" height="225" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="accom-body">
                    <p className="accom-label">Acomodação</p>
                    <h3 className="accom-title">{a.name}</h3>
                    <p className="accom-desc">{a.description}</p>
                    <dl className="accom-meta">
                      <div><dt>Capacidade</dt><dd>{a.capacity}</dd></div>
                      <div><dt>Camas</dt><dd>{a.beds}</dd></div>
                      {a.size && <div><dt>Dimensões</dt><dd>{a.size}</dd></div>}
                    </dl>
                    <ul className="accom-amenities">
                      {a.amenities.map((am) => (
                        <li key={am} className="amenity-tag">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                          {am}
                        </li>
                      ))}
                    </ul>
                    {a.note && <p className="accom-note">{a.note}</p>}
                    <a className="btn btn-primary" href={getWhatsAppUrl(a.ctaContext)} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon size={18} /> Consultar {a.name.toLowerCase()}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* COMODIDADES */}
        <section className="section section-alt" id="comodidades">
          <div className="container">
            <div className="section-head section-head-center">
              <p className="section-kicker">Comodidades</p>
              <h2 className="section-title">Tudo para uma estadia tranquila</h2>
              <p className="section-lead">Conforto e praticidade em meio à natureza de Costa Dourada.</p>
            </div>
            <div className="amenities-grid">
              {[
                { icon: "❄️", title: "Ar-condicionado", desc: "Presente nas suítes e no chalé." },
                { icon: "📶", title: "Wi-Fi", desc: "Internet disponível nas acomodações." },
                { icon: "🅿️", title: "Estacionamento", desc: "Estacionamento para hóspedes." },
                { icon: "☕", title: "Café da manhã", desc: "Exclusivo para hóspedes das suítes." },
                { icon: "📺", title: "TV e frigobar", desc: "Disponíveis nas suítes e no chalé." },
                { icon: "🌳", title: "Jardins e natureza", desc: "Ambiente com jardins e Mata Atlântica." },
              ].map((item) => (
                <div className="amenity-card" key={item.title}>
                  <span className="amenity-icon" aria-hidden="true">{item.icon}</span>
                  <h3 className="amenity-title">{item.title}</h3>
                  <p className="amenity-desc">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="amenities-note">
              <strong>Importante:</strong> a Pousada Recanto na Mata não aceita animais de estimação.
            </p>
          </div>
        </section>

        {/* GALERIA */}
        <section className="section" id="galeria">
          <div className="container">
            <div className="section-head section-head-center">
              <p className="section-kicker">Galeria</p>
              <h2 className="section-title"><span className="gallery-perch">Conheça<Bird kind="pousado" /></span> o Recanto na Mata</h2>
              <p className="section-lead">Conheça a pousada, as suítes e o chalé. Fotos com tratamento digital.</p>
            </div>
            <div className="gallery-grid">
              {[
                { src: "/images/pousada-recanto-na-mata-fachada-jardim.jpg", alt: "Fachada e jardim da Pousada Recanto na Mata", featured: true },
                { src: "/images/suite-recanto-na-mata-quarto.jpg", alt: "Quarto de suíte na Pousada Recanto na Mata" },
                { src: "/images/chale-recanto-na-mata-area-churrasco.jpg", alt: "Área de churrasco do chalé da Pousada Recanto na Mata" },
                { src: "/images/chale-recanto-na-mata-banheiro.jpg", alt: "Banheiro do chalé da Pousada Recanto na Mata" },
                { src: "/images/pousada-recanto-na-mata-area-verde.jpg", alt: "Área verde da Pousada Recanto na Mata" },
                { src: "/images/suite-recanto-na-mata-entrada.jpg", alt: "Entrada das suítes da Pousada Recanto na Mata, com varanda e rede" },
                { src: "/images/chale-recanto-na-mata-quarto.jpg", alt: "Quarto do chalé da Pousada Recanto na Mata, com cama de casal e beliche" },
                { src: "/images/suite-recanto-na-mata-cama.jpg", alt: "Cama de suíte na Pousada Recanto na Mata" },
              ].map((img) => (
                <button
                  key={img.src}
                  className={`gallery-item ${img.featured ? "is-featured" : ""}`}
                  onClick={() => setLightbox(img)}
                  aria-label={`Ampliar foto: ${img.alt}`}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" width={img.featured ? 1200 : 600} height={img.featured ? 800 : 450} />
                  <span className="gallery-zoom" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                  </span>
                </button>
              ))}
            </div>
            <div className="gallery-more">
              <a className="btn btn-outline" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Siga a pousada no Instagram
              </a>
            </div>
          </div>
        </section>

        {/* LOCALIZAÇÃO */}
        <section className="section section-alt" id="localizacao">
          <div className="container location-grid">
            <div className="location-content">
              <p className="section-kicker">Localização</p>
              <h2 className="section-title">Em Costa Dourada, pertinho do mar</h2>
              <p className="section-lead">Estamos em Costa Dourada, no município de Mucuri, no sul da Bahia — um destino tranquilo para quem busca descanso perto da praia.</p>
              <address className="location-address">
                <strong>{site.name}</strong><br />
                {site.location.street}<br />
                {site.location.district}, {site.location.city} - {site.location.stateCode}<br />
                CEP {site.location.postalCode} · {site.location.country}
              </address>
              <div className="location-actions">
                <a className="btn btn-primary" href={site.location.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  Como chegar
                </a>
                <a className="btn btn-outline" href={getWhatsAppUrl("localizacao")} target="_blank" rel="noopener noreferrer">
                  Tirar dúvidas no WhatsApp
                </a>
              </div>
            </div>
            <div className="location-map">
              <iframe
                title="Mapa da localização da Pousada Recanto na Mata em Costa Dourada, Mucuri - BA"
                src={site.location.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq">
          <div className="container faq-layout">
            <div className="faq-head">
              <p className="section-kicker">Dúvidas frequentes</p>
              <h2 className="section-title">Informações para sua estadia</h2>
              <p className="section-lead">Respostas para as perguntas mais comuns. Se precisar de mais detalhes, fale conosco pelo WhatsApp.</p>
              <a className="btn btn-outline" href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Falar no WhatsApp
              </a>
            </div>
            <div className="faq-list">
              <Bird kind="cantor" className="bird-faq" />
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.question}>
                  <summary className="faq-question">
                    <span>{faq.question}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
                    </span>
                  </summary>
                  <div className="faq-answer"><p>{faq.answer}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="cta-final">
          <div className="cta-final-media" aria-hidden="true">
            <img src="/images/hero.jpg" alt="" loading="lazy" width="1600" height="900" />
            <div className="cta-final-overlay" />
          </div>
          <div className="container cta-final-bird"><Bird kind="beija-flor" /></div>
          <div className="container cta-final-content">
            <p className="section-kicker" style={{ color: "#f0d9c9" }}>Reserve sua estadia</p>
            <h2 className="cta-final-title">Seu próximo descanso pode começar aqui.</h2>
            <p className="cta-final-text">Entre em contato e consulte disponibilidade e tarifas para sua estadia em Costa Dourada.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Conversar pelo WhatsApp
              </a>
              <a className="btn btn-light hero-btn-secondary" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon /> Ver no Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <span className="footer-mark" aria-hidden="true"><BirdLogo /></span>
            <p className="footer-name">{site.name}</p>
            <p className="footer-tagline">Seu refúgio de tranquilidade em Costa Dourada, pertinho do mar.</p>
            <p className="footer-address">
              {site.location.district}, {site.location.city} - {site.location.stateCode}<br />{site.location.country}
            </p>
            <a className="footer-instagram" href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.contact.instagramHandle}
            </a>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Navegação</p>
            <ul className="footer-links">
              {navItems.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">Contato</p>
            <ul className="footer-links">
              <li><a href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer">WhatsApp: {site.contact.whatsappDisplay}</a></li>
              <li><a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram: {site.contact.instagramHandle}</a></li>
              <li><a href={site.location.mapsUrl} target="_blank" rel="noopener noreferrer">Como chegar</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p className="footer-note">Costa Dourada · Mucuri · Bahia</p>
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a className="whatsapp-float" href={getWhatsAppUrl("geral")} target="_blank" rel="noopener noreferrer" aria-label="Consultar disponibilidade pelo WhatsApp">
        <WhatsAppIcon size={28} />
      </a>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Imagem ampliada" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Fechar imagem" onClick={() => setLightbox(null)}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} />
            <figcaption>{lightbox.alt}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
