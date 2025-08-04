import { NextResponse } from "next/server"

const specialties = [
  "Dermatologist",
  "Gynecologist",
  "General Physician",
  "Pediatrician",
  "Orthopedist",
  "Cardiologist",
  "Dentist",
  "Psychiatrist",
  "Neurologist",
  "Ophthalmologist",
  "ENT Specialist",
  "Urologist",
  "Endocrinologist",
  "Gastroenterologist",
  "Pulmonologist",
  "Rheumatologist",
  "Oncologist",
  "Nephrologist",
]

export async function GET() {
  return NextResponse.json({
    specialties: specialties.sort(),
  })
}
