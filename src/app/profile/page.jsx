"use client";

import { useState } from "react";
import {
    Phone, MapPin, Calendar, Mail, Smile,
    Save, Edit2, Camera, Activity, AlertTriangle, Stethoscope
} from "lucide-react";
import Image from "next/image";

function FieldRow({ icon: Icon, label, children }) {
    return (
        <div className="grid gap-3 sm:grid-cols-[160px_1fr] sm:items-start">
            <span className="flex items-center gap-2.5 py-3 text-sm font-semibold text-foreground-muted">
                <Icon size={15} className="text-accent" />
                {label}
            </span>
            <div>{children}</div>
        </div>
    );
}

function EditableInput({ value, onChange, placeholder, type = "text" }) {
    return (
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="input-premium"
        />
    );
}

function ReadValue({ children }) {
    return (
        <p className="py-3 text-sm font-semibold leading-relaxed text-foreground">
            {children}
        </p>
    );
}

const DUMMY_PROFILE = {
    name: "Sarah Johnson",
    image: "/images/profile/profile.png",
    email: "sarah@patient.mend.app",
    phone: "+1 555 123 4567",
    address: {
        lin1: "142 Ember Street",
        lin2: "New York, NY 10001",
    },
    gender: "Female",
    dob: "1994-03-12",
    medicalInfo: {
        bloodType: "O+",
        allergies: "Penicillin",
        chronicConditions: "None reported",
    },
};

export default function ProfilePage() {
    const [userData, setUserData] = useState(DUMMY_PROFILE);
    const [isEdit, setIsEdit] = useState(false);

    const handleSave = () => {
        setIsEdit(false);
    };

    return (
        <div className="container max-w-3xl px-6 py-14">
            <div className="mb-8 space-y-1">
                <p className="label-caps text-accent">Account</p>
                <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-foreground">
                    My Profile
                </h1>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
                {/* Header Banner */}
                <div className="relative bg-(image:--grad-primary) px-8 py-10">
                    <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-accent/30 blur-[60px]" />

                    <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row">
                        <div className="relative">
                            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-white/30 shadow-xl">
                                <Image
                                    src={userData.image}
                                    alt={userData.name}
                                    width={96}
                                    height={96}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            {isEdit && (
                                <button
                                    type="button"
                                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-accent shadow-md transition-transform duration-200 hover:scale-110"
                                    aria-label="Change avatar"
                                >
                                    <Camera size={14} className="text-white" />
                                </button>
                            )}
                        </div>

                        <div className="flex-1 space-y-1.5 text-center sm:text-left">
                            {isEdit ? (
                                <input
                                    type="text"
                                    value={userData.name}
                                    onChange={(e) => setUserData((p) => ({ ...p, name: e.target.value }))}
                                    className="w-full rounded-xl border border-white/30 bg-white/20 px-4 py-1.5 text-xl font-bold text-white placeholder-white/60 outline-none focus:bg-white/30 sm:w-72"
                                    placeholder="Your name"
                                />
                            ) : (
                                <h2 className="text-2xl font-bold text-white">{userData.name}</h2>
                            )}
                            <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-white/75 sm:justify-start">
                                <Mail size={13} />
                                {userData.email}
                            </p>
                        </div>

                        <div>
                            {isEdit ? (
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    className="flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-primary shadow-lg transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                                >
                                    <Save size={15} />
                                    Save changes
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setIsEdit(true)}
                                    className="flex items-center gap-2 rounded-full border-[1.5px] border-white/35 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white/90 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                                >
                                    <Edit2 size={14} />
                                    Edit profile
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Body */}
                <div className="divide-y divide-border px-8 py-8">
                    <section className="space-y-5 pb-8">
                        <h3 className="label-caps border-b border-border pb-3">
                            Contact Information
                        </h3>

                        <FieldRow icon={Phone} label="Phone">
                            {isEdit ? (
                                <EditableInput
                                    value={userData.phone}
                                    onChange={(e) => setUserData((p) => ({ ...p, phone: e.target.value }))}
                                    placeholder="+1 000 000 0000"
                                />
                            ) : (
                                <ReadValue>{userData.phone}</ReadValue>
                            )}
                        </FieldRow>

                        <FieldRow icon={MapPin} label="Address">
                            {isEdit ? (
                                <div className="space-y-2">
                                    <EditableInput
                                        value={userData.address.lin1}
                                        onChange={(e) =>
                                            setUserData((p) => ({
                                                ...p,
                                                address: { ...p.address, lin1: e.target.value },
                                            }))
                                        }
                                        placeholder="Address line 1"
                                    />
                                    <EditableInput
                                        value={userData.address.lin2}
                                        onChange={(e) =>
                                            setUserData((p) => ({
                                                ...p,
                                                address: { ...p.address, lin2: e.target.value },
                                            }))
                                        }
                                        placeholder="Address line 2"
                                    />
                                </div>
                            ) : (
                                <ReadValue>
                                    {userData.address.lin1}
                                    <br />
                                    {userData.address.lin2}
                                </ReadValue>
                            )}
                        </FieldRow>
                    </section>

                    <section className="space-y-5 pt-8">
                        <h3 className="label-caps border-b border-border pb-3">
                            Basic Information
                        </h3>

                        <FieldRow icon={Smile} label="Gender">
                            {isEdit ? (
                                <select
                                    value={userData.gender}
                                    onChange={(e) => setUserData((p) => ({ ...p, gender: e.target.value }))}
                                    className="input-premium cursor-pointer"
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Prefer not to say">Prefer not to say</option>
                                </select>
                            ) : (
                                <ReadValue>{userData.gender}</ReadValue>
                            )}
                        </FieldRow>

                        <FieldRow icon={Calendar} label="Date of Birth">
                            {isEdit ? (
                                <EditableInput
                                    type="date"
                                    value={userData.dob}
                                    onChange={(e) => setUserData((p) => ({ ...p, dob: e.target.value }))}
                                />
                            ) : (
                                <ReadValue>
                                    {new Date(userData.dob).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </ReadValue>
                            )}
                        </FieldRow>
                    </section>

                    <section className="space-y-5 pt-8">
                        <h3 className="label-caps border-b border-border pb-3">
                            Medical Information
                        </h3>

                        <FieldRow icon={Activity} label="Blood Type">
                            {isEdit ? (
                                <select
                                    value={userData.medicalInfo.bloodType}
                                    onChange={(e) =>
                                        setUserData((p) => ({
                                            ...p,
                                            medicalInfo: { ...p.medicalInfo, bloodType: e.target.value },
                                        }))
                                    }
                                    className="input-premium cursor-pointer"
                                >
                                    <option value="">Select Blood Type</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            ) : (
                                <ReadValue>{userData.medicalInfo.bloodType || "Not specified"}</ReadValue>
                            )}
                        </FieldRow>

                        <FieldRow icon={AlertTriangle} label="Allergies">
                            {isEdit ? (
                                <EditableInput
                                    value={userData.medicalInfo.allergies}
                                    onChange={(e) =>
                                        setUserData((p) => ({
                                            ...p,
                                            medicalInfo: { ...p.medicalInfo, allergies: e.target.value },
                                        }))
                                    }
                                    placeholder="e.g., Peanuts, Penicillin (leave blank if none)"
                                />
                            ) : (
                                <ReadValue>{userData.medicalInfo.allergies || "None reported"}</ReadValue>
                            )}
                        </FieldRow>

                        <FieldRow icon={Stethoscope} label="Chronic Conditions">
                            {isEdit ? (
                                <EditableInput
                                    value={userData.medicalInfo.chronicConditions}
                                    onChange={(e) =>
                                        setUserData((p) => ({
                                            ...p,
                                            medicalInfo: { ...p.medicalInfo, chronicConditions: e.target.value },
                                        }))
                                    }
                                    placeholder="e.g., Asthma, Diabetes (leave blank if none)"
                                />
                            ) : (
                                <ReadValue>{userData.medicalInfo.chronicConditions || "None reported"}</ReadValue>
                            )}
                        </FieldRow>
                    </section>
                </div>
            </div>
        </div>
    );
}