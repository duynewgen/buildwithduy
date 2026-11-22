import { pageMetadata } from "@/lib/page-metadata";
import { AuthFishing } from "@/components/auth-fishing";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/fishing")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/fishing",
});

export default function AuthenticationFishingPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthFishing />
    </BuildExperience>
  );
}
