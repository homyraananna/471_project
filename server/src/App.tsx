import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { DeskReservation } from "./components/DeskReservation";
import { LabAvailability } from "./components/LabAvailability";
import { MeetingRoomReservation } from "./components/MeetingRoomReservation";
import { Reservation } from "./components/Reservation";
import { MyReservations } from "./components/MyReservations";
import { Calendar, MonitorSmartphone, Users, BookOpen, Briefcase, Building } from "lucide-react";
import { PositionApplications } from "./components/PositionApplications";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

export interface Reservation {
  id: string;
  type: "desk" | "lab" | "meeting-room";
  resourceName: string;
  date: string;
  startTime: string;
  endTime: string;
  userName: string;
  userType: "faculty" | "student";
  purpose?: string;
}

export interface Position {
  id: string;
  type: "ST" | "RA" | "TA";
  title: string;
  department: string;
  course?: string;
  faculty: string;
  description: string;
  requirements: string[];
  hoursPerWeek: number;
  payRate: string;
  startDate: string;
  endDate: string;
  spots: number;
  filled: number;
}

export interface Application {
  id: string;
  positionId: string;
  studentName: string;
  email: string;
  studentId: string;
  gpa: string;
  expertise: string[];
  availability: string;
  experience: string;
  coverLetter: string;
  status: "pending" | "accepted" | "rejected";
  appliedDate: string;
}

export default function App() {
  const [reservations, setReservations] = useState<Reservation[]>([
    {
      id: "1",
      type: "desk",
      resourceName: "Desk A-12",
      date: "2025-11-17",
      startTime: "09:00",
      endTime: "11:00",
      userName: "John Doe",
      userType: "student",
      purpose: "Study session"
    },
    {
      id: "2",
      type: "lab",
      resourceName: "Computer Lab 1",
      date: "2025-11-17",
      startTime: "14:00",
      endTime: "16:00",
      userName: "Dr. Smith",
      userType: "faculty",
      purpose: "Programming workshop"
    }
  ]);

  const [positions, setPositions] = useState<Position[]>([
    {
      id: "1",
      type: "TA",
      title: "Teaching Assistant - Data Structures",
      department: "Computer Science",
      course: "CS 201",
      faculty: "Dr. Smith",
      description: "Assist in teaching Data Structures course, hold office hours, grade assignments",
      requirements: ["GPA 3.5+", "Completed CS 201 with A or A+", "Good communication skills"],
      hoursPerWeek: 10,
      payRate: "$15/hour",
      startDate: "2025-12-01",
      endDate: "2026-05-15",
      spots: 2,
      filled: 0
    },
    {
      id: "2",
      type: "RA",
      title: "Research Assistant - Machine Learning Lab",
      department: "Computer Science",
      faculty: "Dr. Johnson",
      description: "Assist with ML research projects, data collection, and analysis",
      requirements: ["Python programming", "Knowledge of ML algorithms", "GPA 3.0+"],
      hoursPerWeek: 15,
      payRate: "$18/hour",
      startDate: "2025-11-20",
      endDate: "2026-08-01",
      spots: 3,
      filled: 1
    },
    {
      id: "3",
      type: "ST",
      title: "Student Tutor - Mathematics",
      department: "Mathematics",
      faculty: "Academic Support Center",
      description: "Provide one-on-one and group tutoring for calculus and algebra students",
      requirements: ["Math major or minor", "GPA 3.2+", "Patient and helpful"],
      hoursPerWeek: 8,
      payRate: "$12/hour",
      startDate: "2025-11-25",
      endDate: "2026-05-30",
      spots: 5,
      filled: 2
    }
  ]);

  const [applications, setApplications] = useState<Application[]>([
    {
      id: "1",
      positionId: "1",
      studentName: "Sarah Williams",
      email: "sarah.williams@university.edu",
      studentId: "20210123",
      gpa: "3.8",
      expertise: ["Data Structures", "Algorithms", "Java", "Python"],
      availability: "Monday-Friday, 2-6 PM",
      experience: "Tutored peers in CS courses for 1 year",
      coverLetter: "I am very interested in this TA position...",
      status: "pending",
      appliedDate: "2025-11-15"
    }
  ]);

  const addReservation = (reservation: Omit<Reservation, "id">) => {
    const newReservation = {
      ...reservation,
      id: Date.now().toString()
    };
    setReservations([...reservations, newReservation]);
    toast.success("Reservation added successfully!");
  };

  const cancelReservation = (id: string) => {
    setReservations(reservations.filter(r => r.id !== id));
    toast.success("Reservation cancelled successfully!");
  };

  const addApplication = (application: Omit<Application, "id" | "appliedDate" | "status">) => {
    const newApplication: Application = {
      ...application,
      id: Date.now().toString(),
      status: "pending",
      appliedDate: new Date().toISOString().split('T')[0]
    };
    setApplications([...applications, newApplication]);
    toast.success("Application submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-gray-900">Campus Management System</h1>
          <p className="text-gray-600 mt-1">Reserve spaces and apply for student positions</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="reservation" className="space-y-6">
          <TabsList className="flex w-full gap-2 overflow-x-auto rounded-full bg-muted p-1">
            <TabsTrigger value="desks" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <BookOpen className="size-4" />
              <span className="hidden sm:inline">Desks</span>
            </TabsTrigger>
            <TabsTrigger value="labs" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <MonitorSmartphone className="size-4" />
              <span className="hidden sm:inline">Labs</span>
            </TabsTrigger>
            <TabsTrigger value="meeting-rooms" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <Users className="size-4" />
              <span className="hidden sm:inline">Meeting Rooms</span>
            </TabsTrigger>
            <TabsTrigger value="reservation" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <Building className="size-4" />
              <span className="hidden sm:inline">Reservation</span>
            </TabsTrigger>
            <TabsTrigger value="my-reservations" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <Calendar className="size-4" />
              <span className="hidden sm:inline">My Bookings</span>
            </TabsTrigger>
            <TabsTrigger value="positions" className="flex items-center gap-2 px-3 py-2 text-sm font-medium shrink-0">
              <Briefcase className="size-4" />
              <span className="hidden sm:inline">Positions</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="desks" className="space-y-6">
            <DeskReservation 
              reservations={reservations.filter(r => r.type === "desk")}
              onReserve={addReservation}
            />
          </TabsContent>

          <TabsContent value="labs" className="space-y-6">
            <LabAvailability 
              reservations={reservations.filter(r => r.type === "lab")}
              onReserve={addReservation}
            />
          </TabsContent>

          <TabsContent value="meeting-rooms" className="space-y-6">
            <MeetingRoomReservation
              reservations={reservations.filter(r => r.type === "meeting-room")}
              onReserve={addReservation}
            />
          </TabsContent>

          <TabsContent value="reservation" className="space-y-6">
            <Reservation
              reservations={reservations}
              onReserve={addReservation}
            />
          </TabsContent>

          <TabsContent value="my-reservations" className="space-y-6">
            <MyReservations 
              reservations={reservations}
              onCancel={cancelReservation}
            />
          </TabsContent>

          <TabsContent value="positions" className="space-y-6">
            <PositionApplications 
              positions={positions}
              applications={applications}
              onApply={addApplication}
            />
          </TabsContent>
        </Tabs>
      </main>
      <Toaster />
    </div>
  );
}
