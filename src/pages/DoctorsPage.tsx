"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { ChevronDown, MapPin, Clock, Phone, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockDoctorsAPI } from "@/services/mockAPI"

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
}

const DoctorsPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const location = searchParams.get("location") || ""
  const specialty = searchParams.get("specialty") || ""

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    gender: "",
    experience: "",
    sortBy: "relevance",
  })

  useEffect(() => {
    fetchDoctors()
  }, [location, specialty, filters])

  const fetchDoctors = async () => {
    setLoading(true)
    try {
      const data = await mockDoctorsAPI.getDoctors({
        location,
        specialty,
        ...filters,
      })
      setDoctors(data.doctors || [])
    } catch (error) {
      console.error("Error fetching doctors:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex space-x-4">
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold text-blue-600">practo</div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Find Doctors
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Video Consult
                </a>
                <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                  Surgeries
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">NEW</span>
              <span className="text-gray-700">For Corporates</span>
            </div>
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={location}
                readOnly
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md bg-gray-50"
              />
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                value={specialty}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-indigo-700 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <Select onValueChange={(value) => handleFilterChange("gender", value)}>
              <SelectTrigger className="w-32 bg-transparent border-white/20 text-white">
                <SelectValue placeholder="Gender" />
                <ChevronDown className="h-4 w-4" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={(value) => handleFilterChange("experience", value)}>
              <SelectTrigger className="w-40 bg-transparent border-white/20 text-white">
                <SelectValue placeholder="Experience" />
                <ChevronDown className="h-4 w-4" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="0-5">0-5 years</SelectItem>
                <SelectItem value="5-10">5-10 years</SelectItem>
                <SelectItem value="10+">10+ years</SelectItem>
              </SelectContent>
            </Select>

            <button className="flex items-center space-x-1 px-3 py-1 border border-white/20 rounded">
              <span>Patient Stories</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            <button className="flex items-center space-x-1 px-3 py-1 border border-white/20 rounded">
              <span>All Filters</span>
              <ChevronDown className="h-4 w-4" />
            </button>

            <div className="ml-auto flex items-center space-x-2">
              <span>Sort By</span>
              <Select onValueChange={(value) => handleFilterChange("sortBy", value)}>
                <SelectTrigger className="w-32 bg-transparent border-white/20 text-white">
                  <SelectValue placeholder="Relevance" />
                  <ChevronDown className="h-4 w-4" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="experience">Experience</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="fee">Consultation Fee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {doctors.length} {specialty}s available in {location}
          </h1>
          <div className="flex items-center text-gray-600">
            <CheckCircle className="h-5 w-5 mr-2" />
            <span>Book appointments with minimum wait-time & verified doctor details</span>
          </div>
        </div>

        <div className="space-y-4">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex space-x-4 mb-4 lg:mb-0">
                  <div className="relative">
                    {doctor.image ? (
                      <img
                        src={doctor.image || "/placeholder.svg"}
                        alt={doctor.name}
                        className="w-20 h-20 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-lg">
                          {doctor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                    )}
                    {doctor.isAd && (
                      <span className="absolute -top-1 -right-1 bg-yellow-400 text-xs font-bold px-1 rounded">AD</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-blue-600 mb-1">{doctor.name}</h3>
                    <p className="text-gray-600 mb-1">{doctor.specialty}</p>
                    <p className="text-gray-500 text-sm mb-2">{doctor.experience}</p>
                    <div className="flex items-center text-gray-600 text-sm mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>
                        {doctor.location} • {doctor.clinicName}
                      </span>
                    </div>
                    <p className="text-gray-900 font-medium">₹{doctor.consultationFee} Consultation fee</p>

                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center">
                        <div className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center">
                          <span>{Math.round(doctor.rating * 100)}%</span>
                        </div>
                        <span className="ml-2 text-sm text-gray-600 underline">
                          {doctor.patientStories} Patient Stories
                        </span>
                      </div>
                      {doctor.availableToday && (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          <Clock className="h-3 w-3 mr-1" />
                          Available Today
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-2 lg:w-48">
                  <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                    Book Clinic Visit
                    {!doctor.isAd && <div className="text-xs">No Booking Fee</div>}
                  </Button>
                  <Button variant="outline" className="text-blue-500 border-blue-500 hover:bg-blue-50 bg-transparent">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Clinic
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DoctorsPage
