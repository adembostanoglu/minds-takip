export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  private: {
    Tables: {
      attendance_public_holidays: {
        Row: {
          day_fraction: number
          holiday_date: string
          holiday_name: string
          source: string
          starts_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          day_fraction: number
          holiday_date: string
          holiday_name: string
          source?: string
          starts_at?: string | null
          updated_at?: string
        }
        Update: {
          day_fraction?: number
          holiday_date?: string
          holiday_name?: string
          source?: string
          starts_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      instagram_connections: {
        Row: {
          access_token: string
          connected_at: string
          connected_by: string | null
          firm_id: string
          granted_assets: NonNullable<Json>
          granted_scopes: NonNullable<Json>
          instagram_account_id: string
          instagram_name: string | null
          instagram_username: string | null
          meta_system_user_id: string | null
          page_id: string | null
          page_name: string | null
          token_expires_at: string | null
          token_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          connected_at?: string
          connected_by?: string | null
          firm_id: string
          granted_assets?: NonNullable<Json>
          granted_scopes?: NonNullable<Json>
          instagram_account_id: string
          instagram_name?: string | null
          instagram_username?: string | null
          meta_system_user_id?: string | null
          page_id?: string | null
          page_name?: string | null
          token_expires_at?: string | null
          token_type?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          connected_at?: string
          connected_by?: string | null
          firm_id?: string
          granted_assets?: NonNullable<Json>
          granted_scopes?: NonNullable<Json>
          instagram_account_id?: string
          instagram_name?: string | null
          instagram_username?: string | null
          meta_system_user_id?: string | null
          page_id?: string | null
          page_name?: string | null
          token_expires_at?: string | null
          token_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      instagram_oauth_states: {
        Row: {
          created_at: string
          expires_at: string
          firm_id: string
          requested_by: string
          state: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          firm_id: string
          requested_by: string
          state?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          firm_id?: string
          requested_by?: string
          state?: string
        }
        Relationships: []
      }
      performance_person_config: {
        Row: {
          close_weight: number
          core_weight: number
          extra_bonus_max: number
          load_factor: number
          person_id: string
          responsibility_summary: string | null
          role_weights: NonNullable<Json>
          shoot_target_units: number
          shoot_weight: number
          team_shoot_multiplier: number
          timing_weight: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          close_weight?: number
          core_weight?: number
          extra_bonus_max?: number
          load_factor?: number
          person_id: string
          responsibility_summary?: string | null
          role_weights?: NonNullable<Json>
          shoot_target_units?: number
          shoot_weight?: number
          team_shoot_multiplier?: number
          timing_weight?: number
          updated_at?: string
        }
        Update: {
          close_weight?: number
          core_weight?: number
          extra_bonus_max?: number
          load_factor?: number
          person_id?: string
          responsibility_summary?: string | null
          role_weights?: NonNullable<Json>
          shoot_target_units?: number
          shoot_weight?: number
          team_shoot_multiplier?: number
          timing_weight?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_performance_month: {
        Args: { p_month: string }
        Returns: {
          core_score: number
          details: Json
          eligible: boolean
          extra_score: number
          full_name: string
          person_id: string
          shoot_score: number
          timing_score: number
          total_score: number
        }[]
      }
      calculate_performance_month_v2: {
        Args: { p_month: string }
        Returns: {
          close_score: number
          continuity_score: number
          core_score: number
          details: Json
          eligible: boolean
          extra_score: number
          full_name: string
          person_id: string
          timing_score: number
          total_score: number
        }[]
      }
      finalize_performance_month: {
        Args: { p_month: string }
        Returns: undefined
      }
      firm_content_inactivity_rows: {
        Args: { p_month: string }
        Returns: {
          firm_id: string
          firm_name: string
          full_name: string
          inactivity_days: number
          last_activity_date: string
          pending_units: number
          person_id: string
          responsibility: string
          threshold_level: string
        }[]
      }
      generate_shift_briefing: {
        Args: { p_kind: string; p_uid: string }
        Returns: number
      }
      generate_user_reminders: { Args: { p_uid: string }; Returns: number }
      package_pace_rows: {
        Args: { p_month: string }
        Returns: {
          actual_pct: number
          done_units: number
          exemption_reason: string
          expected_by_now: number
          expected_pct: number
          expected_units: number
          firm_id: string
          firm_name: string
          full_name: string
          gap_pct: number
          is_exempt: boolean
          level: string
          person_id: string
          remaining_units: number
          responsibility: string
        }[]
      }
      performance_continuity_rows: {
        Args: { p_month: string }
        Returns: {
          continuity_factor: number
          exemption_reason: string
          firm_id: string
          firm_name: string
          full_name: string
          inactivity_days: number
          is_complete: boolean
          is_exempt: boolean
          last_activity_date: string
          pending_units: number
          person_id: string
          responsibility: string
        }[]
      }
      seed_saturday_duty_rotation: {
        Args: { p_from: string; p_to: string }
        Returns: number
      }
      snapshot_assignments: { Args: { p_month: string }; Returns: undefined }
      sync_official_holiday_statuses: {
        Args: { p_from: string; p_to: string }
        Returns: number
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          description: string
          entity_id: string | null
          entity_type: string
          firm_id: string | null
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          description: string
          entity_id?: string | null
          entity_type: string
          firm_id?: string | null
          id?: number
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          description?: string
          entity_id?: string | null
          entity_type?: string
          firm_id?: string | null
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_log_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      agenda_event_assignees: {
        Row: {
          created_at: string
          event_id: string
          person_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          person_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_event_assignees_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "agenda_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_event_assignees_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      agenda_events: {
        Row: {
          converted_shoot_id: string | null
          created_at: string
          created_by: string
          end_time: string | null
          event_date: string
          event_type: string
          external_client_name: string | null
          firm_id: string | null
          id: string
          location: string | null
          notes: string | null
          start_time: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          converted_shoot_id?: string | null
          created_at?: string
          created_by: string
          end_time?: string | null
          event_date: string
          event_type?: string
          external_client_name?: string | null
          firm_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_time?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          converted_shoot_id?: string | null
          created_at?: string
          created_by?: string
          end_time?: string | null
          event_date?: string
          event_type?: string
          external_client_name?: string | null
          firm_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_time?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_events_converted_shoot_id_fkey"
            columns: ["converted_shoot_id"]
            isOneToOne: false
            referencedRelation: "shoots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agenda_events_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      annual_leave_balances: {
        Row: {
          carryover_days: number
          created_at: string
          created_by: string | null
          entitlement_days: number
          id: string
          leave_year: number
          note: string | null
          person_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          carryover_days?: number
          created_at?: string
          created_by?: string | null
          entitlement_days?: number
          id?: string
          leave_year: number
          note?: string | null
          person_id: string
          updated_at?: string
        }
        Update: {
          carryover_days?: number
          created_at?: string
          created_by?: string | null
          entitlement_days?: number
          id?: string
          leave_year?: number
          note?: string | null
          person_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "annual_leave_balances_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_leave_balances_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      annual_leave_entries: {
        Row: {
          created_at: string
          created_by: string
          days_used: number
          end_date: string
          id: string
          leave_year: number
          note: string | null
          person_id: string
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          days_used: number
          end_date: string
          id?: string
          leave_year: number
          note?: string | null
          person_id: string
          start_date: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          days_used?: number
          end_date?: string
          id?: string
          leave_year?: number
          note?: string | null
          person_id?: string
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "annual_leave_entries_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annual_leave_entries_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      app_notifications: {
        Row: {
          archived_at: string | null
          body: string | null
          created_at: string
          dedupe_key: string | null
          id: string
          read_at: string | null
          record_id: string | null
          title: string
          type: string
          user_id: string
          view_name: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          body?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          read_at?: string | null
          record_id?: string | null
          title: string
          type?: string
          user_id: string
          view_name?: string | null
        }
        Update: {
          archived_at?: string | null
          body?: string | null
          created_at?: string
          dedupe_key?: string | null
          id?: string
          read_at?: string | null
          record_id?: string | null
          title?: string
          type?: string
          user_id?: string
          view_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_audit_log: {
        Row: {
          action: string
          change_reason: string | null
          changed_at: string
          changed_by: string | null
          id: number
          new_data: Json | null
          old_data: Json | null
          person_id: string | null
          row_id: string | null
          table_name: string
          work_date: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          change_reason?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: number
          new_data?: Json | null
          old_data?: Json | null
          person_id?: string | null
          row_id?: string | null
          table_name: string
          work_date?: string | null
        }
        Update: {
          action?: string
          change_reason?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: number
          new_data?: Json | null
          old_data?: Json | null
          person_id?: string | null
          row_id?: string | null
          table_name?: string
          work_date?: string | null
        }
        Relationships: []
      }
      attendance_day_status: {
        Row: {
          annual_leave_entry_id: string | null
          created_at: string
          created_by: string | null
          day_fraction: number
          id: string
          note: string | null
          person_id: string
          status: string
          status_date: string
        }
        ComputedFields: never
        Insert: {
          annual_leave_entry_id?: string | null
          created_at?: string
          created_by?: string | null
          day_fraction?: number
          id?: string
          note?: string | null
          person_id: string
          status: string
          status_date: string
        }
        Update: {
          annual_leave_entry_id?: string | null
          created_at?: string
          created_by?: string | null
          day_fraction?: number
          id?: string
          note?: string | null
          person_id?: string
          status?: string
          status_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_day_status_annual_leave_entry_id_fkey"
            columns: ["annual_leave_entry_id"]
            isOneToOne: false
            referencedRelation: "annual_leave_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_day_status_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_day_status_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_intraday_leave_entries: {
        Row: {
          created_at: string
          created_by: string | null
          end_at: string | null
          id: string
          leave_type: string
          note: string | null
          person_id: string
          start_at: string
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_at?: string | null
          id?: string
          leave_type: string
          note?: string | null
          person_id: string
          start_at: string
          updated_at?: string
          work_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_at?: string | null
          id?: string
          leave_type?: string
          note?: string | null
          person_id?: string
          start_at?: string
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_intraday_leave_entries_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_intraday_leave_entries_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_month_locks: {
        Row: {
          locked: boolean
          locked_at: string | null
          locked_by: string | null
          month: string
          reason: string | null
          unlocked_at: string | null
          unlocked_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          locked?: boolean
          locked_at?: string | null
          locked_by?: string | null
          month: string
          reason?: string | null
          unlocked_at?: string | null
          unlocked_by?: string | null
          updated_at?: string
        }
        Update: {
          locked?: boolean
          locked_at?: string | null
          locked_by?: string | null
          month?: string
          reason?: string | null
          unlocked_at?: string | null
          unlocked_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_month_locks_locked_by_fkey"
            columns: ["locked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_month_locks_unlocked_by_fkey"
            columns: ["unlocked_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_overtime_entries: {
        Row: {
          approved: boolean
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string
          end_time: string
          id: string
          note: string | null
          person_id: string
          start_time: string
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by: string
          end_time: string
          id?: string
          note?: string | null
          person_id: string
          start_time: string
          updated_at?: string
          work_date: string
        }
        Update: {
          approved?: boolean
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string
          end_time?: string
          id?: string
          note?: string | null
          person_id?: string
          start_time?: string
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_overtime_entries_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_overtime_entries_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_overtime_entries_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_records: {
        Row: {
          admin_note: string | null
          clock_in: string | null
          clock_out: string | null
          created_at: string
          id: string
          mode: string
          note: string | null
          overtime_approved: boolean
          overtime_approved_at: string | null
          overtime_approved_by: string | null
          overtime_note: string | null
          person_id: string
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          clock_in?: string | null
          clock_out?: string | null
          created_at?: string
          id?: string
          mode?: string
          note?: string | null
          overtime_approved?: boolean
          overtime_approved_at?: string | null
          overtime_approved_by?: string | null
          overtime_note?: string | null
          person_id: string
          updated_at?: string
          work_date: string
        }
        Update: {
          admin_note?: string | null
          clock_in?: string | null
          clock_out?: string | null
          created_at?: string
          id?: string
          mode?: string
          note?: string | null
          overtime_approved?: boolean
          overtime_approved_at?: string | null
          overtime_approved_by?: string | null
          overtime_note?: string | null
          person_id?: string
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_overtime_approved_by_fkey"
            columns: ["overtime_approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_saturday_duty: {
        Row: {
          created_at: string
          created_by: string | null
          duty_date: string
          id: string
          note: string | null
          person_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          duty_date: string
          id?: string
          note?: string | null
          person_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          duty_date?: string
          id?: string
          note?: string | null
          person_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_saturday_duty_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_saturday_duty_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_settings: {
        Row: {
          afternoon_break_end: string
          afternoon_break_start: string
          hourly_divisor_days: number
          hourly_divisor_hours: number
          id: number
          late_baseline: string
          late_deduction_multiplier: number
          late_trigger: string
          lunch_end: string
          lunch_start: string
          morning_break_end: string
          morning_break_start: string
          saturday_end: string
          saturday_overtime_trigger: string
          saturday_start: string
          timezone: string
          updated_at: string
          updated_by: string | null
          weekday_end: string
          weekday_overtime_baseline: string
          weekday_overtime_trigger: string
          weekday_start: string
        }
        ComputedFields: never
        Insert: {
          afternoon_break_end?: string
          afternoon_break_start?: string
          hourly_divisor_days?: number
          hourly_divisor_hours?: number
          id?: number
          late_baseline?: string
          late_deduction_multiplier?: number
          late_trigger?: string
          lunch_end?: string
          lunch_start?: string
          morning_break_end?: string
          morning_break_start?: string
          saturday_end?: string
          saturday_overtime_trigger?: string
          saturday_start?: string
          timezone?: string
          updated_at?: string
          updated_by?: string | null
          weekday_end?: string
          weekday_overtime_baseline?: string
          weekday_overtime_trigger?: string
          weekday_start?: string
        }
        Update: {
          afternoon_break_end?: string
          afternoon_break_start?: string
          hourly_divisor_days?: number
          hourly_divisor_hours?: number
          id?: number
          late_baseline?: string
          late_deduction_multiplier?: number
          late_trigger?: string
          lunch_end?: string
          lunch_start?: string
          morning_break_end?: string
          morning_break_start?: string
          saturday_end?: string
          saturday_overtime_trigger?: string
          saturday_start?: string
          timezone?: string
          updated_at?: string
          updated_by?: string | null
          weekday_end?: string
          weekday_overtime_baseline?: string
          weekday_overtime_trigger?: string
          weekday_start?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      carryover_completions: {
        Row: {
          completed_date: string
          completed_month: string
          created_at: string
          created_by: string
          firm_id: string
          id: string
          notes: string | null
          person_id: string
          quantity: number
          source_month: string
          type: Database["public"]["Enums"]["work_type"]
        }
        ComputedFields: never
        Insert: {
          completed_date: string
          completed_month: string
          created_at?: string
          created_by: string
          firm_id: string
          id?: string
          notes?: string | null
          person_id: string
          quantity: number
          source_month: string
          type: Database["public"]["Enums"]["work_type"]
        }
        Update: {
          completed_date?: string
          completed_month?: string
          created_at?: string
          created_by?: string
          firm_id?: string
          id?: string
          notes?: string | null
          person_id?: string
          quantity?: number
          source_month?: string
          type?: Database["public"]["Enums"]["work_type"]
        }
        Relationships: [
          {
            foreignKeyName: "carryover_completions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carryover_completions_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carryover_completions_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      content_shares: {
        Row: {
          created_at: string
          created_by: string
          id: string
          notes: string | null
          platform: string
          quantity: number
          share_date: string
          shared_by: string
          updated_at: string
          work_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          notes?: string | null
          platform?: string
          quantity?: number
          share_date?: string
          shared_by: string
          updated_at?: string
          work_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          notes?: string | null
          platform?: string
          quantity?: number
          share_date?: string
          shared_by?: string
          updated_at?: string
          work_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_shares_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_shares_shared_by_fkey"
            columns: ["shared_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_shares_work_id_fkey"
            columns: ["work_id"]
            isOneToOne: false
            referencedRelation: "works"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_month_awards: {
        Row: {
          awarded_at: string
          display_month: string
          performance_month: string
          person_id: string
          score: number
        }
        ComputedFields: never
        Insert: {
          awarded_at?: string
          display_month: string
          performance_month: string
          person_id: string
          score: number
        }
        Update: {
          awarded_at?: string
          display_month?: string
          performance_month?: string
          person_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_month_awards_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      extra_work_history: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          extra_work_id: string
          from_status: string | null
          id: string
          target_person_id: string | null
          title_snapshot: string | null
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          extra_work_id: string
          from_status?: string | null
          id?: string
          target_person_id?: string | null
          title_snapshot?: string | null
          to_status?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          extra_work_id?: string
          from_status?: string | null
          id?: string
          target_person_id?: string | null
          title_snapshot?: string | null
          to_status?: string | null
        }
        Relationships: []
      }
      extra_works: {
        Row: {
          completed_at: string | null
          completion_note: string | null
          created_at: string
          created_by: string | null
          due_date: string | null
          external_client_name: string | null
          extra_work_type: string
          firm_id: string | null
          id: string
          kind: Database["public"]["Enums"]["extra_kind"]
          month: string
          notes: string | null
          person_id: string
          quantity: number
          source: Database["public"]["Enums"]["extra_source"]
          started_at: string | null
          submitted_at: string | null
          task_status: string
          title: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completion_note?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          external_client_name?: string | null
          extra_work_type?: string
          firm_id?: string | null
          id?: string
          kind: Database["public"]["Enums"]["extra_kind"]
          month: string
          notes?: string | null
          person_id: string
          quantity?: number
          source?: Database["public"]["Enums"]["extra_source"]
          started_at?: string | null
          submitted_at?: string | null
          task_status?: string
          title: string
          work_date?: string
        }
        Update: {
          completed_at?: string | null
          completion_note?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          external_client_name?: string | null
          extra_work_type?: string
          firm_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["extra_kind"]
          month?: string
          notes?: string | null
          person_id?: string
          quantity?: number
          source?: Database["public"]["Enums"]["extra_source"]
          started_at?: string | null
          submitted_at?: string | null
          task_status?: string
          title?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "extra_works_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "extra_works_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "extra_works_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback_items: {
        Row: {
          admin_reply: string | null
          category: string
          created_at: string
          created_by: string
          feedback_type: string
          id: string
          is_anonymous: boolean
          message: string
          replied_at: string | null
          replied_by: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_reply?: string | null
          category: string
          created_at?: string
          created_by: string
          feedback_type: string
          id?: string
          is_anonymous?: boolean
          message: string
          replied_at?: string | null
          replied_by?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          admin_reply?: string | null
          category?: string
          created_at?: string
          created_by?: string
          feedback_type?: string
          id?: string
          is_anonymous?: boolean
          message?: string
          replied_at?: string | null
          replied_by?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_items_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_items_replied_by_fkey"
            columns: ["replied_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      firm_assignments: {
        Row: {
          created_at: string
          firm_id: string
          id: string
          person_id: string
          responsibility: Database["public"]["Enums"]["responsibility_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          firm_id: string
          id?: string
          person_id: string
          responsibility?: Database["public"]["Enums"]["responsibility_type"]
        }
        Update: {
          created_at?: string
          firm_id?: string
          id?: string
          person_id?: string
          responsibility?: Database["public"]["Enums"]["responsibility_type"]
        }
        Relationships: [
          {
            foreignKeyName: "firm_assignments_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "firm_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      firm_contacts: {
        Row: {
          contact_date: string
          contact_type: string
          created_at: string
          created_by: string | null
          firm_id: string
          id: string
          note: string | null
        }
        ComputedFields: never
        Insert: {
          contact_date?: string
          contact_type: string
          created_at?: string
          created_by?: string | null
          firm_id: string
          id?: string
          note?: string | null
        }
        Update: {
          contact_date?: string
          contact_type?: string
          created_at?: string
          created_by?: string | null
          firm_id?: string
          id?: string
          note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "firm_contacts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "firm_contacts_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      firm_months: {
        Row: {
          created_at: string
          firm_id: string
          id: string
          month: string
          owner_id: string | null
          post_quota: number
          video_quota: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          firm_id: string
          id?: string
          month: string
          owner_id?: string | null
          post_quota?: number
          video_quota?: number
        }
        Update: {
          created_at?: string
          firm_id?: string
          id?: string
          month?: string
          owner_id?: string | null
          post_quota?: number
          video_quota?: number
        }
        Relationships: [
          {
            foreignKeyName: "firm_months_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "firm_months_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      firms: {
        Row: {
          active: boolean
          control_period_days: number
          created_at: string
          created_by: string | null
          deactivated_at: string | null
          default_post_quota: number
          default_video_quota: number
          id: string
          list_order_at: string
          logo_path: string | null
          name: string
          owner_id: string | null
          sector: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          control_period_days?: number
          created_at?: string
          created_by?: string | null
          deactivated_at?: string | null
          default_post_quota?: number
          default_video_quota?: number
          id?: string
          list_order_at?: string
          logo_path?: string | null
          name: string
          owner_id?: string | null
          sector?: string | null
        }
        Update: {
          active?: boolean
          control_period_days?: number
          created_at?: string
          created_by?: string | null
          deactivated_at?: string | null
          default_post_quota?: number
          default_video_quota?: number
          id?: string
          list_order_at?: string
          logo_path?: string | null
          name?: string
          owner_id?: string | null
          sector?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "firms_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "firms_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      instagram_connection_status: {
        Row: {
          connected_at: string
          firm_id: string
          instagram_account_id: string
          instagram_name: string | null
          instagram_username: string | null
          page_id: string | null
          page_name: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          connected_at?: string
          firm_id: string
          instagram_account_id: string
          instagram_name?: string | null
          instagram_username?: string | null
          page_id?: string | null
          page_name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          connected_at?: string
          firm_id?: string
          instagram_account_id?: string
          instagram_name?: string | null
          instagram_username?: string | null
          page_id?: string | null
          page_name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instagram_connection_status_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: true
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      instagram_connections_internal: {
        Row: {
          access_token: string
          connected_at: string
          connected_by: string | null
          firm_id: string
          granted_assets: NonNullable<Json>
          granted_scopes: NonNullable<Json>
          instagram_account_id: string
          instagram_name: string | null
          instagram_username: string | null
          meta_system_user_id: string | null
          page_id: string | null
          page_name: string | null
          token_expires_at: string | null
          token_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          connected_at?: string
          connected_by?: string | null
          firm_id: string
          granted_assets?: NonNullable<Json>
          granted_scopes?: NonNullable<Json>
          instagram_account_id: string
          instagram_name?: string | null
          instagram_username?: string | null
          meta_system_user_id?: string | null
          page_id?: string | null
          page_name?: string | null
          token_expires_at?: string | null
          token_type?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string
          connected_at?: string
          connected_by?: string | null
          firm_id?: string
          granted_assets?: NonNullable<Json>
          granted_scopes?: NonNullable<Json>
          instagram_account_id?: string
          instagram_name?: string | null
          instagram_username?: string | null
          meta_system_user_id?: string | null
          page_id?: string | null
          page_name?: string | null
          token_expires_at?: string | null
          token_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instagram_connections_internal_connected_by_fkey"
            columns: ["connected_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instagram_connections_internal_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: true
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      instagram_oauth_states_internal: {
        Row: {
          created_at: string
          expires_at: string
          firm_id: string
          requested_by: string
          state: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          firm_id: string
          requested_by: string
          state?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          firm_id?: string
          requested_by?: string
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "instagram_oauth_states_internal_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instagram_oauth_states_internal_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_monthly_plans: {
        Row: {
          created_at: string
          created_by: string
          firm_id: string
          id: string
          month: string
          notes: string | null
          plan_date: string
          planned_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          firm_id: string
          id?: string
          month: string
          notes?: string | null
          plan_date?: string
          planned_by: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          firm_id?: string
          id?: string
          month?: string
          notes?: string | null
          plan_date?: string
          planned_by?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meta_monthly_plans_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meta_monthly_plans_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meta_monthly_plans_planned_by_fkey"
            columns: ["planned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_performance_scores: {
        Row: {
          core_score: number
          details: NonNullable<Json>
          eligible: boolean
          extra_score: number
          finalized_at: string
          month: string
          person_id: string
          rank: number | null
          shoot_score: number
          timing_score: number
          total_score: number
        }
        ComputedFields: never
        Insert: {
          core_score?: number
          details?: NonNullable<Json>
          eligible?: boolean
          extra_score?: number
          finalized_at?: string
          month: string
          person_id: string
          rank?: number | null
          shoot_score?: number
          timing_score?: number
          total_score?: number
        }
        Update: {
          core_score?: number
          details?: NonNullable<Json>
          eligible?: boolean
          extra_score?: number
          finalized_at?: string
          month?: string
          person_id?: string
          rank?: number | null
          shoot_score?: number
          timing_score?: number
          total_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "monthly_performance_scores_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_adjustments: {
        Row: {
          adjustment_type: string
          amount: number
          created_at: string
          created_by: string | null
          id: string
          month: string
          note: string | null
          person_id: string
        }
        ComputedFields: never
        Insert: {
          adjustment_type: string
          amount: number
          created_at?: string
          created_by?: string | null
          id?: string
          month: string
          note?: string | null
          person_id: string
        }
        Update: {
          adjustment_type?: string
          amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          month?: string
          note?: string | null
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_adjustments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_adjustments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      performance_assignment_snapshots: {
        Row: {
          created_at: string
          firm_id: string
          month: string
          person_id: string
          responsibility: Database["public"]["Enums"]["responsibility_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          firm_id: string
          month: string
          person_id: string
          responsibility: Database["public"]["Enums"]["responsibility_type"]
        }
        Update: {
          created_at?: string
          firm_id?: string
          month?: string
          person_id?: string
          responsibility?: Database["public"]["Enums"]["responsibility_type"]
        }
        Relationships: [
          {
            foreignKeyName: "performance_assignment_snapshots_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "performance_assignment_snapshots_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      performance_continuity_exceptions: {
        Row: {
          created_at: string
          created_by: string | null
          firm_id: string
          id: string
          month: string
          person_id: string
          reason: string | null
          responsibility: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          firm_id: string
          id?: string
          month: string
          person_id: string
          reason?: string | null
          responsibility: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          firm_id?: string
          id?: string
          month?: string
          person_id?: string
          reason?: string | null
          responsibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "performance_continuity_exceptions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "performance_continuity_exceptions_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "performance_continuity_exceptions_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean
          avatar_url: string | null
          created_at: string
          deactivated_at: string | null
          full_name: string
          id: string
          job_title: string | null
          role: Database["public"]["Enums"]["app_role"]
          username: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          avatar_url?: string | null
          created_at?: string
          deactivated_at?: string | null
          full_name: string
          id: string
          job_title?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          username: string
        }
        Update: {
          active?: boolean
          avatar_url?: string | null
          created_at?: string
          deactivated_at?: string | null
          full_name?: string
          id?: string
          job_title?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          username?: string
        }
        Relationships: []
      }
      salary_rates: {
        Row: {
          created_at: string
          created_by: string | null
          effective_from: string
          id: string
          monthly_salary: number
          person_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          effective_from: string
          id?: string
          monthly_salary: number
          person_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          effective_from?: string
          id?: string
          monthly_salary?: number
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "salary_rates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "salary_rates_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shoot_exemptions: {
        Row: {
          created_at: string
          created_by: string
          firm_id: string
          id: string
          month: string
          reason: string | null
          responsible_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          firm_id: string
          id?: string
          month: string
          reason?: string | null
          responsible_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          firm_id?: string
          id?: string
          month?: string
          reason?: string | null
          responsible_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shoot_exemptions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoot_exemptions_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoot_exemptions_responsible_id_fkey"
            columns: ["responsible_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      shoots: {
        Row: {
          created_at: string
          created_by: string | null
          delivered_at: string | null
          edit_started_at: string | null
          edit_status: string
          edited_at: string | null
          edited_video_count: number
          editor_id: string | null
          external_client_name: string | null
          firm_id: string | null
          id: string
          month: string
          notes: string | null
          responsible_id: string | null
          shoot_category: string
          shoot_date: string
          title: string | null
          updated_at: string
          video_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          edit_started_at?: string | null
          edit_status?: string
          edited_at?: string | null
          edited_video_count?: number
          editor_id?: string | null
          external_client_name?: string | null
          firm_id?: string | null
          id?: string
          month: string
          notes?: string | null
          responsible_id?: string | null
          shoot_category?: string
          shoot_date?: string
          title?: string | null
          updated_at?: string
          video_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          edit_started_at?: string | null
          edit_status?: string
          edited_at?: string | null
          edited_video_count?: number
          editor_id?: string | null
          external_client_name?: string | null
          firm_id?: string | null
          id?: string
          month?: string
          notes?: string | null
          responsible_id?: string | null
          shoot_category?: string
          shoot_date?: string
          title?: string | null
          updated_at?: string
          video_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "shoots_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoots_editor_id_fkey"
            columns: ["editor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoots_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shoots_responsible_id_fkey"
            columns: ["responsible_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_media_tracking: {
        Row: {
          created_at: string
          created_by: string | null
          firm_id: string
          id: string
          month: string
          monthly_price: number
          note: string | null
          payment_type: string | null
          start_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          firm_id: string
          id?: string
          month: string
          monthly_price?: number
          note?: string | null
          payment_type?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          firm_id?: string
          id?: string
          month?: string
          monthly_price?: number
          note?: string | null
          payment_type?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_media_tracking_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "social_media_tracking_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
        ]
      }
      work_history: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          firm_id: string | null
          firm_month_id: string | null
          id: number
          new_assigned_to: string | null
          new_notes: string | null
          new_quantity: number | null
          new_share_status: string | null
          new_status: string | null
          new_title: string | null
          old_assigned_to: string | null
          old_notes: string | null
          old_quantity: number | null
          old_share_status: string | null
          old_status: string | null
          old_title: string | null
          work_date: string | null
          work_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          firm_id?: string | null
          firm_month_id?: string | null
          id?: never
          new_assigned_to?: string | null
          new_notes?: string | null
          new_quantity?: number | null
          new_share_status?: string | null
          new_status?: string | null
          new_title?: string | null
          old_assigned_to?: string | null
          old_notes?: string | null
          old_quantity?: number | null
          old_share_status?: string | null
          old_status?: string | null
          old_title?: string | null
          work_date?: string | null
          work_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          firm_id?: string | null
          firm_month_id?: string | null
          id?: never
          new_assigned_to?: string | null
          new_notes?: string | null
          new_quantity?: number | null
          new_share_status?: string | null
          new_status?: string | null
          new_title?: string | null
          old_assigned_to?: string | null
          old_notes?: string | null
          old_quantity?: number | null
          old_share_status?: string | null
          old_status?: string | null
          old_title?: string | null
          work_date?: string | null
          work_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_history_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_history_firm_id_fkey"
            columns: ["firm_id"]
            isOneToOne: false
            referencedRelation: "firms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_history_firm_month_id_fkey"
            columns: ["firm_month_id"]
            isOneToOne: false
            referencedRelation: "firm_months"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_history_new_assigned_to_fkey"
            columns: ["new_assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_history_old_assigned_to_fkey"
            columns: ["old_assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      works: {
        Row: {
          approved_at: string | null
          assigned_to: string | null
          created_at: string
          created_by: string | null
          firm_month_id: string
          id: string
          notes: string | null
          quantity: number
          ready_at: string | null
          share_status: Database["public"]["Enums"]["share_status"]
          shared_date: string | null
          status: Database["public"]["Enums"]["work_status"]
          title: string
          type: Database["public"]["Enums"]["work_type"]
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          firm_month_id: string
          id?: string
          notes?: string | null
          quantity?: number
          ready_at?: string | null
          share_status?: Database["public"]["Enums"]["share_status"]
          shared_date?: string | null
          status?: Database["public"]["Enums"]["work_status"]
          title: string
          type: Database["public"]["Enums"]["work_type"]
          updated_at?: string
          work_date?: string
        }
        Update: {
          approved_at?: string | null
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          firm_month_id?: string
          id?: string
          notes?: string | null
          quantity?: number
          ready_at?: string | null
          share_status?: Database["public"]["Enums"]["share_status"]
          shared_date?: string | null
          status?: Database["public"]["Enums"]["work_status"]
          title?: string
          type?: Database["public"]["Enums"]["work_type"]
          updated_at?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "works_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "works_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "works_firm_month_id_fkey"
            columns: ["firm_month_id"]
            isOneToOne: false
            referencedRelation: "firm_months"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_attendance_day: {
        Args: { p_person_id: string; p_work_date: string }
        Returns: undefined
      }
      admin_delete_firm: { Args: { p_firm_id: string }; Returns: Json }
      admin_save_firm: {
        Args: {
          p_assignments?: Json
          p_firm_id: string
          p_logo_path: string
          p_name: string
          p_post_quota: number
          p_sector: string
          p_video_quota: number
        }
        Returns: string
      }
      agenda_firm_names: {
        Args: { p_end: string; p_start: string }
        Returns: {
          firm_id: string
          firm_name: string
        }[]
      }
      app_bootstrap_v135: { Args: Record<PropertyKey, never>; Returns: Json }
      attendance_clock_in: {
        Args: { p_mode?: string }
        Returns: {
          admin_note: string | null
          clock_in: string | null
          clock_out: string | null
          created_at: string
          id: string
          mode: string
          note: string | null
          overtime_approved: boolean
          overtime_approved_at: string | null
          overtime_approved_by: string | null
          overtime_note: string | null
          person_id: string
          updated_at: string
          work_date: string
        }
        SetofOptions: {
          from: "*"
          to: "attendance_records"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      attendance_clock_out: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_note: string | null
          clock_in: string | null
          clock_out: string | null
          created_at: string
          id: string
          mode: string
          note: string | null
          overtime_approved: boolean
          overtime_approved_at: string | null
          overtime_approved_by: string | null
          overtime_note: string | null
          person_id: string
          updated_at: string
          work_date: string
        }
        SetofOptions: {
          from: "*"
          to: "attendance_records"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      attendance_expected_minutes: { Args: { p_date: string }; Returns: number }
      attendance_health_preview: {
        Args: { p_month: string; p_person_id?: string }
        Returns: {
          detail: string
          full_name: string
          issue_code: string
          person_id: string
          severity: string
          title: string
          work_date: string
        }[]
      }
      attendance_intraday_leave_end: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          created_by: string | null
          end_at: string | null
          id: string
          leave_type: string
          note: string | null
          person_id: string
          start_at: string
          updated_at: string
          work_date: string
        }
        SetofOptions: {
          from: "*"
          to: "attendance_intraday_leave_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      attendance_intraday_leave_scheduled_minutes: {
        Args: { p_date: string; p_end: string; p_start: string }
        Returns: number
      }
      attendance_intraday_leave_start: {
        Args: { p_leave_type: string; p_note?: string }
        Returns: {
          created_at: string
          created_by: string | null
          end_at: string | null
          id: string
          leave_type: string
          note: string | null
          person_id: string
          start_at: string
          updated_at: string
          work_date: string
        }
        SetofOptions: {
          from: "*"
          to: "attendance_intraday_leave_entries"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      attendance_intraday_leave_work_minutes: {
        Args: {
          p_clock_in: string
          p_clock_out: string
          p_date: string
          p_leave_end: string
          p_leave_start: string
        }
        Returns: number
      }
      attendance_is_saturday_duty: {
        Args: { p_date: string; p_person_id: string }
        Returns: boolean
      }
      attendance_lock_month: {
        Args: { p_month: string; p_reason: string }
        Returns: undefined
      }
      attendance_month_is_locked: { Args: { p_date: string }; Returns: boolean }
      attendance_record_actual_minutes: {
        Args: { p_clock_in: string; p_clock_out: string; p_date: string }
        Returns: number
      }
      attendance_record_credit_minutes: {
        Args: { p_clock_in: string; p_clock_out: string; p_date: string }
        Returns: number
      }
      attendance_set_mode: {
        Args: { p_mode: string }
        Returns: {
          admin_note: string | null
          clock_in: string | null
          clock_out: string | null
          created_at: string
          id: string
          mode: string
          note: string | null
          overtime_approved: boolean
          overtime_approved_at: string | null
          overtime_approved_by: string | null
          overtime_note: string | null
          person_id: string
          updated_at: string
          work_date: string
        }
        SetofOptions: {
          from: "*"
          to: "attendance_records"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      attendance_set_overtime_note: {
        Args: { p_note: string; p_record_id: string }
        Returns: undefined
      }
      attendance_unlock_month: {
        Args: { p_month: string; p_reason: string }
        Returns: undefined
      }
      attendance_weekly_rest_preview: {
        Args: { p_month: string; p_person_id?: string }
        Returns: {
          credited_minutes: number
          daily_rate: number
          excess_45_minutes: number
          excess_7_5_minutes: number
          full_name: string
          hourly_rate: number
          overtime_extra_amount: number
          person_id: string
          qualified: boolean
          scheduled_target_minutes: number
          sunday_date: string
          sunday_work_minutes: number
          total_amount: number
          weekly_rest_amount: number
        }[]
      }
      can_access_firm: { Args: { target_firm: string }; Returns: boolean }
      carryover_preview: {
        Args: { p_source_month: string }
        Returns: {
          carryover_done: number
          firm_id: string
          firm_name: string
          package_qty: number
          prepared_qty: number
          remaining_qty: number
          responsible_ids: string[]
          responsible_names: string[]
          source_month: string
          type: string
        }[]
      }
      complete_carryover: {
        Args: {
          p_firm_id: string
          p_notes?: string
          p_person_id?: string
          p_quantity: number
          p_source_month: string
          p_type: string
        }
        Returns: string
      }
      convert_agenda_event_to_shoot: {
        Args: {
          p_event_id: string
          p_responsible_id: string
          p_shoot_category: string
          p_video_count: number
        }
        Returns: string
      }
      ensure_current_month_system: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      ensure_due_notifications: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      ensure_month: { Args: { target_month?: string }; Returns: number }
      extra_work_approve: { Args: { p_extra_id: string }; Returns: undefined }
      extra_work_reopen: { Args: { p_extra_id: string }; Returns: undefined }
      extra_work_start: { Args: { p_extra_id: string }; Returns: undefined }
      extra_work_submit: {
        Args: { p_extra_id: string; p_note?: string }
        Returns: undefined
      }
      feedback_admin_list: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_reply: string
          author_name: string
          category: string
          created_at: string
          feedback_type: string
          id: string
          is_anonymous: boolean
          message: string
          replied_at: string
          status: string
          subject: string
          updated_at: string
        }[]
      }
      feedback_admin_mark_reviewing: {
        Args: { p_feedback_id: string }
        Returns: string
      }
      feedback_admin_update: {
        Args: { p_feedback_id: string; p_reply?: string; p_status: string }
        Returns: string
      }
      feedback_my_list: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_reply: string
          category: string
          created_at: string
          feedback_type: string
          id: string
          is_anonymous: boolean
          message: string
          replied_at: string
          status: string
          subject: string
          updated_at: string
        }[]
      }
      feedback_submit: {
        Args: {
          p_anonymous?: boolean
          p_category: string
          p_feedback_type: string
          p_message: string
          p_subject: string
        }
        Returns: string
      }
      firm_inactivity_preview: {
        Args: Record<PropertyKey, never>
        Returns: {
          firm_id: string
          firm_name: string
          full_name: string
          inactivity_days: number
          last_activity_date: string
          pending_units: number
          person_id: string
          responsibility: string
          threshold_level: string
        }[]
      }
      has_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_active_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_asli_meta_planner: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_social_media_for_work: {
        Args: { p_work_id: string }
        Returns: boolean
      }
      list_shoot_firms_for_team: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          id: string
          list_order_at: string
          logo_path: string
          name: string
          sector: string
        }[]
      }
      mark_shoot_edited: {
        Args: { p_shoot_id: string }
        Returns: {
          created_at: string
          created_by: string | null
          delivered_at: string | null
          edit_started_at: string | null
          edit_status: string
          edited_at: string | null
          edited_video_count: number
          editor_id: string | null
          external_client_name: string | null
          firm_id: string | null
          id: string
          month: string
          notes: string | null
          responsible_id: string | null
          shoot_category: string
          shoot_date: string
          title: string | null
          updated_at: string
          video_count: number
        }
        SetofOptions: {
          from: "*"
          to: "shoots"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      month_transition_readiness: {
        Args: { p_target_month?: string }
        Returns: {
          detail: string
          item_count: number
          sort_order: number
          status: string
          title: string
        }[]
      }
      operations_attention_preview: {
        Args: { p_month: string }
        Returns: {
          detail: string
          item_count: number
          kind: string
          severity: string
          sort_order: number
          title: string
          view_name: string
        }[]
      }
      package_pace_preview: {
        Args: { p_month?: string }
        Returns: {
          actual_pct: number
          done_units: number
          expected_by_now: number
          expected_pct: number
          expected_units: number
          firm_id: string
          firm_name: string
          full_name: string
          gap_pct: number
          level: string
          person_id: string
          remaining_units: number
          responsibility: string
        }[]
      }
      payroll_preview: {
        Args: { p_month: string; p_person_id?: string }
        Returns: {
          absence_deduction: number
          absent_days: number
          addition_amount: number
          advance_amount: number
          attendance_days: number
          bonus_amount: number
          daily_rate: number
          excused_days: number
          field_days: number
          full_name: string
          hourly_rate: number
          late_deduction: number
          late_minutes: number
          manual_deduction_amount: number
          monthly_salary: number
          official_holiday_days: number
          overtime_amount: number
          overtime_minutes_approved: number
          overtime_minutes_total: number
          paid_leave_days: number
          payable_amount: number
          payroll_month: string
          person_id: string
          sick_leave_days: number
          unpaid_leave_days: number
          unpaid_leave_deduction: number
          weekly_rest_days: number
        }[]
      }
      payroll_preview_legacy_v247: {
        Args: { p_month: string; p_person_id?: string }
        Returns: {
          absence_deduction: number
          absent_days: number
          addition_amount: number
          advance_amount: number
          attendance_days: number
          bonus_amount: number
          daily_rate: number
          excused_days: number
          field_days: number
          full_name: string
          hourly_rate: number
          late_deduction: number
          late_minutes: number
          manual_deduction_amount: number
          monthly_salary: number
          official_holiday_days: number
          overtime_amount: number
          overtime_minutes_approved: number
          overtime_minutes_total: number
          paid_leave_days: number
          payable_amount: number
          payroll_month: string
          person_id: string
          sick_leave_days: number
          unpaid_leave_days: number
          unpaid_leave_deduction: number
          weekly_rest_days: number
        }[]
      }
      performance_continuity_exception_set: {
        Args: {
          p_exempt?: boolean
          p_firm_id: string
          p_month: string
          p_person_id: string
          p_reason?: string
          p_responsibility: string
        }
        Returns: undefined
      }
      performance_pilot_preview: {
        Args: { p_month: string }
        Returns: {
          continuity_pct: number
          continuity_score: number
          details: Json
          extra_score: number
          full_name: string
          official_total_score: number
          person_id: string
          pilot_rank: number
          pilot_total_score: number
          production_score: number
          timing_score: number
        }[]
      }
      performance_preview: {
        Args: { p_month: string }
        Returns: {
          core_score: number
          details: Json
          eligible: boolean
          extra_score: number
          full_name: string
          person_id: string
          rank: number
          shoot_score: number
          timing_score: number
          total_score: number
        }[]
      }
      performance_v2_preview: {
        Args: { p_month: string }
        Returns: {
          close_score: number
          continuity_score: number
          core_score: number
          details: Json
          eligible: boolean
          extra_score: number
          full_name: string
          person_id: string
          rank: number
          timing_score: number
          total_score: number
        }[]
      }
      process_scheduled_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reset_shoot_edit: {
        Args: { p_shoot_id: string }
        Returns: {
          created_at: string
          created_by: string | null
          delivered_at: string | null
          edit_started_at: string | null
          edit_status: string
          edited_at: string | null
          edited_video_count: number
          editor_id: string | null
          external_client_name: string | null
          firm_id: string | null
          id: string
          month: string
          notes: string | null
          responsible_id: string | null
          shoot_category: string
          shoot_date: string
          title: string | null
          updated_at: string
          video_count: number
        }
        SetofOptions: {
          from: "*"
          to: "shoots"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_agenda_event: {
        Args: {
          p_assignee_ids: string[]
          p_end_time: string
          p_event_date: string
          p_event_id: string
          p_event_type: string
          p_external_client_name: string
          p_firm_id: string
          p_location: string
          p_notes: string
          p_start_time: string
          p_status: string
          p_title: string
        }
        Returns: string
      }
      set_my_avatar: { Args: { p_avatar_url: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "staff"
      extra_kind: "firma" | "ajans"
      extra_source: "staff" | "admin"
      responsibility_type:
        | "ana_sorumlu"
        | "tasarim"
        | "video"
        | "sosyal_medya"
        | "diger"
      share_status: "paylasilmadi" | "planlandi" | "paylasildi"
      work_status:
        | "bekliyor"
        | "devam_ediyor"
        | "hazir"
        | "revizede"
        | "onaylandi"
      work_type: "post" | "video"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  private: {
    Enums: {},
  },
  public: {
    Enums: {
      app_role: ["admin", "staff"],
      extra_kind: ["firma", "ajans"],
      extra_source: ["staff", "admin"],
      responsibility_type: [
        "ana_sorumlu",
        "tasarim",
        "video",
        "sosyal_medya",
        "diger",
      ],
      share_status: ["paylasilmadi", "planlandi", "paylasildi"],
      work_status: [
        "bekliyor",
        "devam_ediyor",
        "hazir",
        "revizede",
        "onaylandi",
      ],
      work_type: ["post", "video"],
    },
  },
} as const
