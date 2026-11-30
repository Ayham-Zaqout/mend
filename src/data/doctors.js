export const doctorRecords = [
  {
    id: "doc1",
    name: "Dr. Richard James",
    imageUrl: "/images/doctors/doc1.png",
    specialty: "General physician",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Richard James provides comprehensive primary care with a strong focus on prevention, early diagnosis, and long-term health management for adults and families.",
    consultationFee: 50,
    address: {
      line1: "17th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc2",
    name: "Dr. Emily Larson",
    imageUrl: "/images/doctors/doc2.png",
    specialty: "Gynecologist",
    degree: "MBBS",
    experienceText: "3 Years",
    about:
      "Dr. Emily Larson offers compassionate women's health care, including routine checkups, hormonal health guidance, and personalized treatment plans.",
    consultationFee: 60,
    address: {
      line1: "27th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc3",
    name: "Dr. Sarah Patel",
    imageUrl: "/images/doctors/doc3.png",
    specialty: "Dermatologist",
    degree: "MBBS",
    experienceText: "1 Year",
    about:
      "Dr. Sarah Patel specializes in skin, hair, and nail conditions, combining accurate diagnosis with practical treatment plans for healthy, confident skin.",
    consultationFee: 30,
    address: {
      line1: "37th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc4",
    name: "Dr. Christopher Lee",
    imageUrl: "/images/doctors/doc4.png",
    specialty: "Pediatricians",
    degree: "MBBS",
    experienceText: "2 Years",
    about:
      "Dr. Christopher Lee provides child-focused care from infancy to adolescence, with attention to growth, vaccination, and common childhood illnesses.",
    consultationFee: 40,
    address: {
      line1: "47th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc5",
    name: "Dr. Jennifer Garcia",
    imageUrl: "/images/doctors/doc5.png",
    specialty: "Neurologist",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Jennifer Garcia evaluates and treats neurological disorders with a structured approach, helping patients manage symptoms and improve daily function.",
    consultationFee: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc6",
    name: "Dr. Andrew Williams",
    imageUrl: "/images/doctors/doc6.png",
    specialty: "Neurologist",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Andrew Williams focuses on headache, nerve, and movement-related conditions, using evidence-based care and clear follow-up plans.",
    consultationFee: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: false,
  },
  {
    id: "doc7",
    name: "Dr. Christopher Davis",
    imageUrl: "/images/doctors/doc7.png",
    specialty: "General physician",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Christopher Davis is committed to preventive medicine and chronic disease management, delivering clear guidance and consistent follow-up care.",
    consultationFee: 50,
    address: {
      line1: "17th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc8",
    name: "Dr. Timothy White",
    imageUrl: "/images/doctors/doc8.png",
    specialty: "Gynecologist",
    degree: "MBBS",
    experienceText: "3 Years",
    about:
      "Dr. Timothy White supports patients through every stage of women's health, from preventive screening to treatment of gynecological concerns.",
    consultationFee: 60,
    address: {
      line1: "27th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc9",
    name: "Dr. Ava Mitchell",
    imageUrl: "/images/doctors/doc9.png",
    specialty: "Dermatologist",
    degree: "MBBS",
    experienceText: "1 Year",
    about:
      "Dr. Ava Mitchell treats acne, eczema, pigmentation, and other dermatologic concerns with tailored plans designed for lasting skin improvement.",
    consultationFee: 30,
    address: {
      line1: "37th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc10",
    name: "Dr. Jeffrey King",
    imageUrl: "/images/doctors/doc10.png",
    specialty: "Pediatricians",
    degree: "MBBS",
    experienceText: "2 Years",
    about:
      "Dr. Jeffrey King combines clinical precision with a warm approach to help children recover quickly and parents feel confident in every visit.",
    consultationFee: 40,
    address: {
      line1: "47th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc11",
    name: "Dr. Zoe Kelly",
    imageUrl: "/images/doctors/doc11.png",
    specialty: "Gastroenterologist",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Zoe Kelly specializes in digestive health, providing thorough assessment and treatment for reflux, IBS, liver concerns, and other GI conditions.",
    consultationFee: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: true,
  },
  {
    id: "doc12",
    name: "Dr. Patrick Harris",
    imageUrl: "/images/doctors/doc12.png",
    specialty: "Neurologist",
    degree: "MBBS",
    experienceText: "4 Years",
    about:
      "Dr. Patrick Harris delivers patient-centered neurological care for migraines, neuropathy, and related conditions, with practical step-by-step treatment.",
    consultationFee: 50,
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Ring Road, London",
    },
    isAvailableToday: false,
  },
];

export function getDoctorById(doctorId) {
  return doctorRecords.find((doctor) => doctor.id === doctorId) ?? null;
}

export function getRelatedDoctors(doctor, limit = 3) {
  if (!doctor) return [];
  const others = doctorRecords.filter((item) => item.id !== doctor.id);
  return [
    ...others.filter((item) => item.specialty === doctor.specialty),
    ...others.filter((item) => item.specialty !== doctor.specialty),
  ].slice(0, limit);
}
