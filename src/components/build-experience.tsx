"use client";

import { Suspense, type ComponentType, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { BuildShell } from "@/components/build-shell";
import { CreatorMode } from "@/components/creator-mode";
import { isCreatorMode, type YearPickerProps } from "@/lib/creator";

type BuildExperienceProps = {
  title: string;
  description: string;
  backHref?: string;
  contentClassName?: string;
  /** birthday-style year picker; omit when creator uses the same UI as normal */
  YearPicker?: ComponentType<YearPickerProps>;
  /** select-based builds: year dropdown sits in the form (no modal) */
  creatorInline?: boolean;
  /** age builds ask how old you are instead of a birth year */
  prompt?: "born" | "age";
  /**
   * creator mode shows the same build as normal (no interest form),
   * only hides title/description for filming.
   */
  creatorSame?: boolean;
  hideBack?: boolean;
  alignTop?: boolean;
  fullBleed?: boolean;
  children: ReactNode;
};

/**
 * Form builds with a YearPicker use the interest form and a year-only picker.
 * `?creator=true` adds the start-year filming control.
 * Other builds use BuildShell; creatorSame hides the title for filming.
 *
 * `?creator=` is read in the browser, not on the server, so build pages stay
 * static (no function invocation per visit). The prerendered HTML is the
 * normal view; creator mode swaps in after hydration.
 */
export function BuildExperience(props: BuildExperienceProps) {
  return (
    <Suspense fallback={<BuildExperienceView {...props} creator={false} />}>
      <BuildExperienceFromUrl {...props} />
    </Suspense>
  );
}

function BuildExperienceFromUrl(props: BuildExperienceProps) {
  const searchParams = useSearchParams();
  const creator = isCreatorMode(searchParams.getAll("creator"));
  return <BuildExperienceView {...props} creator={creator} />;
}

function BuildExperienceView({
  creator,
  title,
  description,
  backHref = "/",
  contentClassName,
  YearPicker,
  creatorInline = false,
  prompt = "born",
  creatorSame = false,
  hideBack = false,
  alignTop = false,
  fullBleed = false,
  children,
}: BuildExperienceProps & { creator: boolean }) {
  if (creator && creatorSame) {
    return (
      <BuildShell
        title={title}
        description={description}
        backHref={backHref}
        contentClassName={contentClassName}
        filming
        hideBack={hideBack}
        alignTop={alignTop}
        fullBleed={fullBleed}
      >
        {children}
      </BuildShell>
    );
  }

  if (YearPicker) {
    return (
      <CreatorMode
        backHref={backHref}
        YearPicker={YearPicker}
        inlinePicker={creatorInline}
        prompt={prompt}
        showStartYear={creator}
      />
    );
  }

  return (
    <BuildShell
      title={title}
      description={description}
      backHref={backHref}
      contentClassName={contentClassName}
      hideBack={hideBack}
      alignTop={alignTop}
      fullBleed={fullBleed}
    >
      {children}
    </BuildShell>
  );
}
