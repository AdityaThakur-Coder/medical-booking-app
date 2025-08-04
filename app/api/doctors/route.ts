import { type NextRequest, NextResponse } from "next/server"

interface Doctor {
  id: string
  name: string
  specialty: string
  experience: string
  location: string
  clinicName: string
  consultationFee: number
  rating: number
  patientStories: number
  image?: string
  availableToday: boolean
  isAd?: boolean
  gender: string
  experienceYears: number
}

// Mock data - In a real application, this would come from a database
const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Aesthetic Heart Dermatology & Cardiology Clinic",
    specialty: "Dermatologist",
    experience: "11 - 13 years experience",
    location: "Jayanagar",
    clinicName: "Aesthetic Heart Dermatology & Cardiology Clinic",
    consultationFee: 800,
    rating: 0.97,
    patientStories: 159,
    availableToday: false,
    isAd: true,
    gender: "male",
    experienceYears: 12,
  },
  {
    id: "2",
    name: "Dr. Sheelavathi Natraj",
    specialty: "Dermatologist",
    experience: "21 years experience overall",
    location: "JP Nagar,Bangalore",
    clinicName: "Sapphire Skin And Aesthetics Clinic + 1 more",
    consultationFee: 800,
    rating: 0.94,
    patientStories: 1506,
    image: "/placeholder.svg?height=80&width=80",
    availableToday: true,
    gender: "female",
    experienceYears: 21,
  },
  {
    id: "3",
    name: "Dr. Rajesh Kumar",
    specialty: "Dermatologist",
    experience: "15 years experience overall",
    location: "JP Nagar,Bangalore",
    clinicName: "Skin Care Clinic",
    consultationFee: 600,
    rating: 0.92,
    patientStories: 890,
    availableToday: true,
    gender: "male",
    experienceYears: 15,
  },
  {
    id: "4",
    name: "Dr. Priya Sharma",
    specialty: "Dermatologist",
    experience: "8 years experience overall",
    location: "JP Nagar,Bangalore",
    clinicName: "Advanced Dermatology Center",
    consultationFee: 700,
    rating: 0.95,
    patientStories: 654,
    image: "/placeholder.svg?height=80&width=80",
    availableToday: false,
    gender: "female",
    experienceYears: 8,
  },
  {
    id: "5",
    name: "Dr. Amit Patel",
    specialty: "Dermatologist",
    experience: "18 years experience overall",
    location: "JP Nagar,Bangalore",
    clinicName: "Patel Skin Clinic",
    consultationFee: 900,
    rating: 0.96,
    patientStories: 1200,
    availableToday: true,
    gender: "male",
    experienceYears: 18,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const location = searchParams.get("location") || ""
  const specialty = searchParams.get("specialty") || ""
  const gender = searchParams.get("gender") || ""
  const experience = searchParams.get("experience") || ""
  const sortBy = searchParams.get("sortBy") || "relevance"

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesLocation = !location || doctor.location.toLowerCase().includes(location.toLowerCase())
    const matchesSpecialty = !specialty || doctor.specialty.toLowerCase().includes(specialty.toLowerCase())
    const matchesGender = !gender || gender === "all" || doctor.gender === gender

    let matchesExperience = true
    if (experience && experience !== "all") {
      const years = doctor.experienceYears
      switch (experience) {
        case "0-5":
          matchesExperience = years <= 5
          break
        case "5-10":
          matchesExperience = years > 5 && years <= 10
          break
        case "10+":
          matchesExperience = years > 10
          break
      }
    }

    return matchesLocation && matchesSpecialty && matchesGender && matchesExperience
  })

  // Sort doctors based on sortBy parameter
  switch (sortBy) {
    case "experience":
      filteredDoctors.sort((a, b) => b.experienceYears - a.experienceYears)
      break
    case "rating":
      filteredDoctors.sort((a, b) => b.rating - a.rating)
      break
    case "fee":
      filteredDoctors.sort((a, b) => a.consultationFee - b.consultationFee)
      break
    default:
      // Keep relevance order (ads first, then by rating)
      filteredDoctors.sort((a, b) => {
        if (a.isAd && !b.isAd) return -1
        if (!a.isAd && b.isAd) return 1
        return b.rating - a.rating
      })
  }

  return NextResponse.json({
    doctors: filteredDoctors,
    total: filteredDoctors.length,
  })
}
