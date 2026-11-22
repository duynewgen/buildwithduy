import { pageMetadata } from "@/lib/page-metadata";
import { PasswordTwoFactorTwo } from "@/components/password-two-factor-two";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/two-factor-2")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/two-factor-2",
});

export default function AuthenticationTwoFactorTwoPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <PasswordTwoFactorTwo />
    </BuildExperience>
  );
}
