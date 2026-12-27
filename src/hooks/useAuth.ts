import { useState, useEffect, useCallback } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export interface StudentProfile {
  id: string
  display_name: string
  school_name: string
  form_level: 4 | 5
  updated_at?: string
}

export interface AuthActionResult {
  error: string | null
  needsEmailConfirmation?: boolean
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<StudentProfile | null>(null)
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured)

  const fetchProfile = useCallback(async (userId: string) => {
    if (!supabase) return
    const { data, error } = await supabase
      .from('student_profiles')
      .select('id, display_name, school_name, form_level, updated_at')
      .eq('id', userId)
      .maybeSingle()

    if (!error && data) {
      setProfile({
        id: data.id,
        display_name: data.display_name,
        school_name: data.school_name ?? '',
        form_level: data.form_level === 4 ? 4 : 5,
        updated_at: data.updated_at,
      })
    } else {
      setProfile(null)
    }
  }, [])

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }

    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const sessionUser = data.session?.user ?? null
      setUser(sessionUser)
      if (sessionUser) {
        fetchProfile(sessionUser.id).finally(() => {
          if (active) setLoading(false)
        })
      } else {
        setLoading(false)
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null
      setUser(nextUser)
      if (nextUser) {
        fetchProfile(nextUser.id)
      } else {
        setProfile(null)
      }
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [fetchProfile])

  const signUp = useCallback(
    async (params: {
      email: string
      password: string
      displayName: string
      schoolName: string
      formLevel: 4 | 5
    }): Promise<AuthActionResult> => {
      if (!supabase) return { error: 'Supabase belum dikonfigurasi.' }

      const { data, error } = await supabase.auth.signUp({
        email: params.email.trim(),
        password: params.password,
        options: {
          data: {
            display_name: params.displayName.trim(),
            school_name: params.schoolName.trim(),
            form_level: params.formLevel,
          },
        },
      })

      if (error) return { error: error.message }

      const createdUser = data.user
      if (createdUser && data.session) {
        await supabase.from('student_profiles').upsert(
          {
            id: createdUser.id,
            display_name: params.displayName.trim(),
            school_name: params.schoolName.trim(),
            form_level: params.formLevel,
          },
          { onConflict: 'id' }
        )
        await fetchProfile(createdUser.id)
        return { error: null, needsEmailConfirmation: false }
      }

      return { error: null, needsEmailConfirmation: true }
    },
    [fetchProfile]
  )

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      if (!supabase) return { error: 'Supabase belum dikonfigurasi.' }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (error) return { error: error.message }

      if (data.user) {
        // Ensure profile row exists if created via email confirmation
        const meta = data.user.user_metadata ?? {}
        const { data: existing } = await supabase
          .from('student_profiles')
          .select('id')
          .eq('id', data.user.id)
          .maybeSingle()

        if (!existing) {
          const fallbackName =
            typeof meta.display_name === 'string' && meta.display_name.trim().length >= 2
              ? meta.display_name.trim()
              : (data.user.email?.split('@')[0] ?? 'Pelajar SPM')
          await supabase.from('student_profiles').upsert(
            {
              id: data.user.id,
              display_name: fallbackName,
              school_name: typeof meta.school_name === 'string' ? meta.school_name : '',
              form_level: meta.form_level === 4 ? 4 : 5,
            },
            { onConflict: 'id' }
          )
        }
        await fetchProfile(data.user.id)
      }

      return { error: null }
    },
    [fetchProfile]
  )

  const updateProfile = useCallback(
    async (updates: {
      displayName: string
      schoolName: string
      formLevel: 4 | 5
    }): Promise<AuthActionResult> => {
      if (!supabase || !user) return { error: 'Anda belum log masuk.' }

      const { error } = await supabase.from('student_profiles').upsert(
        {
          id: user.id,
          display_name: updates.displayName.trim(),
          school_name: updates.schoolName.trim(),
          form_level: updates.formLevel,
        },
        { onConflict: 'id' }
      )
      if (error) return { error: error.message }
      await fetchProfile(user.id)
      return { error: null }
    },
    [user, fetchProfile]
  )

  const signOut = useCallback(async () => {
    if (!supabase) return
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }, [])

  return {
    isConfigured: isSupabaseConfigured,
    user,
    profile,
    loading,
    signUp,
    signIn,
    updateProfile,
    signOut,
  }
}
