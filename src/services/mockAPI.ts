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
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=face",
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
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=80&h=80&fit=crop&crop=face",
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
  {
    id: "6",
    name: "Dr. Meera Reddy",
    specialty: "Dermatologist",
    experience: "12 years experience overall",
    location: "JP Nagar,Bangalore",
    clinicName: "Reddy Dermatology Clinic",
    consultationFee: 750,
    rating: 0.93,
    patientStories: 567,
    image: "https://images.unsplash.com/photo-1594824475317-8b7b0c8b8b8b?w=80&h=80&fit=crop&crop=face",
    availableToday: true,
    gender: "female",
    experienceYears: 12,
  },
]

interface DoctorFilters {
  location?: string
  specialty?: string
  gender?: string
  experience?: string
  sortBy?: string
}

export const mockDoctorsAPI = {
  getDoctors: async (filters: DoctorFilters) => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const { location, specialty, gender, experience, sortBy } = filters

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
        filteredDoctors.sort((a, b) => {
          if (a.isAd && !b.isAd) return -1
          if (!a.isAd && b.isAd) return 1
          return b.rating - a.rating
        })
    }

    return {
      doctors: filteredDoctors,
      total: filteredDoctors.length,
    }
  },
}
