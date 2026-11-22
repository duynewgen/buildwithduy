import { pageMetadata } from "@/lib/page-metadata";
import { OtherFileUnzip } from "@/components/other-file-unzip";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/file-unzip")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/file-unzip",
});

export default function OtherFileUnzipPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherFileUnzip />
    </BuildExperience>
  );
}
