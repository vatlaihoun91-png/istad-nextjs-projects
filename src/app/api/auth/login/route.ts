import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const LoginData = await request.json();
    console.log(`Register Data:`, LoginData);

    // login
    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-singup?emailverified=true`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(LoginData),
      },
    );

    const responseData = await response.json();

    // add refreshToken
    const cookieData = cookies()
    const cookieName = 'refresh_ishop_token';
    const cookieValue = responseData?.refresh_token;
    (await cookieData).set(cookieName,cookieValue)

    return NextResponse.json(responseData);
  } catch (error) {
    console.log(error);
  }
}