import { Github, Linkedin, Mail } from 'lucide-react';
import { socialLinks } from '@/data/socialLinks';
import { profile } from '@/data/profile';
export function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.github && (
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub de Matheus Segatto"
        >
          <Github size={19} />
        </a>
      )}
      {socialLinks.linkedin && (
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn de Matheus Segatto"
        >
          <Linkedin size={19} />
        </a>
      )}
      {profile.email && (
        <a href={`mailto:${profile.email}`} aria-label="Enviar e-mail">
          <Mail size={19} />
        </a>
      )}
    </div>
  );
}
