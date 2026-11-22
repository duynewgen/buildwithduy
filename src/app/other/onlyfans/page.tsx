import { pageMetadata } from "@/lib/page-metadata";
import { OtherOnlyfans } from "@/components/other-onlyfans";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/onlyfans")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/onlyfans",
});

export default function OtherOnlyfansPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-2xl"
    >
      <OtherOnlyfans />
    </BuildExperience>
  );
}
