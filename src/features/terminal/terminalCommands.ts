import { profile } from '@/data/profile';
import { skills } from '@/data/skills';
import { projects } from '@/data/projects';
import { experience } from '@/data/experience';
import { socialLinks } from '@/data/socialLinks';
export const terminalCommandNames = [
  'help',
  'whoami',
  'skills',
  'projects',
  'experience',
  'contact',
  'clear',
] as const;
export function executeTerminalCommand(input: string): string {
  const command = input.trim().toLowerCase();
  switch (command) {
    case 'help':
      return (
        'Comandos disponíveis:\n' +
        terminalCommandNames.join('  ·  ') +
        '\n\n↑ / ↓ histórico · Tab autocompleta · Esc fecha\nEste terminal consulta apenas o conteúdo público do portfólio.'
      );
    case 'whoami':
      return profile.name + '\n' + profile.role + ' / AI & Automation\n\n' + profile.introduction;
    case 'skills':
      return skills.map((group) => group.name + '\n' + group.items.join(' · ')).join('\n\n');
    case 'projects':
      return projects
        .map((project) => project.name + '\n' + project.summary + '\n/projetos/' + project.slug)
        .join('\n\n');
    case 'experience':
      return experience.length
        ? experience
            .map(
              (item) =>
                item.company +
                ' / ' +
                item.role +
                ' / ' +
                item.period +
                '\n' +
                item.responsibilities.join('\n'),
            )
            .join('\n\n')
        : 'Vínculos e períodos profissionais ainda não cadastrados.\nUse projects para conhecer as contribuições técnicas documentadas.';
    case 'contact':
      return [
        'E-mail: ' + profile.email,
        'GitHub: ' + socialLinks.github,
        'LinkedIn: ' + socialLinks.linkedin,
        'WhatsApp: https://wa.me/' + profile.whatsapp,
      ].join('\n');
    case 'clear':
      return '';
    default:
      return (
        'Comando não encontrado: ' + input + '\nDigite help para consultar os comandos disponíveis.'
      );
  }
}
