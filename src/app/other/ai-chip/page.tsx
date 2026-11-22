import { pageMetadata } from "@/lib/page-metadata";
import { OtherAiChip } from "@/components/other-ai-chip";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/ai-chip")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/ai-chip",
});

export default function OtherAiChipPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-5xl"
      alignTop
    >
      <OtherAiChip />
    </BuildExperience>
  );
}
