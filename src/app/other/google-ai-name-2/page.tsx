import { pageMetadata } from "@/lib/page-metadata";
import { OtherGoogleAiTwo } from "@/components/other-google-ai-two";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/google-ai-name-2")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/google-ai-name-2",
});

export default function OtherGoogleAiNameTwoPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="w-full"
      fullBleed
    >
      <OtherGoogleAiTwo />
    </BuildExperience>
  );
}
