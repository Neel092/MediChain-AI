import { supabase } from '../config/supabase.js';

export const getRecords = async (req, res) => {
  try {
    const { data, error } = await supabase.from('records').select('*');
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createRecord = async (req, res) => {
  try {
    const { data, error } = await supabase.from('records').insert([req.body]).select();
    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
