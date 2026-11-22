import { pageMetadata } from "@/lib/page-metadata";
import { OtherUrlShortener } from "@/components/other-url-shortener";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/url-shortener")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/url-shortener",
});

export default function OtherUrlShortenerPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherUrlShortener />
    </BuildExperience>
  );
}
