import { NextResponse } from "next/server";
import { getAchievementTypes } from "@/services/achievements";

export const GET = async () => {
  try {
    const data = await getAchievementTypes();

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
