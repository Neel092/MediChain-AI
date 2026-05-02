import { supabase } from '../config/supabase.js';

export const getUserProfile = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, email, name, role, avatar, walletAddress, specialty, theme_preference')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateProfile = async (req, res) => {
  const { name, theme_preference, specialty } = req.body;
  try {
    const { data, error } = await supabase
      .from('users')
      .update({ name, theme_preference, specialty })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
