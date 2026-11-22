import { pageMetadata } from "@/lib/page-metadata";
import { OtherFileCompressorTwo } from "@/components/other-file-compressor-two";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/file-compressor-2")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/file-compressor-2",
});

export default function OtherFileCompressorTwoPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherFileCompressorTwo />
    </BuildExperience>
  );
}
