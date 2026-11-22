import { pageMetadata } from "@/lib/page-metadata";
import { AuthSnake } from "@/components/auth-snake";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("authentication/snake")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/authentication/snake",
});

export default function AuthenticationSnakePage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/authentication"
      contentClassName="max-w-lg"
    >
      <AuthSnake />
    </BuildExperience>
  );
}
