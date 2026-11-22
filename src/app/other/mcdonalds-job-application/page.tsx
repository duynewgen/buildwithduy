import { pageMetadata } from "@/lib/page-metadata";
import { OtherMcdonaldsJobApplication } from "@/components/other-mcdonalds-job-application";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/mcdonalds-job-application")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/mcdonalds-job-application",
});

export default function OtherMcdonaldsJobApplicationPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherMcdonaldsJobApplication />
    </BuildExperience>
  );
}
