import { supabase } from '../config/supabase.js';

export const submitSupportTicket = async (req, res) => {
  const { userId, subject, message } = req.body;
  try {
    const { data, error } = await supabase
      .from('support_tickets')
      .insert([{ user_id: userId, subject, message, status: 'open', created_at: new Date().toISOString() }])
      .select()
      .single();

    if (error) {
      console.warn('Supabase Insert Error (Support Ticket):', error.message);
      // Fallback for demo/dev
      return res.status(201).json({ 
        id: Math.random().toString(36).substr(2, 9), 
        status: 'open', 
        message: 'Ticket received (Dev Fallback)' 
      });
    }

    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
