import { supabase } from "../config/supabase";

export const getStudents = async () => {
  const { data, error } = await supabase
    .from('Student')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }  
  return data;
};

export const createStudent = async (student) => {
  const { data, error } = await supabase
    .from('Student')
    .insert([student])
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const updateStudent = async (id, student) => {
  const { data, error } = await supabase
    .from('Student')
    .update(student)
    .eq('student_id', id)
    .select();

  if (error) {
    throw new Error(error.message);
  }
  return data;
};