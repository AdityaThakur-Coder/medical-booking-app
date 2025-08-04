import { NextResponse } from "next/server"

const locations = [
  "JP Nagar, Bangalore",
  "Koramangala, Bangalore",
  "Indiranagar, Bangalore",
  "Whitefield, Bangalore",
  "Electronic City, Bangalore",
  "HSR Layout, Bangalore",
  "BTM Layout, Bangalore",
  "Jayanagar, Bangalore",
  "Rajajinagar, Bangalore",
  "Malleshwaram, Bangalore",
  "Yelahanka, Bangalore",
  "Hebbal, Bangalore",
]

export async function GET() {
  return NextResponse.json({
    locations: locations.sort(),
  })
}
