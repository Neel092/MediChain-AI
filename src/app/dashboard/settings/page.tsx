"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { fetcher } from "@/lib/utils";
import { 
    User, Mail, Wallet, Shield, Bell, 
    Moon, Sun, CheckCircle2, AlertCircle, Save 
} from "lucide-react";

export default function SettingsPage() {
    const { user } = useAuth();
    const [name, setName] = useState(user?.name || "");
    const [specialty, setSpecialty] = useState(user?.specialty || "");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSave = async () => {
        setLoading(true);
        setError("");
        setSuccess(false);
        try {
            const updated = await fetcher(`/api/user/profile/${user?.id}`, {
                method: "PATCH",
                body: JSON.stringify({ name, specialty }),
            });
            if (updated) {
                setSuccess(true);
                // In a real app, you'd update the context here
            }
        } catch (err: any) {
            setError(err.message || "Failed to update settings");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6"
        >
            <div>
                <h2 className="text-2xl font-bold dark:text-white text-slate-900">Settings</h2>
                <p className="text-slate-400 text-sm mt-1">Manage your profile and account preferences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Profile Section */}
                <div className="md:col-span-2 space-y-6">
                    <div className="glass-card p-6 rounded-2xl space-y-5">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                                <User className="w-5 h-5 text-teal-400" />
                            </div>
                            <h3 className="font-semibold dark:text-white text-slate-900">Personal Information</h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div className="space-y-1.5">
                                <label className="section-label">Full Name</label>
                                <input
                                    type="text"
                                    className="glass-input"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="section-label">Email Address</label>
                                <div className="glass-input opacity-50 cursor-not-allowed flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {user?.email}
                                </div>
                                <p className="text-[10px] text-slate-500 italic">Email cannot be changed in dev mode</p>
                            </div>

                            {user?.role === "doctor" && (
                                <div className="space-y-1.5">
                                    <label className="section-label">Medical Specialty</label>
                                    <input
                                        type="text"
                                        className="glass-input"
                                        value={specialty}
                                        onChange={(e) => setSpecialty(e.target.value)}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Security & Wallet */}
                    <div className="glass-card p-6 rounded-2xl space-y-5">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                <Shield className="w-5 h-5 text-blue-400" />
                            </div>
                            <h3 className="font-semibold dark:text-white text-slate-900">Security & Wallet</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="row-item p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Wallet className="w-5 h-5 text-slate-400" />
                                    <div>
                                        <div className="text-sm font-semibold dark:text-white text-slate-900">Connected Wallet</div>
                                        <div className="text-xs text-slate-500 font-mono mt-0.5">{user?.walletAddress}</div>
                                    </div>
                                </div>
                                <div className="badge badge-active text-[10px]">Verified</div>
                            </div>

                            <div className="row-item p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Bell className="w-5 h-5 text-slate-400" />
                                    <div>
                                        <div className="text-sm font-semibold dark:text-white text-slate-900">Push Notifications</div>
                                        <div className="text-xs text-slate-500 mt-0.5">Receive alerts for health records & AI insights</div>
                                    </div>
                                </div>
                                <div className="w-10 h-5 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center px-1">
                                    <div className="w-3 h-3 rounded-full bg-teal-400 translate-x-5" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Save Card */}
                <div className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl sticky top-6">
                        <h4 className="text-sm font-semibold dark:text-white text-slate-900 mb-4">Account Actions</h4>
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="w-full btn-primary py-2.5 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? (
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            Save Changes
                        </button>

                        {success && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center gap-2 text-emerald-400 text-xs">
                                <CheckCircle2 className="w-4 h-4" />
                                Settings saved successfully!
                            </motion.div>
                        )}

                        {error && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-xl bg-red-400/10 border border-red-400/20 flex items-center gap-2 text-red-400 text-xs">
                                <AlertCircle className="w-4 h-4" />
                                {error}
                            </motion.div>
                        )}

                        <div className="separator my-4" />

                        <button className="w-full py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-400/10 transition-colors">
                            Deactivate Account
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
