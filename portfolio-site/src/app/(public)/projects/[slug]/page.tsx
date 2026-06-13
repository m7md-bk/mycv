import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Github, ExternalLink, ArrowLeft, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
    include: { images: true },
  });

  if (!project) {
    return {
      title: 'المشروع غير موجود',
    };
  }

  return {
    title: `${project.title} | ملفي الشخصي`,
    description: project.shortDesc || project.description,
    openGraph: {
      images: project.thumbnail ? [project.thumbnail] : [],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
    include: { images: { orderBy: { order: 'asc' } } },
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="container py-8">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm mb-8">
        <ArrowLeft className="h-4 w-4" />
        العودة للمشاريع
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        {project.shortDesc && (
          <p className="text-xl text-muted-foreground mb-4">{project.shortDesc}</p>
        )}
        <div className="flex flex-wrap gap-4">
          {project.techStack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>

      {/* Images */}
      {project.images.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {project.images.map((image, index) => (
            <Card key={image.id}>
              <CardContent className="p-0">
                <Image
                  src={image.url}
                  alt={image.caption || `صورة ${index + 1}`}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                {image.caption && (
                  <p className="p-3 text-sm text-muted-foreground">{image.caption}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex gap-4 mb-8">
        {project.githubUrl && (
          <Button asChild>
            <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Link>
          </Button>
        )}
        {project.liveUrl && (
          <Button variant="outline" asChild>
            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              معاينة مباشرة
            </Link>
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-8">
        {project.description && (
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">وصف المشروع</h2>
              <p className="text-muted-foreground whitespace-pre-line">{project.description}</p>
            </CardContent>
          </Card>
        )}

        {project.features && (
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">المميزات</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {project.features.split('\n').map((feature, i) => (
                  <li key={i}>{feature.replace('• ', '')}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {project.challenges && (
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">التحديات والحلول</h2>
              <p className="text-muted-foreground whitespace-pre-line">{project.challenges}</p>
            </CardContent>
          </Card>
        )}

        {project.lessons && (
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">الدروس المستفادة</h2>
              <p className="text-muted-foreground whitespace-pre-line">{project.lessons}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Date */}
      <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Calendar className="h-4 w-4" />
        تم التحديث: {formatDate(project.updatedAt)}
      </div>
    </div>
  );
}
