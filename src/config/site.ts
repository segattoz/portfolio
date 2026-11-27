import { experience } from '@/data/experience';
export const site = {
  url:
    import.meta.env.VITE_SITE_URL || 'https://matheus-segatto-portfolio.felinebroth16.chatgpt.site',
  webhookUrl: import.meta.env.VITE_CONTACT_WEBHOOK_URL || '',
  navigation: [
    ['inicio', 'Início'],
    ['sobre', 'Sobre mim'],
    ['tecnologias', 'Stack'],
    ['projetos', 'Projetos'],
    ['playground', 'Playground'],
    ...(experience.length ? [['experiencia', 'Experiência']] : []),
    ['contato', 'Contato'],
  ],
};
