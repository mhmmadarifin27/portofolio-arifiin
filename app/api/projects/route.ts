import { NextResponse } from "next/server";
import { getProjectsData } from "@/services/projects";

export const GET = async () => {
  try {
    const data = await getProjectsData();

    return NextResponse.json(data, { status: 200 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Project API Error:", message);
    return NextResponse.json(
      { message: "Internal Server Error", error: message },
      { status: 500 },
    );
  }
};
