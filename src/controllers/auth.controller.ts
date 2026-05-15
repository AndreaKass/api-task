import { Request, Response } from 'express';
import { supabase } from '../config/database';

export const register = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  const { data, error } =
    await supabase.auth.signUp({
      email,
      password
    });

  if (error) throw error;

  res.status(201).json({
    success: true,
    message: 'Registro exitoso',
    data: {
      id: data.user?.id,
      email: data.user?.email
    }
  });
};

export const login = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  const { data, error } =
    await supabase.auth.signInWithPassword({
      email,
      password
    });

  if (error) throw error;

  res.json({
    success: true,
    token: data.session?.access_token,
    expires_in: data.session?.expires_in
  });
};