import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Guilherme Silva — Desenvolvedor Back-end Java',
  description: 'Portfólio de Guilherme Silva, estudante de Análise e Desenvolvimento de Sistemas com foco em Back-end Java, Spring e APIs REST.',
  openGraph: { title: 'Guilherme Silva — Desenvolvedor Back-end Java', description: 'Projetos, estudos e trabalho com Java, Spring e APIs.', type: 'website', locale: 'pt_BR' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
