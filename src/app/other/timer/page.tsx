import { pageMetadata } from "@/lib/page-metadata";
import { OtherTimer } from "@/components/other-timer";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/timer")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/timer",
});

export default function OtherTimerPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="w-full"
      fullBleed
      hideBack
    >
      <OtherTimer />
    </BuildExperience>
  );
}
