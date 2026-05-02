import { supabase } from '../config/supabase.js';

// Memory store for development fallback
const memoryUsers = [];

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Try Supabase
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .eq('password', password)
            .single();

        if (!error && user) {
            return res.json(user);
        }

        // 2. Try Memory Store (for newly registered users in dev)
        const memoryUser = memoryUsers.find(u => u.email === email && u.password === password);
        if (memoryUser) {
            return res.json(memoryUser);
        }

        // 3. Try Hardcoded Demo Fallback
        if (email === 'patient@medichain.io' && password === 'patient123') {
            return res.json({
                email: "patient@medichain.io",
                role: "patient",
                name: "Om Mali",
                id: "P001",
                avatar: "AM",
                walletAddress: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
            });
        }
        if (email === 'doctor@medichain.io' && password === 'doctor123') {
            return res.json({
                email: "doctor@medichain.io",
                role: "doctor",
                name: "Dr. Neel Patil",
                id: "D001",
                avatar: "SS",
                walletAddress: "0x9f8e7d6c5b4a3210fedcba0987654321fedcba09",
                specialty: "Cardiologist",
            });
        }

        return res.status(401).json({ error: 'Invalid credentials' });
    } catch (err) {
        console.error('Login Error:', err.message);
        res.status(500).json({ error: err.message });
    }
};

export const register = async (req, res) => {
    const { email, password, role, name, specialty } = req.body;

    try {
        const id = `U${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
        const avatar = name.split(' ').map(n => n[0]).join('').toUpperCase();
        const walletAddress = `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;

        const newUser = {
            id,
            email,
            password,
            role,
            name,
            avatar,
            walletAddress,
            specialty: role === 'doctor' ? specialty : null,
            created_at: new Date().toISOString(),
        };

        // Try saving to Supabase
        const { data, error } = await supabase
            .from('users')
            .insert([newUser])
            .select()
            .single();

        if (error) {
            console.warn('Supabase Insert Error (falling back to memory):', error.message);
            // Fallback: Save to memory for the current session if DB isn't ready
            if (memoryUsers.some(u => u.email === email)) {
                return res.status(400).json({ error: 'Email already in use' });
            }
            memoryUsers.push(newUser);
            return res.status(201).json(newUser);
        }

        res.status(201).json(data);
    } catch (err) {
        console.error('Register Error:', err.message);
        res.status(500).json({ error: err.message });
    }
};
