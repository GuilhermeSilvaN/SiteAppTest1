'use client';

import { useState } from 'react';

const github = 'https://github.com/GuilhermeSilvaN';
const projects = [
  { n: '01', title: 'Agencia_Bancaria', description: 'Sistema bancário em Java com operações pelo terminal e persistência de dados em MySQL.', tech: ['Java', 'MySQL', 'JDBC'], href: `${github}/Agencia_Bancaria`, mark: '01 / FINANCEIRO' },
  { n: '02', title: 'user_API', description: 'API de usuários com métodos HTTP e estrutura em camadas para lidar com as requisições.', tech: ['Java', 'Spring Boot', 'JPA', 'H2'], href: `${github}/user_API`, mark: '02 / API REST' },
  { n: '03', title: 'CadastroFuncionarios', description: 'API para cadastro, atualização e remoção de funcionários, acompanhada de uma interface em React.', tech: ['Java', 'React'], href: `${github}/CadastroFuncionarios`, mark: '03 / WEB APP' },
  { n: '04', title: 'Login', description: 'Projeto voltado à autenticação e ao registro de novos usuários.', tech: ['Java'], href: `${github}/Login`, mark: '04 / AUTENTICAÇÃO' },
  { n: '05', title: 'Croche-atelie', description: 'Página de produtos de crochê com pedidos direcionados pelo WhatsApp.', tech: ['JavaScript'], href: `${github}/Croche-atelie`, mark: '05 / E-COMMERCE' },
];
const techGroups = [
  { title: 'Back-end', items: ['Java', 'Spring Boot', 'Spring Web', 'JPA'] },
  { title: 'Dados & APIs', items: ['SQL', 'MySQL', 'H2', 'APIs REST', 'HTTP'] },
  { title: 'Interface', items: ['React', 'JavaScript'] },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [['Início', '#inicio'], ['Projetos', '#projetos'], ['Sobre', '#sobre'], ['Contato', '#contato']];
  return <main>
    <header className="topbar">
      <a className="wordmark" href="#inicio" aria-label="Guilherme Silva, início">G<span>.</span>S</a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegação principal">
        {navItems.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><small>0{i + 1}</small>{label}</a>)}
      </nav>
      <a className="header-link" href={github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
    </header>

    <section className="hero section-wrap" id="inicio">
      <div className="hero-meta"><span><i className="status-dot" /> Aberto a oportunidades</span><span>GOIÂNIA, BRASIL · 2026</span></div>
      <p className="eyebrow">DESENVOLVIMENTO DE SOFTWARE <span>—</span> BACK-END</p>
      <h1>Construindo<br />o que <em>resolve.</em></h1>
      <div className="hero-bottom">
        <div><p className="role">Desenvolvedor Back-end Java</p><p className="hero-copy">Transformo problemas em soluções simples, APIs confiáveis e sistemas bem estruturados.</p></div>
        <p className="hero-study">Estudante de Análise e Desenvolvimento de Sistemas, aprofundando conhecimentos em Java, Spring Boot, APIs REST, bancos de dados e autenticação.</p>
      </div>
      <div className="hero-actions"><a className="button button-primary" href="#projetos">Ver projetos <Arrow /></a><a className="button button-quiet" href="#contato">Entrar em contato <Arrow diagonal /></a></div>
      <div className="hero-index"><span>PORTFÓLIO PESSOAL</span><span>01 — 05</span></div>
    </section>

    <section className="projects section-wrap" id="projetos">
      <div className="section-heading"><p className="eyebrow"><span>01</span> / TRABALHOS SELECIONADOS</p><h2>Projetos<span className="lime">.</span></h2><p className="section-intro">Pequenas soluções, construídas para aprender fazendo.</p></div>
      <div className="project-list">{projects.map((project) => <article className="project-row" key={project.n}>
        <span className="project-number">{project.n}</span><div className="project-main"><div className="project-label">{project.mark}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Ver repositório ${project.title} no GitHub`}>VER REPOSITÓRIO <Arrow diagonal /></a>
      </article>)}</div>
    </section>

    <section className="about section-wrap" id="sobre">
      <div className="section-heading"><p className="eyebrow"><span>02</span> / SOBRE</p><h2>Curiosidade<br />com <em>método.</em></h2></div>
      <div className="about-content"><p className="about-lead">Sou Guilherme, estudante de Análise e Desenvolvimento de Sistemas e desenvolvedor com foco em Back-end Java.</p><p>Gosto de transformar problemas em soluções através da programação. Tenho construído projetos com APIs REST e sigo aprofundando meus conhecimentos em Java, Spring Boot, bancos de dados e autenticação.</p><p>Aprender continuamente e escrever código claro fazem parte do jeito que quero construir software útil.</p><a className="text-link" href={github} target="_blank" rel="noreferrer">Acompanhe meu trabalho no GitHub <Arrow diagonal /></a></div>
    </section>

    <section className="toolkit section-wrap"><div className="section-heading"><p className="eyebrow"><span>03</span> / FERRAMENTAS</p><h2>Stack em<br />construção<span className="lime">.</span></h2></div><div className="toolkit-groups">{techGroups.map((group) => <div className="toolkit-group" key={group.title}><h3>{group.title}</h3><div className="toolkit-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></section>

    <section className="contact section-wrap" id="contato"><div className="contact-top"><p className="eyebrow"><span>04</span> / CONTATO</p><span className="status-copy"><i className="status-dot" /> Aberto a conversas sobre oportunidades</span></div><h2>Vamos construir<br />algo <em>útil.</em></h2><div className="contact-bottom"><p>Se você está montando um time ou quer conversar sobre desenvolvimento, pode me encontrar por aqui.</p><div className="contact-links"><a href="mailto:guilhermesilvaalvescardoso@email.com"><span>E-MAIL</span>guilhermesilvaalvescardoso@email.com <Arrow diagonal /></a><a href="https://www.linkedin.com/in/guilherme-silva-0335ab29b" target="_blank" rel="noreferrer"><span>LINKEDIN</span>Guilherme Silva <Arrow diagonal /></a><a href={github} target="_blank" rel="noreferrer"><span>GITHUB</span>GuilhermeSilvaN <Arrow diagonal /></a></div></div></section>

    <footer className="footer"><a className="footer-name" href="#inicio">Guilherme Silva<span>.</span></a><p>Software útil começa com uma boa pergunta.</p><div className="footer-links"><a href={github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="https://www.linkedin.com/in/guilherme-silva-0335ab29b" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div><span className="copyright">© {new Date().getFullYear()} · FEITO COM INTENÇÃO</span></footer>
  </main>;
}
