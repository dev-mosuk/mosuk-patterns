import PageTopicClient from '@/app/next.js/[topic]/page.client';
import { topicTocFromMarkdown } from '@/shared/app/utilities/topic-toc/utility';
import { nextJsTopics, readNextJsTopic } from '@mosuk/next.js-mcp';
import { notFound } from 'next/navigation';

type PageProps = {
  params: Promise<{ topic: string }>;
};

export function generateStaticParams() {
  return nextJsTopics.map((topic) => ({ topic: topic.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { topic: topicId } = await params;
  const topic = nextJsTopics.find((item) => item.id === topicId);

  if (!topic) {
    return { title: 'Next.js' };
  }

  return {
    title: `${topic.title} · Next.js`,
    description: topic.description,
  };
}

export default async function PageNextTopic({ params }: PageProps) {
  const { topic: topicId } = await params;
  const topic = nextJsTopics.find((item) => item.id === topicId);
  const markdown = readNextJsTopic(topicId);

  if (!topic || !markdown) {
    notFound();
  }

  return (
    <PageTopicClient
      title={topic.title}
      markdown={markdown}
      toc={topicTocFromMarkdown(markdown)}
    />
  );
}
