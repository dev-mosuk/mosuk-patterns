import PageTopicClient from '@/app/nest.js/[topic]/page.client';
import { topicTocFromMarkdown } from '@/shared/app/utilities/topic-toc/utility';
import { nestJsTopics, readNestJsTopic } from '@mosuk/nest.js-mcp';
import { notFound } from 'next/navigation';

type PageProps = {
  params: Promise<{ topic: string }>;
};

export function generateStaticParams() {
  return nestJsTopics.map((topic) => ({ topic: topic.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { topic: topicId } = await params;
  const topic = nestJsTopics.find((item) => item.id === topicId);

  if (!topic) {
    return { title: 'Nest.js' };
  }

  return {
    title: `${topic.title} · Nest.js`,
    description: topic.description,
  };
}

export default async function PageNestTopic({ params }: PageProps) {
  const { topic: topicId } = await params;
  const topic = nestJsTopics.find((item) => item.id === topicId);
  const markdown = readNestJsTopic(topicId);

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
