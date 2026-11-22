import { pageMetadata } from "@/lib/page-metadata";
import { OtherMealAnalysis } from "@/components/other-food-scanner";
import { BuildExperience } from "@/components/build-experience";
import { getBuildByPath } from "@/lib/builds";

const build = getBuildByPath("other/ingredient-analysis")!;

export const metadata = pageMetadata({
  title: build.title,
  description: build.description,
  path: "/other/ingredient-analysis",
});

export default function OtherIngredientAnalysisPage() {
  return (
    <BuildExperience
      creatorSame
      title={build.title}
      description={build.description}
      backHref="/other"
      contentClassName="max-w-lg"
    >
      <OtherMealAnalysis title="Ingredient Analysis" />
    </BuildExperience>
  );
}
