
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const registrationData = await request.json();
    const baseUrl = process.env.ISHOP_BASE_URL;

    if (!baseUrl) {
      return NextResponse.json(
        { error: "Please register try again." },
        { status: 500 },
      );
    }

    const response = await fetch(
      `${baseUrl}/users/user-singup?emailverified=true`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(registrationData),
      },
    );

    const responseData = await response.json();
    return NextResponse.json(responseData, { status: response.status });
  } catch (error) {
    console.error("Registration request failed:", error);
    return NextResponse.json(
      { error: "Please register and try again." },
      { status: 500 },
    );
  }
}