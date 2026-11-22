import { pageMetadata } from "@/lib/page-metadata";
import { AuthFallingNumbers } from "@/components/auth-falling-numbers";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/falling-numbers")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/falling-numbers",
});

export default function AuthenticationFallingNumbersPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthFallingNumbers />
    </BuildExperience>
  );
}
