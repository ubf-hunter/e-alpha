import { supabase } from "../lib/supabase";

export interface School {
  id: string;
  name: string;
  type: "college" | "lycee";
  city: string;
}

// Fetch all schools ordered by type and name
export async function fetchSchools(): Promise<School[]> {
  const { data, error } = await supabase
    .from("schools")
    .select("*")
    .order("type")
    .order("name");

  if (error || !data) return [];
  return data;
}

// Sign up with username (pseudo) and password
export async function signUp(
  username: string,
  password: string,
  fullName: string,
  schoolId: string
): Promise<{ success: boolean; error?: string; userId?: string }> {
  // Use a fictitious email derived from username
  const email = `${username.toLowerCase().trim()}@alpha-app.local`;

  // 1. Create auth user in Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    // Handle duplicate username
    if (authError.message.includes("already registered")) {
      return { success: false, error: "USERNAME_TAKEN" };
    }
    return { success: false, error: authError.message };
  }

  if (!authData.user) {
    return { success: false, error: "SIGNUP_FAILED" };
  }

  const userId = authData.user.id;

  // 2. Create user profile in our user_profiles table
  const { error: profileError } = await supabase.from("user_profiles").insert({
    device_id: userId,
    auth_id: userId,
    username: username.toLowerCase().trim(),
    full_name: fullName.trim(),
    display_name: fullName.trim(),
    school_id: schoolId,
  });

  if (profileError) {
    // If profile creation fails, still return success (auth user exists)
    console.error("Profile creation error:", profileError);
  }

  return { success: true, userId };
}

// Sign in with username and password
export async function signIn(
  username: string,
  password: string
): Promise<{ success: boolean; error?: string; userId?: string }> {
  const email = `${username.toLowerCase().trim()}@alpha-app.local`;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (error.message.includes("Invalid login credentials")) {
      return { success: false, error: "INVALID_CREDENTIALS" };
    }
    return { success: false, error: error.message };
  }

  if (!data.user) {
    return { success: false, error: "SIGNIN_FAILED" };
  }

  return { success: true, userId: data.user.id };
}

// Sign out
export async function signOut(): Promise<boolean> {
  const { error } = await supabase.auth.signOut();
  return !error;
}

// Get current session
export async function getSession() {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

// Check if username is available
export async function checkUsernameAvailable(username: string): Promise<boolean> {
  const { data } = await supabase
    .from("user_profiles")
    .select("id")
    .eq("username", username.toLowerCase().trim())
    .single();

  return !data; // Available if no data found
}
