import { pageMetadata } from "@/lib/page-metadata";
import { OtherBackend } from "@/components/other-backend";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/backend")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/backend",
});

export default function OtherBackendPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherBackend />
    </BuildExperience>
  );
}
