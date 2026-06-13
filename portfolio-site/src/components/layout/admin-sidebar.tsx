'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderKanban,
  Award,
  Dumbbell,
  Briefcase,
  GraduationCap,
  Mail,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { signOut } from 'next-auth/react';

const adminNavItems = [
  { href: '/admin', label: 'لوحة التحكم', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'المشاريع', icon: FolderKanban },
  { href: '/admin/certificates', label: 'الشهادات', icon: Award },
  { href: '/admin/skills', label: 'المهارات', icon: Dumbbell },
  { href: '/admin/experience', label: 'الخبرات', icon: Briefcase },
  { href: '/admin/education', label: 'التعليم', icon: GraduationCap },
  { href: '/admin/messages', label: 'الرسائل', icon: Mail },
  { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-muted/40 min-h-screen p-4">
      <div className="mb-6">
        <Link href="/admin" className="text-lg font-bold">
          لوحة التحكم
        </Link>
      </div>

      <nav className="flex flex-col gap-2">
        {adminNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => signOut({ callbackUrl: '/' })}
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </Button>
      </div>
    </aside>
  );
}
