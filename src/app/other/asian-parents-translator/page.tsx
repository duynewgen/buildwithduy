import { pageMetadata } from "@/lib/page-metadata";
import { OtherAsianParentsTranslator } from "@/components/other-asian-parents-translator";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/asian-parents-translator")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/asian-parents-translator",
});

export default function OtherAsianParentsTranslatorPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      hideBack
      alignTop
      contentClassName="max-w-7xl"
    >
      <OtherAsianParentsTranslator />
    </BuildExperience>
  );
}
