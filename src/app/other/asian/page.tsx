import { pageMetadata } from "@/lib/page-metadata";
import { OtherAsian } from "@/components/other-asian";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/asian")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/asian",
});

export default function OtherAsianPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-2xl"
    >
      <OtherAsian />
    </BuildExperience>
  );
}
