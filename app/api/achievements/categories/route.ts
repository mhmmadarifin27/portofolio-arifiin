import { NextResponse } from "next/server";
import { getAchievementCategories } from "@/services/achievements";

export const GET = async () => {
  try {
    const data = await getAchievementCategories();

    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
};
