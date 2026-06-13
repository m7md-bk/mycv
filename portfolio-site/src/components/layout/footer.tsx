import Link from 'next/link';
import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';

const socialLinks = [
  { platform: 'github', url: 'https://github.com', icon: Github },
  { platform: 'linkedin', url: 'https://linkedin.com', icon: Linkedin },
  { platform: 'twitter', url: 'https://twitter.com', icon: Twitter },
  { platform: 'instagram', url: 'https://instagram.com', icon: Instagram },
];

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} جميع الحقوق محفوظة.
        </div>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Icon className="h-5 w-5" />
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
