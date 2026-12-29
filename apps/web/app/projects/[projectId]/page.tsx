import { ProjectResponse } from "@app/api";
import React from "react";
import { ProjectViewPage } from "../../../../../packages/ui-components/src/features/project-view/project-view-page";
import { fetchDataById } from "../../page-utils";
import { Metadata } from "next";
import { DataFetchingError } from "../../shared/DataFetchingError";
import { getCurrentLanguage, getDictionary } from "../../dictionaries";

type Params = { params: Promise<{ projectId: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { projectId } = await params;

  const lang = await getCurrentLanguage();
  const dict = await getDictionary(lang);

  const result = await fetchDataById<ProjectResponse>((api) =>
    api.fetchProject(projectId),
  );

  if (result.status !== "success") {
    return {};
  }

  return {
    title: dict.projects.metadataTitle.replace(
      "{title}",
      result.data?.title ?? "",
    ),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const projectId = (await params).projectId;

  const result = await fetchDataById<ProjectResponse>((api) =>
    api.fetchProject(projectId),
  );

  if (result.status === "error") {
    return <DataFetchingError response={result} />;
  }

  return <ProjectViewPage projectId={projectId as unknown as number} />;
}
