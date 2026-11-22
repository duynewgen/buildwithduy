import { pageMetadata } from "@/lib/page-metadata";
import { PasswordTwoFactor } from "@/components/password-two-factor";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/two-factor")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/two-factor",
});

export default function AuthenticationTwoFactorPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <PasswordTwoFactor />
    </BuildExperience>
  );
}
