import { pageMetadata } from "@/lib/page-metadata";
import { OtherGoogleAi } from "@/components/other-google-ai";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/google-ai-name")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/google-ai-name",
});

export default function OtherGoogleAiNamePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-2xl"
    >
      <OtherGoogleAi />
    </BuildExperience>
  );
}
