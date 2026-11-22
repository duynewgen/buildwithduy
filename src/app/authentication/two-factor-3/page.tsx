import { pageMetadata } from "@/lib/page-metadata";
import { PasswordTwoFactorThree } from "@/components/password-two-factor-three";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/two-factor-3")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/two-factor-3",
});

export default function AuthenticationTwoFactorThreePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <PasswordTwoFactorThree />
    </BuildExperience>
  );
}
