import { pageMetadata } from "@/lib/page-metadata";
import { OtherFileCompressor } from "@/components/other-file-compressor";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/file-compressor")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/file-compressor",
});

export default function OtherFileCompressorPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherFileCompressor />
    </BuildExperience>
  );
}
