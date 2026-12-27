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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      accidents: {
        Row: {
          accident_date: string | null
          checklist: NonNullable<Json>
          claim_number: string | null
          created_at: string
          created_by: string | null
          driver_id: string | null
          id: string
          insurance_company: string | null
          insurance_phone: string | null
          notes: string | null
          other_driver_insurance: string | null
          other_driver_name: string | null
          other_driver_phone: string | null
          other_driver_plate: string | null
          policy_number: string | null
          rental_id: string | null
          renter_name: string | null
          status: string
          updated_at: string
          vehicle_id: string | null
          vehicle_label: string | null
        }
        ComputedFields: never
        Insert: {
          accident_date?: string | null
          checklist?: NonNullable<Json>
          claim_number?: string | null
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          id?: string
          insurance_company?: string | null
          insurance_phone?: string | null
          notes?: string | null
          other_driver_insurance?: string | null
          other_driver_name?: string | null
          other_driver_phone?: string | null
          other_driver_plate?: string | null
          policy_number?: string | null
          rental_id?: string | null
          renter_name?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string | null
          vehicle_label?: string | null
        }
        Update: {
          accident_date?: string | null
          checklist?: NonNullable<Json>
          claim_number?: string | null
          created_at?: string
          created_by?: string | null
          driver_id?: string | null
          id?: string
          insurance_company?: string | null
          insurance_phone?: string | null
          notes?: string | null
          other_driver_insurance?: string | null
          other_driver_name?: string | null
          other_driver_phone?: string | null
          other_driver_plate?: string | null
          policy_number?: string | null
          rental_id?: string | null
          renter_name?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string | null
          vehicle_label?: string | null
        }
        Relationships: []
      }
      additional_drivers: {
        Row: {
          acknowledgements: NonNullable<Json>
          addendum_pdf_url: string | null
          address: string | null
          city: string | null
          created_at: string
          date_of_birth: string | null
          email: string | null
          full_name: string | null
          id: string
          invited_by: string | null
          invited_name: string | null
          is_also_payer: boolean
          license_expiration: string | null
          license_number: string | null
          license_photo_url: string | null
          license_state: string | null
          ocr_license_number: string | null
          ocr_match_status: string | null
          phone: string | null
          printed_name: string | null
          rejection_reason: string | null
          rental_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          revoked_at: string | null
          revoked_by: string | null
          selfie_url: string | null
          signature_url: string | null
          state: string | null
          status: string
          street_address: string | null
          submitted_at: string | null
          token: string
          token_expires_at: string
          token_used_at: string | null
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledgements?: NonNullable<Json>
          addendum_pdf_url?: string | null
          address?: string | null
          city?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          invited_by?: string | null
          invited_name?: string | null
          is_also_payer?: boolean
          license_expiration?: string | null
          license_number?: string | null
          license_photo_url?: string | null
          license_state?: string | null
          ocr_license_number?: string | null
          ocr_match_status?: string | null
          phone?: string | null
          printed_name?: string | null
          rejection_reason?: string | null
          rental_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          selfie_url?: string | null
          signature_url?: string | null
          state?: string | null
          status?: string
          street_address?: string | null
          submitted_at?: string | null
          token: string
          token_expires_at: string
          token_used_at?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          acknowledgements?: NonNullable<Json>
          addendum_pdf_url?: string | null
          address?: string | null
          city?: string | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          invited_by?: string | null
          invited_name?: string | null
          is_also_payer?: boolean
          license_expiration?: string | null
          license_number?: string | null
          license_photo_url?: string | null
          license_state?: string | null
          ocr_license_number?: string | null
          ocr_match_status?: string | null
          phone?: string | null
          printed_name?: string | null
          rejection_reason?: string | null
          rental_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          selfie_url?: string | null
          signature_url?: string | null
          state?: string | null
          status?: string
          street_address?: string | null
          submitted_at?: string | null
          token?: string
          token_expires_at?: string
          token_used_at?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "additional_drivers_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      alert_queue: {
        Row: {
          alert_type: string
          created_at: string
          detail: string
          headline: string | null
          id: string
          link_path: string | null
          plate: string | null
          section: string
          sent_at: string | null
          severity: number
          sub_line: string | null
          updated_at: string
          vehicle_id: string | null
          vehicle_label: string | null
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          detail: string
          headline?: string | null
          id?: string
          link_path?: string | null
          plate?: string | null
          section: string
          sent_at?: string | null
          severity?: number
          sub_line?: string | null
          updated_at?: string
          vehicle_id?: string | null
          vehicle_label?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string
          detail?: string
          headline?: string | null
          id?: string
          link_path?: string | null
          plate?: string | null
          section?: string
          sent_at?: string | null
          severity?: number
          sub_line?: string | null
          updated_at?: string
          vehicle_id?: string | null
          vehicle_label?: string | null
        }
        Relationships: []
      }
      authority_addresses: {
        Row: {
          address_lines: string | null
          created_at: string
          id: string
          is_active: boolean
          key: string
          name: string
          region: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_lines?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          key: string
          name: string
          region?: string | null
          updated_at?: string
        }
        Update: {
          address_lines?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          region?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      auto_extension_offers: {
        Row: {
          auto_pay_enabled: boolean
          cancelled_at: string | null
          consumed_at: string | null
          created_at: string
          expires_at: string
          extension_choice: string | null
          extension_token: string | null
          id: string
          offer_type: string
          opened_at: string | null
          rental_id: string
          resent_count: number
          sent_at: string
          status: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_pay_enabled?: boolean
          cancelled_at?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          extension_choice?: string | null
          extension_token?: string | null
          id?: string
          offer_type?: string
          opened_at?: string | null
          rental_id: string
          resent_count?: number
          sent_at?: string
          status?: string
          token: string
          updated_at?: string
        }
        Update: {
          auto_pay_enabled?: boolean
          cancelled_at?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          extension_choice?: string | null
          extension_token?: string | null
          id?: string
          offer_type?: string
          opened_at?: string | null
          rental_id?: string
          resent_count?: number
          sent_at?: string
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      backups: {
        Row: {
          created_at: string
          email_attempts: number
          email_sent_at: string | null
          email_status: string
          error_message: string | null
          file_urls: NonNullable<Json>
          generated_at: string
          id: string
          period_month: string
          stats: NonNullable<Json>
          triggered_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_attempts?: number
          email_sent_at?: string | null
          email_status?: string
          error_message?: string | null
          file_urls?: NonNullable<Json>
          generated_at?: string
          id?: string
          period_month: string
          stats?: NonNullable<Json>
          triggered_by?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email_attempts?: number
          email_sent_at?: string | null
          email_status?: string
          error_message?: string | null
          file_urls?: NonNullable<Json>
          generated_at?: string
          id?: string
          period_month?: string
          stats?: NonNullable<Json>
          triggered_by?: string
          updated_at?: string
        }
        Relationships: []
      }
      card_requests: {
        Row: {
          completed_at: string | null
          created_at: string
          driver_id: string
          expires_at: string
          id: string
          rental_id: string | null
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          driver_id: string
          expires_at?: string
          id?: string
          rental_id?: string | null
          status?: string
          token: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          driver_id?: string
          expires_at?: string
          id?: string
          rental_id?: string | null
          status?: string
          token?: string
        }
        Relationships: []
      }
      checklist_items: {
        Row: {
          category: string
          checked_at: string | null
          checklist_id: string
          created_at: string
          id: string
          item_name: string
          notes: string | null
          sort_order: number
          status: string
        }
        ComputedFields: never
        Insert: {
          category: string
          checked_at?: string | null
          checklist_id: string
          created_at?: string
          id?: string
          item_name: string
          notes?: string | null
          sort_order?: number
          status?: string
        }
        Update: {
          category?: string
          checked_at?: string | null
          checklist_id?: string
          created_at?: string
          id?: string
          item_name?: string
          notes?: string | null
          sort_order?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_items_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "vehicle_checklists"
            referencedColumns: ["id"]
          },
        ]
      }
      dispute_packets: {
        Row: {
          created_at: string
          created_by: string | null
          created_via: string
          date_from: string | null
          date_to: string | null
          dispute_type: string
          generated_at: string | null
          id: string
          items: NonNullable<Json>
          name: string
          notes: string | null
          pdf_path: string | null
          plate: string | null
          renter_id: string | null
          renter_name: string | null
          status: string
          total_amount: number
          updated_at: string
          violation_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          created_via?: string
          date_from?: string | null
          date_to?: string | null
          dispute_type?: string
          generated_at?: string | null
          id?: string
          items?: NonNullable<Json>
          name: string
          notes?: string | null
          pdf_path?: string | null
          plate?: string | null
          renter_id?: string | null
          renter_name?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          violation_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_via?: string
          date_from?: string | null
          date_to?: string | null
          dispute_type?: string
          generated_at?: string | null
          id?: string
          items?: NonNullable<Json>
          name?: string
          notes?: string | null
          pdf_path?: string | null
          plate?: string | null
          renter_id?: string | null
          renter_name?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          violation_count?: number
        }
        Relationships: []
      }
      drivers: {
        Row: {
          address: string | null
          alt_contact_name: string | null
          alt_contact_phone: string | null
          apt_unit: string | null
          auto_pay_cadence: string | null
          auto_pay_enabled: boolean
          auto_pay_started_date: string | null
          block_reason: string | null
          blocked: boolean
          blocked_at: string | null
          card_brand: string | null
          card_exp_month: number | null
          card_exp_year: number | null
          card_last4: string | null
          card_saved_at: string | null
          city: string | null
          consent_at: string | null
          consent_note: string | null
          consent_source: Database["public"]["Enums"]["consent_source"] | null
          consent_status: Database["public"]["Enums"]["consent_status"]
          created_at: string
          created_via: string
          date_added: string
          date_of_birth: string | null
          dl_state: string | null
          do_not_text: boolean
          email: string
          first_name: string | null
          full_name: string
          id: string
          import_source: string | null
          insurance_on_file: boolean
          last_name: string | null
          lead_source: Database["public"]["Enums"]["lead_source"] | null
          license_back_image_url: string | null
          license_expiry: string
          license_image_url: string | null
          license_number: string
          marketing_token: string | null
          middle_initial: string | null
          next_auto_charge_date: string | null
          phone: string
          rideshare: string
          rideshare_proof_url: string | null
          source_detail: string | null
          state: string | null
          status: string
          street_address: string | null
          stripe_customer_id: string | null
          stripe_payment_method_id: string | null
          tags: string | null
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          alt_contact_name?: string | null
          alt_contact_phone?: string | null
          apt_unit?: string | null
          auto_pay_cadence?: string | null
          auto_pay_enabled?: boolean
          auto_pay_started_date?: string | null
          block_reason?: string | null
          blocked?: boolean
          blocked_at?: string | null
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_last4?: string | null
          card_saved_at?: string | null
          city?: string | null
          consent_at?: string | null
          consent_note?: string | null
          consent_source?: Database["public"]["Enums"]["consent_source"] | null
          consent_status?: Database["public"]["Enums"]["consent_status"]
          created_at?: string
          created_via?: string
          date_added?: string
          date_of_birth?: string | null
          dl_state?: string | null
          do_not_text?: boolean
          email: string
          first_name?: string | null
          full_name: string
          id: string
          import_source?: string | null
          insurance_on_file?: boolean
          last_name?: string | null
          lead_source?: Database["public"]["Enums"]["lead_source"] | null
          license_back_image_url?: string | null
          license_expiry: string
          license_image_url?: string | null
          license_number: string
          marketing_token?: string | null
          middle_initial?: string | null
          next_auto_charge_date?: string | null
          phone: string
          rideshare?: string
          rideshare_proof_url?: string | null
          source_detail?: string | null
          state?: string | null
          status?: string
          street_address?: string | null
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
          tags?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          alt_contact_name?: string | null
          alt_contact_phone?: string | null
          apt_unit?: string | null
          auto_pay_cadence?: string | null
          auto_pay_enabled?: boolean
          auto_pay_started_date?: string | null
          block_reason?: string | null
          blocked?: boolean
          blocked_at?: string | null
          card_brand?: string | null
          card_exp_month?: number | null
          card_exp_year?: number | null
          card_last4?: string | null
          card_saved_at?: string | null
          city?: string | null
          consent_at?: string | null
          consent_note?: string | null
          consent_source?: Database["public"]["Enums"]["consent_source"] | null
          consent_status?: Database["public"]["Enums"]["consent_status"]
          created_at?: string
          created_via?: string
          date_added?: string
          date_of_birth?: string | null
          dl_state?: string | null
          do_not_text?: boolean
          email?: string
          first_name?: string | null
          full_name?: string
          id?: string
          import_source?: string | null
          insurance_on_file?: boolean
          last_name?: string | null
          lead_source?: Database["public"]["Enums"]["lead_source"] | null
          license_back_image_url?: string | null
          license_expiry?: string
          license_image_url?: string | null
          license_number?: string
          marketing_token?: string | null
          middle_initial?: string | null
          next_auto_charge_date?: string | null
          phone?: string
          rideshare?: string
          rideshare_proof_url?: string | null
          source_detail?: string | null
          state?: string | null
          status?: string
          street_address?: string | null
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
          tags?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      expense_audit_log: {
        Row: {
          action: string
          changed_by: string | null
          created_at: string
          diff: Json | null
          expense_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_by?: string | null
          created_at?: string
          diff?: Json | null
          expense_id: string
          id?: string
        }
        Update: {
          action?: string
          changed_by?: string | null
          created_at?: string
          diff?: Json | null
          expense_id?: string
          id?: string
        }
        Relationships: []
      }
      expense_categories: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_default: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_default?: boolean
          name?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          date: string
          id: string
          maintenance_id: string | null
          notes: string | null
          payment_method: string | null
          payroll_employee: string | null
          payroll_hours: number | null
          payroll_period_end: string | null
          payroll_period_start: string | null
          payroll_rate: number | null
          receipt_url: string | null
          reference_number: string | null
          updated_at: string
          vehicle_id: string | null
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          maintenance_id?: string | null
          notes?: string | null
          payment_method?: string | null
          payroll_employee?: string | null
          payroll_hours?: number | null
          payroll_period_end?: string | null
          payroll_period_start?: string | null
          payroll_rate?: number | null
          receipt_url?: string | null
          reference_number?: string | null
          updated_at?: string
          vehicle_id?: string | null
          vendor?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          date?: string
          id?: string
          maintenance_id?: string | null
          notes?: string | null
          payment_method?: string | null
          payroll_employee?: string | null
          payroll_hours?: number | null
          payroll_period_end?: string | null
          payroll_period_start?: string | null
          payroll_rate?: number | null
          receipt_url?: string | null
          reference_number?: string | null
          updated_at?: string
          vehicle_id?: string | null
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      extension_requests: {
        Row: {
          additional_amount: number
          agreement_version: string | null
          applied_at: string | null
          applied_payment_id: string | null
          cardholder_name: string | null
          charge_state: string | null
          created_at: string
          created_by: string | null
          expires_at: string
          id: string
          name_match_score: number | null
          name_match_status: string | null
          new_end_date: string
          paid_at: string | null
          payment_id: string | null
          payment_link_url: string | null
          period_label: string
          periods: number
          previous_end_date: string | null
          rental_extension_id: string | null
          rental_id: string
          signature_data_url: string | null
          signed_at: string | null
          signed_by: string | null
          status: string
          stripe_payment_link_id: string | null
          stripe_session_id: string | null
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_amount?: number
          agreement_version?: string | null
          applied_at?: string | null
          applied_payment_id?: string | null
          cardholder_name?: string | null
          charge_state?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          name_match_score?: number | null
          name_match_status?: string | null
          new_end_date: string
          paid_at?: string | null
          payment_id?: string | null
          payment_link_url?: string | null
          period_label?: string
          periods: number
          previous_end_date?: string | null
          rental_extension_id?: string | null
          rental_id: string
          signature_data_url?: string | null
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          stripe_payment_link_id?: string | null
          stripe_session_id?: string | null
          token: string
          updated_at?: string
        }
        Update: {
          additional_amount?: number
          agreement_version?: string | null
          applied_at?: string | null
          applied_payment_id?: string | null
          cardholder_name?: string | null
          charge_state?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string
          id?: string
          name_match_score?: number | null
          name_match_status?: string | null
          new_end_date?: string
          paid_at?: string | null
          payment_id?: string | null
          payment_link_url?: string | null
          period_label?: string
          periods?: number
          previous_end_date?: string | null
          rental_extension_id?: string | null
          rental_id?: string
          signature_data_url?: string | null
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          stripe_payment_link_id?: string | null
          stripe_session_id?: string | null
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      ezpass_batch_items: {
        Row: {
          affidavit_pdf_url: string | null
          amount: number
          batch_id: string
          candidates: Json | null
          created_at: string
          document_type: string | null
          driver_id: string | null
          driver_name: string | null
          extraction_details: Json | null
          id: string
          location: string | null
          match_status: string
          notice_date: string | null
          ocr_confidence: number | null
          plate: string | null
          reference_number: string | null
          rental_id: string | null
          requires_manual_review: boolean
          updated_at: string
          vehicle_id: string | null
          violation_date: string | null
          violation_id: string | null
          violation_time: string | null
        }
        ComputedFields: never
        Insert: {
          affidavit_pdf_url?: string | null
          amount?: number
          batch_id: string
          candidates?: Json | null
          created_at?: string
          document_type?: string | null
          driver_id?: string | null
          driver_name?: string | null
          extraction_details?: Json | null
          id?: string
          location?: string | null
          match_status?: string
          notice_date?: string | null
          ocr_confidence?: number | null
          plate?: string | null
          reference_number?: string | null
          rental_id?: string | null
          requires_manual_review?: boolean
          updated_at?: string
          vehicle_id?: string | null
          violation_date?: string | null
          violation_id?: string | null
          violation_time?: string | null
        }
        Update: {
          affidavit_pdf_url?: string | null
          amount?: number
          batch_id?: string
          candidates?: Json | null
          created_at?: string
          document_type?: string | null
          driver_id?: string | null
          driver_name?: string | null
          extraction_details?: Json | null
          id?: string
          location?: string | null
          match_status?: string
          notice_date?: string | null
          ocr_confidence?: number | null
          plate?: string | null
          reference_number?: string | null
          rental_id?: string | null
          requires_manual_review?: boolean
          updated_at?: string
          vehicle_id?: string | null
          violation_date?: string | null
          violation_id?: string | null
          violation_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ezpass_batch_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "ezpass_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      ezpass_batches: {
        Row: {
          created_at: string
          created_by: string | null
          file_url: string | null
          id: string
          matched_count: number
          source_filename: string | null
          status: string
          total_amount: number
          total_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_url?: string | null
          id: string
          matched_count?: number
          source_filename?: string | null
          status?: string
          total_amount?: number
          total_count?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_url?: string | null
          id?: string
          matched_count?: number
          source_filename?: string | null
          status?: string
          total_amount?: number
          total_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      form_visits: {
        Row: {
          campaign_id: string | null
          created_at: string
          customer_id: string | null
          form_name: string
          id: string
          page_url: string | null
          referrer: string | null
          submitted: boolean
          submitted_at: string | null
          tracking_token: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          visited_at: string
          visitor_id: string | null
          waitlist_entry_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          customer_id?: string | null
          form_name: string
          id?: string
          page_url?: string | null
          referrer?: string | null
          submitted?: boolean
          submitted_at?: string | null
          tracking_token?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visited_at?: string
          visitor_id?: string | null
          waitlist_entry_id?: string | null
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          customer_id?: string | null
          form_name?: string
          id?: string
          page_url?: string | null
          referrer?: string | null
          submitted?: boolean
          submitted_at?: string | null
          tracking_token?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          visited_at?: string
          visitor_id?: string | null
          waitlist_entry_id?: string | null
        }
        Relationships: []
      }
      import_logs: {
        Row: {
          created_at: string
          drivers_created: number
          drivers_matched: number
          error_count: number
          errors: string[] | null
          file_name: string | null
          id: string
          imported_by: string | null
          rentals_created: number
          rentals_skipped: number
          rows_total: number
          source: string
          status: string
          unmatched_plates: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drivers_created?: number
          drivers_matched?: number
          error_count?: number
          errors?: string[] | null
          file_name?: string | null
          id?: string
          imported_by?: string | null
          rentals_created?: number
          rentals_skipped?: number
          rows_total?: number
          source?: string
          status?: string
          unmatched_plates?: string[] | null
        }
        Update: {
          created_at?: string
          drivers_created?: number
          drivers_matched?: number
          error_count?: number
          errors?: string[] | null
          file_name?: string | null
          id?: string
          imported_by?: string | null
          rentals_created?: number
          rentals_skipped?: number
          rows_total?: number
          source?: string
          status?: string
          unmatched_plates?: string[] | null
        }
        Relationships: []
      }
      inspections: {
        Row: {
          checklist_data: Json | null
          checklist_items: Json | null
          completed_by: string
          created_at: string
          damage_noted: boolean
          date: string
          fuel_level: string
          id: string
          inspector_name: string | null
          is_return_inspection: boolean
          issues_found: Json | null
          job_type: string | null
          mileage: number
          notes: string | null
          ready_to_rent: boolean | null
          rental_id: string | null
          runner_id: string | null
          submitted_at: string | null
          task_id: string | null
          type: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          checklist_data?: Json | null
          checklist_items?: Json | null
          completed_by: string
          created_at?: string
          damage_noted?: boolean
          date: string
          fuel_level: string
          id: string
          inspector_name?: string | null
          is_return_inspection?: boolean
          issues_found?: Json | null
          job_type?: string | null
          mileage?: number
          notes?: string | null
          ready_to_rent?: boolean | null
          rental_id?: string | null
          runner_id?: string | null
          submitted_at?: string | null
          task_id?: string | null
          type: string
          vehicle_id: string
        }
        Update: {
          checklist_data?: Json | null
          checklist_items?: Json | null
          completed_by?: string
          created_at?: string
          damage_noted?: boolean
          date?: string
          fuel_level?: string
          id?: string
          inspector_name?: string | null
          is_return_inspection?: boolean
          issues_found?: Json | null
          job_type?: string | null
          mileage?: number
          notes?: string | null
          ready_to_rent?: boolean | null
          rental_id?: string | null
          runner_id?: string | null
          submitted_at?: string | null
          task_id?: string | null
          type?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "inspections_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inspections_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_claim_checklist: {
        Row: {
          amount: number | null
          created_at: string
          document_name: string | null
          document_url: string | null
          done: boolean
          entry_id: string
          id: string
          label: string
          notes: string | null
          requires_amount: boolean
          requires_document: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          document_name?: string | null
          document_url?: string | null
          done?: boolean
          entry_id: string
          id?: string
          label: string
          notes?: string | null
          requires_amount?: boolean
          requires_document?: boolean
          sort_order?: number
        }
        Update: {
          amount?: number | null
          created_at?: string
          document_name?: string | null
          document_url?: string | null
          done?: boolean
          entry_id?: string
          id?: string
          label?: string
          notes?: string | null
          requires_amount?: boolean
          requires_document?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "insurance_claim_checklist_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "insurance_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      insurance_entries: {
        Row: {
          amount: number
          claim_number: string | null
          claim_type: string | null
          company: string | null
          created_at: string
          created_by: string | null
          date: string
          description: string
          id: string
          notes: string | null
          policy_number: string | null
          renter_name: string | null
          renter_phone: string | null
          status: string
          type: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          claim_number?: string | null
          claim_type?: string | null
          company?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          description?: string
          id?: string
          notes?: string | null
          policy_number?: string | null
          renter_name?: string | null
          renter_phone?: string | null
          status?: string
          type: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          amount?: number
          claim_number?: string | null
          claim_type?: string | null
          company?: string | null
          created_at?: string
          created_by?: string | null
          date?: string
          description?: string
          id?: string
          notes?: string | null
          policy_number?: string | null
          renter_name?: string | null
          renter_phone?: string | null
          status?: string
          type?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      legacy_customers: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          date_created: string | null
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          name: string | null
          notes: string | null
          phone: string | null
          sn: string | null
          source: string
          state: string | null
          status: string | null
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          date_created?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          sn?: string | null
          source?: string
          state?: string | null
          status?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          date_created?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          sn?: string | null
          source?: string
          state?: string | null
          status?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      legacy_rentals: {
        Row: {
          address: string | null
          agreement_pdf_url: string | null
          color: string | null
          created_at: string
          dl_number: string | null
          dl_state: string | null
          dob: string | null
          email: string | null
          end_datetime: string | null
          id: string
          notes: string | null
          order_number: string | null
          phone: string | null
          pickup_location: string | null
          plate: string | null
          plate_inferred_from_vehicle: boolean
          plate_needs_review: boolean
          promoted_at: string | null
          promoted_driver_id: string | null
          promoted_rental_id: string | null
          promotion_note: string | null
          renter_name: string | null
          retro_sent_at: string | null
          retro_signature_url: string | null
          retro_signed_at: string | null
          retro_signed_ip: string | null
          retro_token: string | null
          retro_token_expires_at: string | null
          source: string | null
          start_datetime: string | null
          status: string | null
          target_driver_id: string | null
          target_rental_id: string | null
          vehicle: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agreement_pdf_url?: string | null
          color?: string | null
          created_at?: string
          dl_number?: string | null
          dl_state?: string | null
          dob?: string | null
          email?: string | null
          end_datetime?: string | null
          id?: string
          notes?: string | null
          order_number?: string | null
          phone?: string | null
          pickup_location?: string | null
          plate?: string | null
          plate_inferred_from_vehicle?: boolean
          plate_needs_review?: boolean
          promoted_at?: string | null
          promoted_driver_id?: string | null
          promoted_rental_id?: string | null
          promotion_note?: string | null
          renter_name?: string | null
          retro_sent_at?: string | null
          retro_signature_url?: string | null
          retro_signed_at?: string | null
          retro_signed_ip?: string | null
          retro_token?: string | null
          retro_token_expires_at?: string | null
          source?: string | null
          start_datetime?: string | null
          status?: string | null
          target_driver_id?: string | null
          target_rental_id?: string | null
          vehicle?: string | null
          year?: string | null
        }
        Update: {
          address?: string | null
          agreement_pdf_url?: string | null
          color?: string | null
          created_at?: string
          dl_number?: string | null
          dl_state?: string | null
          dob?: string | null
          email?: string | null
          end_datetime?: string | null
          id?: string
          notes?: string | null
          order_number?: string | null
          phone?: string | null
          pickup_location?: string | null
          plate?: string | null
          plate_inferred_from_vehicle?: boolean
          plate_needs_review?: boolean
          promoted_at?: string | null
          promoted_driver_id?: string | null
          promoted_rental_id?: string | null
          promotion_note?: string | null
          renter_name?: string | null
          retro_sent_at?: string | null
          retro_signature_url?: string | null
          retro_signed_at?: string | null
          retro_signed_ip?: string | null
          retro_token?: string | null
          retro_token_expires_at?: string | null
          source?: string | null
          start_datetime?: string | null
          status?: string | null
          target_driver_id?: string | null
          target_rental_id?: string | null
          vehicle?: string | null
          year?: string | null
        }
        Relationships: []
      }
      maintenance: {
        Row: {
          accept_token: string | null
          accepted_at: string | null
          accepted_by: string | null
          action_taken: string
          amount_paid: number
          approval_date: string | null
          approval_status: string | null
          approved_by: string | null
          balance: number
          completed_by: string | null
          completion_date: string | null
          cost: number
          created_at: string
          created_from_issue: boolean
          customer_notes: string | null
          date_completed: string | null
          decline_notes: string | null
          decline_reason: string | null
          decline_token: string | null
          declined_at: string | null
          declined_by: string | null
          deposit_amount: number | null
          deposit_date: string | null
          deposit_processed: boolean | null
          deposit_required: number | null
          diagnosis_notes: string | null
          diagnosis_title: string | null
          down_payment: number
          history_posted_at: string | null
          id: string
          inspection_id: string | null
          is_rental_blocking: boolean
          issue_description: string | null
          labor_breakdown: NonNullable<Json>
          labor_cost: number
          line_items: NonNullable<Json>
          mechanic_name: string | null
          mechanic_notes: string | null
          mechanic_phone: string | null
          mechanic_shop: string | null
          mileage_at_service: number
          next_service_due: string
          notes: string | null
          original_issue_id: string | null
          parts_breakdown: NonNullable<Json>
          parts_cost: number
          parts_list: Json | null
          problem_category: string | null
          repair_request_notes: string | null
          runner_id: string | null
          selected_solution: Json | null
          service_type: string
          solutions: Json | null
          source: string
          source_inspection_id: string | null
          source_work_order_id: string | null
          split_index: number | null
          split_total: number | null
          status: string | null
          updated_at: string
          vehicle_id: string
          vendor: string
        }
        ComputedFields: never
        Insert: {
          accept_token?: string | null
          accepted_at?: string | null
          accepted_by?: string | null
          action_taken?: string
          amount_paid?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          balance?: number
          completed_by?: string | null
          completion_date?: string | null
          cost?: number
          created_at?: string
          created_from_issue?: boolean
          customer_notes?: string | null
          date_completed?: string | null
          decline_notes?: string | null
          decline_reason?: string | null
          decline_token?: string | null
          declined_at?: string | null
          declined_by?: string | null
          deposit_amount?: number | null
          deposit_date?: string | null
          deposit_processed?: boolean | null
          deposit_required?: number | null
          diagnosis_notes?: string | null
          diagnosis_title?: string | null
          down_payment?: number
          history_posted_at?: string | null
          id: string
          inspection_id?: string | null
          is_rental_blocking?: boolean
          issue_description?: string | null
          labor_breakdown?: NonNullable<Json>
          labor_cost?: number
          line_items?: NonNullable<Json>
          mechanic_name?: string | null
          mechanic_notes?: string | null
          mechanic_phone?: string | null
          mechanic_shop?: string | null
          mileage_at_service?: number
          next_service_due?: string
          notes?: string | null
          original_issue_id?: string | null
          parts_breakdown?: NonNullable<Json>
          parts_cost?: number
          parts_list?: Json | null
          problem_category?: string | null
          repair_request_notes?: string | null
          runner_id?: string | null
          selected_solution?: Json | null
          service_type: string
          solutions?: Json | null
          source?: string
          source_inspection_id?: string | null
          source_work_order_id?: string | null
          split_index?: number | null
          split_total?: number | null
          status?: string | null
          updated_at?: string
          vehicle_id: string
          vendor: string
        }
        Update: {
          accept_token?: string | null
          accepted_at?: string | null
          accepted_by?: string | null
          action_taken?: string
          amount_paid?: number
          approval_date?: string | null
          approval_status?: string | null
          approved_by?: string | null
          balance?: number
          completed_by?: string | null
          completion_date?: string | null
          cost?: number
          created_at?: string
          created_from_issue?: boolean
          customer_notes?: string | null
          date_completed?: string | null
          decline_notes?: string | null
          decline_reason?: string | null
          decline_token?: string | null
          declined_at?: string | null
          declined_by?: string | null
          deposit_amount?: number | null
          deposit_date?: string | null
          deposit_processed?: boolean | null
          deposit_required?: number | null
          diagnosis_notes?: string | null
          diagnosis_title?: string | null
          down_payment?: number
          history_posted_at?: string | null
          id?: string
          inspection_id?: string | null
          is_rental_blocking?: boolean
          issue_description?: string | null
          labor_breakdown?: NonNullable<Json>
          labor_cost?: number
          line_items?: NonNullable<Json>
          mechanic_name?: string | null
          mechanic_notes?: string | null
          mechanic_phone?: string | null
          mechanic_shop?: string | null
          mileage_at_service?: number
          next_service_due?: string
          notes?: string | null
          original_issue_id?: string | null
          parts_breakdown?: NonNullable<Json>
          parts_cost?: number
          parts_list?: Json | null
          problem_category?: string | null
          repair_request_notes?: string | null
          runner_id?: string | null
          selected_solution?: Json | null
          service_type?: string
          solutions?: Json | null
          source?: string
          source_inspection_id?: string | null
          source_work_order_id?: string | null
          split_index?: number | null
          split_total?: number | null
          status?: string | null
          updated_at?: string
          vehicle_id?: string
          vendor?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_source_inspection_id_fkey"
            columns: ["source_inspection_id"]
            isOneToOne: false
            referencedRelation: "inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          audience_label: string | null
          body: string
          channel: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          scheduled_at: string | null
          skipped_count: number
          started_at: string | null
          status: string
          subject: string | null
          total_recipients: number
          unknown_consent_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience_label?: string | null
          body: string
          channel?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          scheduled_at?: string | null
          skipped_count?: number
          started_at?: string | null
          status?: string
          subject?: string | null
          total_recipients?: number
          unknown_consent_count?: number
          updated_at?: string
        }
        Update: {
          audience_label?: string | null
          body?: string
          channel?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          scheduled_at?: string | null
          skipped_count?: number
          started_at?: string | null
          status?: string
          subject?: string | null
          total_recipients?: number
          unknown_consent_count?: number
          updated_at?: string
        }
        Relationships: []
      }
      marketing_recipients: {
        Row: {
          campaign_id: string
          clicked_at: string | null
          consent_status: string | null
          created_at: string
          customer_id: string | null
          error: string | null
          id: string
          message: string | null
          name: string | null
          normalized_phone: string | null
          opted_out_at: string | null
          phone: string | null
          replied_at: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          clicked_at?: string | null
          consent_status?: string | null
          created_at?: string
          customer_id?: string | null
          error?: string | null
          id?: string
          message?: string | null
          name?: string | null
          normalized_phone?: string | null
          opted_out_at?: string | null
          phone?: string | null
          replied_at?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          clicked_at?: string | null
          consent_status?: string | null
          created_at?: string
          customer_id?: string | null
          error?: string | null
          id?: string
          message?: string | null
          name?: string | null
          normalized_phone?: string | null
          opted_out_at?: string | null
          phone?: string | null
          replied_at?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_segments: {
        Row: {
          created_at: string
          created_by: string | null
          customer_ids: NonNullable<Json>
          filters: NonNullable<Json>
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_ids?: NonNullable<Json>
          filters?: NonNullable<Json>
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_ids?: NonNullable<Json>
          filters?: NonNullable<Json>
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      marketing_templates: {
        Row: {
          body: string
          category: string
          channel: string
          created_at: string
          id: string
          name: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          category?: string
          channel?: string
          created_at?: string
          id?: string
          name: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          channel?: string
          created_at?: string
          id?: string
          name?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      mechanic_jobs: {
        Row: {
          additional_context: string | null
          checklist_items: NonNullable<Json>
          checklist_results: Json | null
          completed_by_kind: string | null
          completed_by_name: string | null
          created_at: string
          created_by_admin: string | null
          estimated_hours: number | null
          id: string
          issue_description: string | null
          labour_cost: number
          maintenance_id: string
          mechanic_name: string
          mechanic_notes: string | null
          mechanic_phone: string
          mechanic_recommendations: string | null
          mechanic_shop: string | null
          parts_list: Json | null
          sent_at: string
          status: string
          submitted_at: string | null
          token: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          additional_context?: string | null
          checklist_items?: NonNullable<Json>
          checklist_results?: Json | null
          completed_by_kind?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by_admin?: string | null
          estimated_hours?: number | null
          id?: string
          issue_description?: string | null
          labour_cost?: number
          maintenance_id: string
          mechanic_name: string
          mechanic_notes?: string | null
          mechanic_phone: string
          mechanic_recommendations?: string | null
          mechanic_shop?: string | null
          parts_list?: Json | null
          sent_at?: string
          status?: string
          submitted_at?: string | null
          token: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          additional_context?: string | null
          checklist_items?: NonNullable<Json>
          checklist_results?: Json | null
          completed_by_kind?: string | null
          completed_by_name?: string | null
          created_at?: string
          created_by_admin?: string | null
          estimated_hours?: number | null
          id?: string
          issue_description?: string | null
          labour_cost?: number
          maintenance_id?: string
          mechanic_name?: string
          mechanic_notes?: string | null
          mechanic_phone?: string
          mechanic_recommendations?: string | null
          mechanic_shop?: string | null
          parts_list?: Json | null
          sent_at?: string
          status?: string
          submitted_at?: string | null
          token?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      mechanics: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          phone: string
          shop: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          phone: string
          shop?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          phone?: string
          shop?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      notification_settings: {
        Row: {
          admin_phone: string | null
          app_enabled: boolean
          created_at: string
          enabled: boolean
          frequency: string
          id: string
          link_base_url: string | null
          link_template: string | null
          master_sms_enabled: boolean
          message_template: string | null
          notification_type: string
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          recipient_number: string | null
          recipient_type: string
          send_day: string | null
          send_time: string | null
          sms_enabled: boolean
          toggles: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_phone?: string | null
          app_enabled?: boolean
          created_at?: string
          enabled?: boolean
          frequency?: string
          id?: string
          link_base_url?: string | null
          link_template?: string | null
          master_sms_enabled?: boolean
          message_template?: string | null
          notification_type: string
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          recipient_number?: string | null
          recipient_type?: string
          send_day?: string | null
          send_time?: string | null
          sms_enabled?: boolean
          toggles?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          admin_phone?: string | null
          app_enabled?: boolean
          created_at?: string
          enabled?: boolean
          frequency?: string
          id?: string
          link_base_url?: string | null
          link_template?: string | null
          master_sms_enabled?: boolean
          message_template?: string | null
          notification_type?: string
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          recipient_number?: string | null
          recipient_type?: string
          send_day?: string | null
          send_time?: string | null
          sms_enabled?: boolean
          toggles?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      packet_settings: {
        Row: {
          created_at: string
          default_authority: string
          default_packet_layout: NonNullable<Json>
          id: string
          signature_url: string | null
          signer_company: string
          signer_name: string
          signer_title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_authority?: string
          default_packet_layout?: NonNullable<Json>
          id?: string
          signature_url?: string | null
          signer_company?: string
          signer_name?: string
          signer_title?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_authority?: string
          default_packet_layout?: NonNullable<Json>
          id?: string
          signature_url?: string | null
          signer_company?: string
          signer_name?: string
          signer_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      paperwork_tasks: {
        Row: {
          assignee: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          due_date: string | null
          id: string
          issue: string
          notes: string | null
          status: string
          task_type: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          assignee: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          issue: string
          notes?: string | null
          status?: string
          task_type: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          assignee?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          issue?: string
          notes?: string | null
          status?: string
          task_type?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      part_inquiries: {
        Row: {
          created_at: string
          id: string
          link_sent_at: string | null
          make: string | null
          model: string | null
          notes: string | null
          part_name: string
          plate: string | null
          quote_availability: string | null
          quote_notes: string | null
          quote_price: number | null
          quoted_at: string | null
          sent_by: string | null
          status: string
          sub_model: string | null
          supplier_id: string | null
          supplier_name: string | null
          supplier_phone: string | null
          token: string
          token_expires_at: string | null
          updated_at: string
          viewed_at: string | null
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link_sent_at?: string | null
          make?: string | null
          model?: string | null
          notes?: string | null
          part_name: string
          plate?: string | null
          quote_availability?: string | null
          quote_notes?: string | null
          quote_price?: number | null
          quoted_at?: string | null
          sent_by?: string | null
          status?: string
          sub_model?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          supplier_phone?: string | null
          token: string
          token_expires_at?: string | null
          updated_at?: string
          viewed_at?: string | null
          vin?: string | null
          year?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          link_sent_at?: string | null
          make?: string | null
          model?: string | null
          notes?: string | null
          part_name?: string
          plate?: string | null
          quote_availability?: string | null
          quote_notes?: string | null
          quote_price?: number | null
          quoted_at?: string | null
          sent_by?: string | null
          status?: string
          sub_model?: string | null
          supplier_id?: string | null
          supplier_name?: string | null
          supplier_phone?: string | null
          token?: string
          token_expires_at?: string | null
          updated_at?: string
          viewed_at?: string | null
          vin?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "part_inquiries_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "parts_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      parts_suppliers: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          phone: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_audit_log: {
        Row: {
          action: string
          actor: string | null
          after_value: Json | null
          before_value: Json | null
          created_at: string
          id: string
          payment_id: string
          reason: string | null
          rental_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          after_value?: Json | null
          before_value?: Json | null
          created_at?: string
          id?: string
          payment_id: string
          reason?: string | null
          rental_id?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          after_value?: Json | null
          before_value?: Json | null
          created_at?: string
          id?: string
          payment_id?: string
          reason?: string | null
          rental_id?: string | null
        }
        Relationships: []
      }
      payment_link_logs: {
        Row: {
          amount_cents: number
          channels: string[]
          created_at: string
          custom_message: string | null
          id: string
          link_url: string | null
          reason: string | null
          rental_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          channels?: string[]
          created_at?: string
          custom_message?: string | null
          id?: string
          link_url?: string | null
          reason?: string | null
          rental_id: string
        }
        Update: {
          amount_cents?: number
          channels?: string[]
          created_at?: string
          custom_message?: string | null
          id?: string
          link_url?: string | null
          reason?: string | null
          rental_id?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          driver_id: string
          due_date: string
          id: string
          kind: string
          method: string | null
          note: string | null
          paid_date: string | null
          rental_id: string
          status: string
          stripe_charge_id: string | null
          stripe_checkout_session_id: string | null
          stripe_event_id: string | null
          stripe_payment_intent_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          driver_id: string
          due_date: string
          id: string
          kind?: string
          method?: string | null
          note?: string | null
          paid_date?: string | null
          rental_id: string
          status?: string
          stripe_charge_id?: string | null
          stripe_checkout_session_id?: string | null
          stripe_event_id?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          driver_id?: string
          due_date?: string
          id?: string
          kind?: string
          method?: string | null
          note?: string | null
          paid_date?: string | null
          rental_id?: string
          status?: string
          stripe_charge_id?: string | null
          stripe_checkout_session_id?: string | null
          stripe_event_id?: string | null
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_lines: {
        Row: {
          created_at: string
          gross: number
          hours: number
          id: string
          net: number
          run_id: string
          sort_order: number
          staff_id: string
          status: string
          vehicles: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gross?: number
          hours?: number
          id?: string
          net?: number
          run_id: string
          sort_order?: number
          staff_id: string
          status?: string
          vehicles?: number
        }
        Update: {
          created_at?: string
          gross?: number
          hours?: number
          id?: string
          net?: number
          run_id?: string
          sort_order?: number
          staff_id?: string
          status?: string
          vehicles?: number
        }
        Relationships: [
          {
            foreignKeyName: "payroll_lines_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          created_at: string
          id: string
          period_end: string
          period_start: string
          run_date: string
          status: string
          total_payout: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          period_end: string
          period_start: string
          run_date?: string
          status?: string
          total_payout?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          period_end?: string
          period_start?: string
          run_date?: string
          status?: string
          total_payout?: number
          updated_at?: string
        }
        Relationships: []
      }
      pending_inspections: {
        Row: {
          created_at: string
          rental_id: string
          runner_phone: string | null
          token: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          rental_id: string
          runner_phone?: string | null
          token: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          rental_id?: string
          runner_phone?: string | null
          token?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      plate_renter_matches: {
        Row: {
          agreement_path: string | null
          agreement_url: string | null
          created_at: string
          created_by: string | null
          driver_id: string
          plate: string
          renter_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreement_path?: string | null
          agreement_url?: string | null
          created_at?: string
          created_by?: string | null
          driver_id: string
          plate: string
          renter_name: string
          updated_at?: string
        }
        Update: {
          agreement_path?: string | null
          agreement_url?: string | null
          created_at?: string
          created_by?: string | null
          driver_id?: string
          plate?: string
          renter_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      portal_tokens: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          reservation_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          reservation_id: string
          token: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          reservation_id?: string
          token?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          driver_ref: string | null
          email: string | null
          first_name: string | null
          full_name: string | null
          id: string
          last_name: string | null
          must_reset_password: boolean
          phone: string | null
          real_email: string | null
          staff_ref: string | null
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          driver_ref?: string | null
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          id: string
          last_name?: string | null
          must_reset_password?: boolean
          phone?: string | null
          real_email?: string | null
          staff_ref?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          created_at?: string
          driver_ref?: string | null
          email?: string | null
          first_name?: string | null
          full_name?: string | null
          id?: string
          last_name?: string | null
          must_reset_password?: boolean
          phone?: string | null
          real_email?: string | null
          staff_ref?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      ram_expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          expense_date: string
          id: string
          name: string
          paid_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string
          expense_date: string
          id?: string
          name: string
          paid_by: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          expense_date?: string
          id?: string
          name?: string
          paid_by?: string
          updated_at?: string
        }
        Relationships: []
      }
      receipts: {
        Row: {
          amount_paid: number
          created_at: string
          created_by: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          items: NonNullable<Json>
          notes: string | null
          payment_received_date: string | null
          period_end: string | null
          period_start: string | null
          receipt_date: string
          receipt_number: string
          rental_id: string | null
          subtotal: number
          tax_amount: number
          tax_rate: number
          total: number
          updated_at: string
          vehicle_label: string | null
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          payment_received_date?: string | null
          period_end?: string | null
          period_start?: string | null
          receipt_date?: string
          receipt_number?: string
          rental_id?: string | null
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total?: number
          updated_at?: string
          vehicle_label?: string | null
        }
        Update: {
          amount_paid?: number
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          payment_received_date?: string | null
          period_end?: string | null
          period_start?: string | null
          receipt_date?: string
          receipt_number?: string
          rental_id?: string | null
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total?: number
          updated_at?: string
          vehicle_label?: string | null
        }
        Relationships: []
      }
      refund_recovery: {
        Row: {
          amount: number
          created_at: string
          customer_notified: boolean
          driver_id: string | null
          id: string
          note: string | null
          refunded_at: string
          rental_id: string | null
          source: string
          status: string
          stripe_charge_id: string | null
          stripe_refund_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          customer_notified?: boolean
          driver_id?: string | null
          id?: string
          note?: string | null
          refunded_at?: string
          rental_id?: string | null
          source?: string
          status?: string
          stripe_charge_id?: string | null
          stripe_refund_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          customer_notified?: boolean
          driver_id?: string | null
          id?: string
          note?: string | null
          refunded_at?: string
          rental_id?: string | null
          source?: string
          status?: string
          stripe_charge_id?: string | null
          stripe_refund_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      refund_requests: {
        Row: {
          amount: number
          created_at: string
          decided_at: string | null
          decided_by: string | null
          denial_reason: string | null
          error: string | null
          id: string
          payment_id: string | null
          reason: string | null
          rental_id: string
          requested_by: string | null
          requester_name: string | null
          requester_role: string
          status: string
          stripe_charge_id: string | null
          stripe_payment_intent_id: string | null
          stripe_refund_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          denial_reason?: string | null
          error?: string | null
          id?: string
          payment_id?: string | null
          reason?: string | null
          rental_id: string
          requested_by?: string | null
          requester_name?: string | null
          requester_role: string
          status?: string
          stripe_charge_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_refund_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          denial_reason?: string | null
          error?: string | null
          id?: string
          payment_id?: string | null
          reason?: string | null
          rental_id?: string
          requested_by?: string | null
          requester_name?: string | null
          requester_role?: string
          status?: string
          stripe_charge_id?: string | null
          stripe_payment_intent_id?: string | null
          stripe_refund_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      reminder_log: {
        Row: {
          id: string
          message: string | null
          phone: string | null
          reminder_type: string
          rental_id: string
          sent_at: string
          target_date: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          message?: string | null
          phone?: string | null
          reminder_type: string
          rental_id: string
          sent_at?: string
          target_date: string
        }
        Update: {
          id?: string
          message?: string | null
          phone?: string | null
          reminder_type?: string
          rental_id?: string
          sent_at?: string
          target_date?: string
        }
        Relationships: []
      }
      rental_charges: {
        Row: {
          amount: number
          charge_date: string
          created_at: string
          environment: string
          error_msg: string | null
          id: string
          period_label: string | null
          rental_id: string
          status: string
          stripe_payment_intent_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          charge_date?: string
          created_at?: string
          environment?: string
          error_msg?: string | null
          id?: string
          period_label?: string | null
          rental_id: string
          status: string
          stripe_payment_intent_id?: string | null
        }
        Update: {
          amount?: number
          charge_date?: string
          created_at?: string
          environment?: string
          error_msg?: string | null
          id?: string
          period_label?: string | null
          rental_id?: string
          status?: string
          stripe_payment_intent_id?: string | null
        }
        Relationships: []
      }
      rental_extensions: {
        Row: {
          additional_amount: number
          agreement_version: string | null
          created_at: string
          extended_at: string
          id: string
          invoice_id: string | null
          new_end_date: string
          paid_at: string | null
          payment_id: string | null
          period_label: string
          periods: number
          previous_end_date: string | null
          rental_id: string
          signature_data_url: string | null
          signed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          additional_amount?: number
          agreement_version?: string | null
          created_at?: string
          extended_at?: string
          id: string
          invoice_id?: string | null
          new_end_date: string
          paid_at?: string | null
          payment_id?: string | null
          period_label: string
          periods: number
          previous_end_date?: string | null
          rental_id: string
          signature_data_url?: string | null
          signed_by?: string | null
          status?: string
        }
        Update: {
          additional_amount?: number
          agreement_version?: string | null
          created_at?: string
          extended_at?: string
          id?: string
          invoice_id?: string | null
          new_end_date?: string
          paid_at?: string | null
          payment_id?: string | null
          period_label?: string
          periods?: number
          previous_end_date?: string | null
          rental_id?: string
          signature_data_url?: string | null
          signed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "rental_extensions_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      rental_share_links: {
        Row: {
          billing_period: string
          consumed_at: string | null
          consumed_rental_id: string | null
          created_at: string
          created_by: string | null
          daily_rate: number
          deposit: number
          expires_at: string
          notes: string | null
          rate: number
          start_date: string
          token: string
          vehicle_id: string
          weekly_rate: number
        }
        ComputedFields: never
        Insert: {
          billing_period?: string
          consumed_at?: string | null
          consumed_rental_id?: string | null
          created_at?: string
          created_by?: string | null
          daily_rate?: number
          deposit?: number
          expires_at?: string
          notes?: string | null
          rate?: number
          start_date: string
          token: string
          vehicle_id: string
          weekly_rate?: number
        }
        Update: {
          billing_period?: string
          consumed_at?: string | null
          consumed_rental_id?: string | null
          created_at?: string
          created_by?: string | null
          daily_rate?: number
          deposit?: number
          expires_at?: string
          notes?: string | null
          rate?: number
          start_date?: string
          token?: string
          vehicle_id?: string
          weekly_rate?: number
        }
        Relationships: []
      }
      rentals: {
        Row: {
          accident_report: Json | null
          accident_token: string | null
          activated_at: string | null
          agreement_pdf_generated_at: string | null
          agreement_pdf_url: string | null
          agreement_version: string | null
          auto_renew: boolean
          base_amount: number | null
          billing_cadence: string | null
          billing_period: string | null
          card_owner_id_url: string | null
          card_owner_name: string | null
          card_owner_selfie_url: string | null
          cardholder_license_url: string | null
          cardholder_name: string | null
          cardholder_phone: string | null
          cardholder_relationship: string | null
          cardholder_verified_at: string | null
          client_signature_url: string | null
          client_signed_at: string | null
          created_at: string
          created_from_waitlist: boolean
          current_period_end: string | null
          deposit_paid: number
          discount_total: number
          driver_id: string
          end_date: string | null
          extension_declined_at: string | null
          extension_link_sent: boolean
          extension_link_sent_date: string | null
          final_charge_amount: number | null
          final_charge_breakdown: Json | null
          id: string
          import_source: string | null
          last_auto_renew_date: string | null
          legacy_id: string | null
          license_image_url: string | null
          mileage_in: number | null
          mileage_out: number | null
          name_match_score: number | null
          name_match_status: string | null
          name_mismatch_flag: boolean
          notes: string | null
          notes_updated_at: string | null
          paid_days_window: number
          payer_id_image_url: string | null
          payer_name_extracted: string | null
          payer_phone: string | null
          payment_link_auto_sent_at: string | null
          payment_received: boolean
          payment_status: string
          pending_created_at: string | null
          portal_link_sends: NonNullable<Json>
          prior_balance: number
          rate: number | null
          rate_amount: number | null
          receipt_pdf_generated_at: string | null
          receipt_pdf_url: string | null
          renewal_link_sent: boolean
          renewal_link_sent_at: string | null
          reservation_status: string | null
          return_inspection_id: string | null
          returned_at: string | null
          selfie_image_url: string | null
          sign_token: string | null
          signature_data_url: string | null
          signed_at: string | null
          signed_by: string | null
          skip_daily_minimum: boolean
          source: string | null
          staff_review_status: string | null
          start_date: string
          stripe_customer_id: string | null
          stripe_payment_method_id: string | null
          swap_history: NonNullable<Json>
          tags: string | null
          third_party_payer: boolean
          updated_at: string
          vehicle_id: string
          verification_events: NonNullable<Json>
          verification_link_sent_at: string | null
          verification_link_sent_by: string | null
          verification_resend_count: number
          verification_reviewed_at: string | null
          verification_reviewed_by: string | null
          verification_status: string | null
          verification_timestamp: string | null
          verification_token: string | null
          verification_token_expires_at: string | null
          weekly_rate: number
        }
        ComputedFields: never
        Insert: {
          accident_report?: Json | null
          accident_token?: string | null
          activated_at?: string | null
          agreement_pdf_generated_at?: string | null
          agreement_pdf_url?: string | null
          agreement_version?: string | null
          auto_renew?: boolean
          base_amount?: number | null
          billing_cadence?: string | null
          billing_period?: string | null
          card_owner_id_url?: string | null
          card_owner_name?: string | null
          card_owner_selfie_url?: string | null
          cardholder_license_url?: string | null
          cardholder_name?: string | null
          cardholder_phone?: string | null
          cardholder_relationship?: string | null
          cardholder_verified_at?: string | null
          client_signature_url?: string | null
          client_signed_at?: string | null
          created_at?: string
          created_from_waitlist?: boolean
          current_period_end?: string | null
          deposit_paid?: number
          discount_total?: number
          driver_id: string
          end_date?: string | null
          extension_declined_at?: string | null
          extension_link_sent?: boolean
          extension_link_sent_date?: string | null
          final_charge_amount?: number | null
          final_charge_breakdown?: Json | null
          id: string
          import_source?: string | null
          last_auto_renew_date?: string | null
          legacy_id?: string | null
          license_image_url?: string | null
          mileage_in?: number | null
          mileage_out?: number | null
          name_match_score?: number | null
          name_match_status?: string | null
          name_mismatch_flag?: boolean
          notes?: string | null
          notes_updated_at?: string | null
          paid_days_window?: number
          payer_id_image_url?: string | null
          payer_name_extracted?: string | null
          payer_phone?: string | null
          payment_link_auto_sent_at?: string | null
          payment_received?: boolean
          payment_status?: string
          pending_created_at?: string | null
          portal_link_sends?: NonNullable<Json>
          prior_balance?: number
          rate?: number | null
          rate_amount?: number | null
          receipt_pdf_generated_at?: string | null
          receipt_pdf_url?: string | null
          renewal_link_sent?: boolean
          renewal_link_sent_at?: string | null
          reservation_status?: string | null
          return_inspection_id?: string | null
          returned_at?: string | null
          selfie_image_url?: string | null
          sign_token?: string | null
          signature_data_url?: string | null
          signed_at?: string | null
          signed_by?: string | null
          skip_daily_minimum?: boolean
          source?: string | null
          staff_review_status?: string | null
          start_date: string
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
          swap_history?: NonNullable<Json>
          tags?: string | null
          third_party_payer?: boolean
          updated_at?: string
          vehicle_id: string
          verification_events?: NonNullable<Json>
          verification_link_sent_at?: string | null
          verification_link_sent_by?: string | null
          verification_resend_count?: number
          verification_reviewed_at?: string | null
          verification_reviewed_by?: string | null
          verification_status?: string | null
          verification_timestamp?: string | null
          verification_token?: string | null
          verification_token_expires_at?: string | null
          weekly_rate?: number
        }
        Update: {
          accident_report?: Json | null
          accident_token?: string | null
          activated_at?: string | null
          agreement_pdf_generated_at?: string | null
          agreement_pdf_url?: string | null
          agreement_version?: string | null
          auto_renew?: boolean
          base_amount?: number | null
          billing_cadence?: string | null
          billing_period?: string | null
          card_owner_id_url?: string | null
          card_owner_name?: string | null
          card_owner_selfie_url?: string | null
          cardholder_license_url?: string | null
          cardholder_name?: string | null
          cardholder_phone?: string | null
          cardholder_relationship?: string | null
          cardholder_verified_at?: string | null
          client_signature_url?: string | null
          client_signed_at?: string | null
          created_at?: string
          created_from_waitlist?: boolean
          current_period_end?: string | null
          deposit_paid?: number
          discount_total?: number
          driver_id?: string
          end_date?: string | null
          extension_declined_at?: string | null
          extension_link_sent?: boolean
          extension_link_sent_date?: string | null
          final_charge_amount?: number | null
          final_charge_breakdown?: Json | null
          id?: string
          import_source?: string | null
          last_auto_renew_date?: string | null
          legacy_id?: string | null
          license_image_url?: string | null
          mileage_in?: number | null
          mileage_out?: number | null
          name_match_score?: number | null
          name_match_status?: string | null
          name_mismatch_flag?: boolean
          notes?: string | null
          notes_updated_at?: string | null
          paid_days_window?: number
          payer_id_image_url?: string | null
          payer_name_extracted?: string | null
          payer_phone?: string | null
          payment_link_auto_sent_at?: string | null
          payment_received?: boolean
          payment_status?: string
          pending_created_at?: string | null
          portal_link_sends?: NonNullable<Json>
          prior_balance?: number
          rate?: number | null
          rate_amount?: number | null
          receipt_pdf_generated_at?: string | null
          receipt_pdf_url?: string | null
          renewal_link_sent?: boolean
          renewal_link_sent_at?: string | null
          reservation_status?: string | null
          return_inspection_id?: string | null
          returned_at?: string | null
          selfie_image_url?: string | null
          sign_token?: string | null
          signature_data_url?: string | null
          signed_at?: string | null
          signed_by?: string | null
          skip_daily_minimum?: boolean
          source?: string | null
          staff_review_status?: string | null
          start_date?: string
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
          swap_history?: NonNullable<Json>
          tags?: string | null
          third_party_payer?: boolean
          updated_at?: string
          vehicle_id?: string
          verification_events?: NonNullable<Json>
          verification_link_sent_at?: string | null
          verification_link_sent_by?: string | null
          verification_resend_count?: number
          verification_reviewed_at?: string | null
          verification_reviewed_by?: string | null
          verification_status?: string | null
          verification_timestamp?: string | null
          verification_token?: string | null
          verification_token_expires_at?: string | null
          weekly_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "rentals_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rentals_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      renter_issues: {
        Row: {
          closed_at: string | null
          created_at: string
          created_by: string | null
          date_opened: string
          description: string
          driver_id: string | null
          due_date: string | null
          id: string
          issue_type: string
          needs_owner: boolean
          next_step: string | null
          notes: string | null
          owner: string | null
          priority: string
          status: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          date_opened?: string
          description: string
          driver_id?: string | null
          due_date?: string | null
          id?: string
          issue_type: string
          needs_owner?: boolean
          next_step?: string | null
          notes?: string | null
          owner?: string | null
          priority?: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          closed_at?: string | null
          created_at?: string
          created_by?: string | null
          date_opened?: string
          description?: string
          driver_id?: string | null
          due_date?: string | null
          id?: string
          issue_type?: string
          needs_owner?: boolean
          next_step?: string | null
          notes?: string | null
          owner?: string | null
          priority?: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "renter_issues_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renter_issues_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      renter_messages: {
        Row: {
          created_at: string
          direction: string
          driver_id: string | null
          ghl_message_id: string | null
          id: string
          message: string
          phone: string | null
          read: boolean
          sent_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction: string
          driver_id?: string | null
          ghl_message_id?: string | null
          id?: string
          message: string
          phone?: string | null
          read?: boolean
          sent_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          direction?: string
          driver_id?: string | null
          ghl_message_id?: string | null
          id?: string
          message?: string
          phone?: string | null
          read?: boolean
          sent_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "renter_messages_driver_id_fkey"
            columns: ["driver_id"]
            isOneToOne: false
            referencedRelation: "drivers"
            referencedColumns: ["id"]
          },
        ]
      }
      repair_history: {
        Row: {
          completed_by: string | null
          created_at: string
          id: string
          issue: string | null
          labor_cost: number
          maintenance_id: string | null
          mechanic_name: string | null
          mechanic_phone: string | null
          mechanic_shop: string | null
          notes: string | null
          parts: string | null
          parts_cost: number
          parts_list: Json | null
          repair_date: string
          total_cost: number
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          completed_by?: string | null
          created_at?: string
          id?: string
          issue?: string | null
          labor_cost?: number
          maintenance_id?: string | null
          mechanic_name?: string | null
          mechanic_phone?: string | null
          mechanic_shop?: string | null
          notes?: string | null
          parts?: string | null
          parts_cost?: number
          parts_list?: Json | null
          repair_date: string
          total_cost?: number
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          completed_by?: string | null
          created_at?: string
          id?: string
          issue?: string | null
          labor_cost?: number
          maintenance_id?: string | null
          mechanic_name?: string | null
          mechanic_phone?: string | null
          mechanic_shop?: string | null
          notes?: string | null
          parts?: string | null
          parts_cost?: number
          parts_list?: Json | null
          repair_date?: string
          total_cost?: number
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      repair_scorecard: {
        Row: {
          cost: number
          created_at: string
          days_in_repair: number
          id: string
          issue_category: string | null
          maintenance_id: string | null
          repair_date: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          days_in_repair?: number
          id?: string
          issue_category?: string | null
          maintenance_id?: string | null
          repair_date: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          days_in_repair?: number
          id?: string
          issue_category?: string | null
          maintenance_id?: string | null
          repair_date?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      repair_types: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      reservation_log: {
        Row: {
          created_at: string
          created_by: string | null
          description: string
          entry_type: string
          id: string
          maintenance_id: string | null
          problem_category: string | null
          reservation_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description: string
          entry_type: string
          id?: string
          maintenance_id?: string | null
          problem_category?: string | null
          reservation_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string
          entry_type?: string
          id?: string
          maintenance_id?: string | null
          problem_category?: string | null
          reservation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reservation_log_maintenance_id_fkey"
            columns: ["maintenance_id"]
            isOneToOne: false
            referencedRelation: "maintenance"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reservation_log_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      rm_cards: {
        Row: {
          created_at: string
          created_by_admin: string | null
          id: string
          inspector_name: string | null
          inspector_phone: string | null
          inspector_type: string
          items_checked: NonNullable<Json>
          mileage_at_inspection: number | null
          overall_notes: string | null
          status: string
          submitted_at: string | null
          token: string | null
          token_expires_at: string | null
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_admin?: string | null
          id?: string
          inspector_name?: string | null
          inspector_phone?: string | null
          inspector_type?: string
          items_checked?: NonNullable<Json>
          mileage_at_inspection?: number | null
          overall_notes?: string | null
          status?: string
          submitted_at?: string | null
          token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by_admin?: string | null
          id?: string
          inspector_name?: string | null
          inspector_phone?: string | null
          inspector_type?: string
          items_checked?: NonNullable<Json>
          mileage_at_inspection?: number | null
          overall_notes?: string | null
          status?: string
          submitted_at?: string | null
          token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      rto_contracts: {
        Row: {
          address: string | null
          agreement_date: string
          cancel_fee: number
          city_state_zip: string | null
          created_at: string
          customer_name: string
          customer_signature: string | null
          customer_signed_name: string | null
          down_payment: number
          driver_id: string | null
          email: string | null
          first_due_date: string | null
          id: string
          late_fee_per_day: number
          license_number: string | null
          notes: string | null
          num_payments: number
          odometer: string | null
          phone: string | null
          plate: string | null
          rep_signed_name: string | null
          sent_at: string | null
          sign_token: string | null
          signed_at: string | null
          staff_seen: boolean
          status: string
          updated_at: string
          vehicle_color: string | null
          vehicle_id: string | null
          vehicle_make: string | null
          vehicle_model: string | null
          vehicle_year: string | null
          vin: string | null
          weekly_amount: number
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agreement_date?: string
          cancel_fee?: number
          city_state_zip?: string | null
          created_at?: string
          customer_name?: string
          customer_signature?: string | null
          customer_signed_name?: string | null
          down_payment?: number
          driver_id?: string | null
          email?: string | null
          first_due_date?: string | null
          id?: string
          late_fee_per_day?: number
          license_number?: string | null
          notes?: string | null
          num_payments?: number
          odometer?: string | null
          phone?: string | null
          plate?: string | null
          rep_signed_name?: string | null
          sent_at?: string | null
          sign_token?: string | null
          signed_at?: string | null
          staff_seen?: boolean
          status?: string
          updated_at?: string
          vehicle_color?: string | null
          vehicle_id?: string | null
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: string | null
          vin?: string | null
          weekly_amount?: number
        }
        Update: {
          address?: string | null
          agreement_date?: string
          cancel_fee?: number
          city_state_zip?: string | null
          created_at?: string
          customer_name?: string
          customer_signature?: string | null
          customer_signed_name?: string | null
          down_payment?: number
          driver_id?: string | null
          email?: string | null
          first_due_date?: string | null
          id?: string
          late_fee_per_day?: number
          license_number?: string | null
          notes?: string | null
          num_payments?: number
          odometer?: string | null
          phone?: string | null
          plate?: string | null
          rep_signed_name?: string | null
          sent_at?: string | null
          sign_token?: string | null
          signed_at?: string | null
          staff_seen?: boolean
          status?: string
          updated_at?: string
          vehicle_color?: string | null
          vehicle_id?: string | null
          vehicle_make?: string | null
          vehicle_model?: string | null
          vehicle_year?: string | null
          vin?: string | null
          weekly_amount?: number
        }
        Relationships: []
      }
      rto_payments: {
        Row: {
          amount: number
          contract_id: string
          created_at: string
          id: string
          late_fee: number
          method: string
          note: string | null
          paid_at: string
          stripe_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          contract_id: string
          created_at?: string
          id?: string
          late_fee?: number
          method?: string
          note?: string | null
          paid_at?: string
          stripe_session_id?: string | null
        }
        Update: {
          amount?: number
          contract_id?: string
          created_at?: string
          id?: string
          late_fee?: number
          method?: string
          note?: string | null
          paid_at?: string
          stripe_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rto_payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "rto_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      runner_tasks: {
        Row: {
          accepted_at: string | null
          assigned_at: string
          assigned_by: string | null
          checklist: NonNullable<Json>
          checklist_results: Json | null
          completed_at: string | null
          completion: Json | null
          completion_ack_at: string | null
          created_at: string
          customer_id: string | null
          details: NonNullable<Json>
          due_date: string | null
          forced: boolean
          id: string
          instructions: string | null
          location: string | null
          mileage: number | null
          notes: string | null
          photo_urls: string[]
          photos_count_required: number
          priority: string
          requires_photos: boolean
          review_action: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          runner_id: string | null
          runner_name: string | null
          runner_notes: string | null
          runner_pay: number | null
          runner_phone: string | null
          scheduled_at: string | null
          sent_at: string | null
          status: string
          submitted_at: string | null
          title: string | null
          token: string | null
          token_expires_at: string | null
          type: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          assigned_at?: string
          assigned_by?: string | null
          checklist?: NonNullable<Json>
          checklist_results?: Json | null
          completed_at?: string | null
          completion?: Json | null
          completion_ack_at?: string | null
          created_at?: string
          customer_id?: string | null
          details?: NonNullable<Json>
          due_date?: string | null
          forced?: boolean
          id?: string
          instructions?: string | null
          location?: string | null
          mileage?: number | null
          notes?: string | null
          photo_urls?: string[]
          photos_count_required?: number
          priority?: string
          requires_photos?: boolean
          review_action?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          runner_id?: string | null
          runner_name?: string | null
          runner_notes?: string | null
          runner_pay?: number | null
          runner_phone?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          submitted_at?: string | null
          title?: string | null
          token?: string | null
          token_expires_at?: string | null
          type?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          assigned_at?: string
          assigned_by?: string | null
          checklist?: NonNullable<Json>
          checklist_results?: Json | null
          completed_at?: string | null
          completion?: Json | null
          completion_ack_at?: string | null
          created_at?: string
          customer_id?: string | null
          details?: NonNullable<Json>
          due_date?: string | null
          forced?: boolean
          id?: string
          instructions?: string | null
          location?: string | null
          mileage?: number | null
          notes?: string | null
          photo_urls?: string[]
          photos_count_required?: number
          priority?: string
          requires_photos?: boolean
          review_action?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          runner_id?: string | null
          runner_name?: string | null
          runner_notes?: string | null
          runner_pay?: number | null
          runner_phone?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          submitted_at?: string | null
          title?: string | null
          token?: string | null
          token_expires_at?: string | null
          type?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      runners: {
        Row: {
          created_at: string
          id: string
          name: string
          phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          phone: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_types: {
        Row: {
          created_at: string
          description: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      share_link_sms_log: {
        Row: {
          attempted_by: string | null
          created_at: string
          error_message: string | null
          id: string
          phone: string
          recipient_name: string | null
          status: string
          token: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempted_by?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          phone: string
          recipient_name?: string | null
          status: string
          token: string
          vehicle_id?: string | null
        }
        Update: {
          attempted_by?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          phone?: string
          recipient_name?: string | null
          status?: string
          token?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      staff: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          pay_rate: number
          pay_type: string
          phone: string
          role: string
          status: string
          stripe_connected: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          full_name: string
          id: string
          pay_rate?: number
          pay_type?: string
          phone?: string
          role?: string
          status?: string
          stripe_connected?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          pay_rate?: number
          pay_type?: string
          phone?: string
          role?: string
          status?: string
          stripe_connected?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      staff_setup_tokens: {
        Row: {
          consumed_at: string | null
          created_at: string
          created_by: string | null
          email: string
          expires_at: string
          first_name: string | null
          last_name: string | null
          phone: string | null
          role: Database["public"]["Enums"]["app_role"]
          token: string
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          created_at?: string
          created_by?: string | null
          email: string
          expires_at?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          role: Database["public"]["Enums"]["app_role"]
          token: string
        }
        Update: {
          consumed_at?: string | null
          created_at?: string
          created_by?: string | null
          email?: string
          expires_at?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount_cents: number | null
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          kind: string
          price_id: string | null
          product_id: string | null
          rental_id: string | null
          status: string
          stripe_customer_id: string
          stripe_session_id: string | null
          stripe_subscription_id: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          kind?: string
          price_id?: string | null
          product_id?: string | null
          rental_id?: string | null
          status?: string
          stripe_customer_id: string
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount_cents?: number | null
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          kind?: string
          price_id?: string | null
          product_id?: string | null
          rental_id?: string | null
          status?: string
          stripe_customer_id?: string
          stripe_session_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tracker_items: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          installed_by: string | null
          installed_date: string
          next_service_due: string | null
          parts_installed: string | null
          tracker_type: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          installed_by?: string | null
          installed_date?: string
          next_service_due?: string | null
          parts_installed?: string | null
          tracker_type: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          installed_by?: string | null
          installed_date?: string
          next_service_due?: string | null
          parts_installed?: string | null
          tracker_type?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracker_items_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_nav_layout: {
        Row: {
          created_at: string
          id: string
          is_starred_shortcut: boolean
          item_key: string
          position: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_starred_shortcut?: boolean
          item_key: string
          position?: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_starred_shortcut?: boolean
          item_key?: string
          position?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_ui_prefs: {
        Row: {
          created_at: string
          sidebar_layout: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          sidebar_layout?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          sidebar_layout?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vehicle_checklists: {
        Row: {
          assigned_runner_id: string | null
          assigned_runner_name: string | null
          assigned_runner_phone: string | null
          completed_at: string | null
          completed_by_name: string | null
          completed_by_runner_id: string | null
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          sent_at: string | null
          signature: string | null
          status: string
          token: string | null
          token_expires_at: string | null
          updated_at: string
          vehicle_can_list: boolean
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_runner_id?: string | null
          assigned_runner_name?: string | null
          assigned_runner_phone?: string | null
          completed_at?: string | null
          completed_by_name?: string | null
          completed_by_runner_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          sent_at?: string | null
          signature?: string | null
          status?: string
          token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          vehicle_can_list?: boolean
          vehicle_id: string
        }
        Update: {
          assigned_runner_id?: string | null
          assigned_runner_name?: string | null
          assigned_runner_phone?: string | null
          completed_at?: string | null
          completed_by_name?: string | null
          completed_by_runner_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          sent_at?: string | null
          signature?: string | null
          status?: string
          token?: string | null
          token_expires_at?: string | null
          updated_at?: string
          vehicle_can_list?: boolean
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_checklists_assigned_runner_id_fkey"
            columns: ["assigned_runner_id"]
            isOneToOne: false
            referencedRelation: "runners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_checklists_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_mileage_log: {
        Row: {
          actor: string | null
          applied: boolean
          created_at: string
          id: string
          new_mileage: number
          old_mileage: number | null
          source: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          applied?: boolean
          created_at?: string
          id?: string
          new_mileage: number
          old_mileage?: number | null
          source: string
          vehicle_id: string
        }
        Update: {
          actor?: string | null
          applied?: boolean
          created_at?: string
          id?: string
          new_mileage?: number
          old_mileage?: number | null
          source?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      vehicle_onboarding: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          insurance_card: boolean
          notes: string | null
          plate: string | null
          registration_expiry: string | null
          registration_on_file: boolean
          registration_photo_path: string | null
          tag_expiry: string | null
          tag_state: string | null
          tags_on_vehicle: boolean
          title_number: string | null
          title_photo_path: string | null
          title_state: string | null
          title_status: string | null
          titled: boolean
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          insurance_card: boolean
          notes?: string | null
          plate?: string | null
          registration_expiry?: string | null
          registration_on_file: boolean
          registration_photo_path?: string | null
          tag_expiry?: string | null
          tag_state?: string | null
          tags_on_vehicle: boolean
          title_number?: string | null
          title_photo_path?: string | null
          title_state?: string | null
          title_status?: string | null
          titled: boolean
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          insurance_card?: boolean
          notes?: string | null
          plate?: string | null
          registration_expiry?: string | null
          registration_on_file?: boolean
          registration_photo_path?: string | null
          tag_expiry?: string | null
          tag_state?: string | null
          tags_on_vehicle?: boolean
          title_number?: string | null
          title_photo_path?: string | null
          title_state?: string | null
          title_status?: string | null
          titled?: boolean
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      vehicle_photos: {
        Row: {
          caption: string | null
          created_at: string
          created_by: string | null
          id: string
          sort_order: number
          url: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          sort_order?: number
          url: string
          vehicle_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          sort_order?: number
          url?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      vehicles: {
        Row: {
          archive_notes: string | null
          archived: boolean
          checklist_required: boolean
          checklist_status: string | null
          color: string | null
          created_at: string
          current_location: string | null
          daily_rate: number
          down_since: string | null
          ez_pass_tag: string | null
          fuel_level_pickup: string | null
          fuel_type: string | null
          has_open_issues: boolean
          id: string
          image_url: string | null
          inspection_sticker_expiry: string | null
          insurance_expiry: string | null
          last_dmv_service_at: string | null
          last_inspection_at: string | null
          last_inspection_mileage: number | null
          last_rm_date: string | null
          last_rm_mileage: number | null
          last_transport_at: string | null
          maintenance_settings: NonNullable<Json>
          make: string
          mileage: number
          model: string
          next_service_due: string | null
          notes: string | null
          plate: string
          preferred_mechanic_id: string | null
          purchase_date: string | null
          purchase_price: number | null
          registration_expiry: string | null
          registration_missing: boolean
          repo_date: string | null
          repo_location: string | null
          risk_tier: string
          rm_history: NonNullable<Json>
          sale_price: number | null
          seats: number | null
          shop_dropoff_at: string | null
          shop_est_return: string | null
          shop_vendor: string | null
          sold_date: string | null
          spare_key_made: boolean
          status: string
          tag_expiry: string | null
          tag_state: string | null
          tags_missing: boolean
          title_missing: boolean
          transmission: string | null
          updated_at: string
          vin: string
          weekly_rate: number
          year: number
        }
        ComputedFields: never
        Insert: {
          archive_notes?: string | null
          archived?: boolean
          checklist_required?: boolean
          checklist_status?: string | null
          color?: string | null
          created_at?: string
          current_location?: string | null
          daily_rate?: number
          down_since?: string | null
          ez_pass_tag?: string | null
          fuel_level_pickup?: string | null
          fuel_type?: string | null
          has_open_issues?: boolean
          id: string
          image_url?: string | null
          inspection_sticker_expiry?: string | null
          insurance_expiry?: string | null
          last_dmv_service_at?: string | null
          last_inspection_at?: string | null
          last_inspection_mileage?: number | null
          last_rm_date?: string | null
          last_rm_mileage?: number | null
          last_transport_at?: string | null
          maintenance_settings?: NonNullable<Json>
          make: string
          mileage?: number
          model: string
          next_service_due?: string | null
          notes?: string | null
          plate: string
          preferred_mechanic_id?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          registration_expiry?: string | null
          registration_missing?: boolean
          repo_date?: string | null
          repo_location?: string | null
          risk_tier?: string
          rm_history?: NonNullable<Json>
          sale_price?: number | null
          seats?: number | null
          shop_dropoff_at?: string | null
          shop_est_return?: string | null
          shop_vendor?: string | null
          sold_date?: string | null
          spare_key_made?: boolean
          status?: string
          tag_expiry?: string | null
          tag_state?: string | null
          tags_missing?: boolean
          title_missing?: boolean
          transmission?: string | null
          updated_at?: string
          vin: string
          weekly_rate?: number
          year: number
        }
        Update: {
          archive_notes?: string | null
          archived?: boolean
          checklist_required?: boolean
          checklist_status?: string | null
          color?: string | null
          created_at?: string
          current_location?: string | null
          daily_rate?: number
          down_since?: string | null
          ez_pass_tag?: string | null
          fuel_level_pickup?: string | null
          fuel_type?: string | null
          has_open_issues?: boolean
          id?: string
          image_url?: string | null
          inspection_sticker_expiry?: string | null
          insurance_expiry?: string | null
          last_dmv_service_at?: string | null
          last_inspection_at?: string | null
          last_inspection_mileage?: number | null
          last_rm_date?: string | null
          last_rm_mileage?: number | null
          last_transport_at?: string | null
          maintenance_settings?: NonNullable<Json>
          make?: string
          mileage?: number
          model?: string
          next_service_due?: string | null
          notes?: string | null
          plate?: string
          preferred_mechanic_id?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          registration_expiry?: string | null
          registration_missing?: boolean
          repo_date?: string | null
          repo_location?: string | null
          risk_tier?: string
          rm_history?: NonNullable<Json>
          sale_price?: number | null
          seats?: number | null
          shop_dropoff_at?: string | null
          shop_est_return?: string | null
          shop_vendor?: string | null
          sold_date?: string | null
          spare_key_made?: boolean
          status?: string
          tag_expiry?: string | null
          tag_state?: string | null
          tags_missing?: boolean
          title_missing?: boolean
          transmission?: string | null
          updated_at?: string
          vin?: string
          weekly_rate?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_preferred_mechanic_id_fkey"
            columns: ["preferred_mechanic_id"]
            isOneToOne: false
            referencedRelation: "mechanics"
            referencedColumns: ["id"]
          },
        ]
      }
      vendors: {
        Row: {
          address: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          phone: string
          reference_number: string | null
          service_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          phone: string
          reference_number?: string | null
          service_type?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string
          reference_number?: string | null
          service_type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      violation_matches: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          override_end_date: string | null
          override_start_date: string | null
          reservation_id: string
          updated_at: string
          violation_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          override_end_date?: string | null
          override_start_date?: string | null
          reservation_id: string
          updated_at?: string
          violation_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          override_end_date?: string | null
          override_start_date?: string | null
          reservation_id?: string
          updated_at?: string
          violation_id?: string
        }
        Relationships: []
      }
      violation_status_history: {
        Row: {
          changed_by: string | null
          changed_by_name: string | null
          created_at: string
          from_status: string | null
          id: string
          reason: string | null
          to_status: string
          violation_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          reason?: string | null
          to_status: string
          violation_id: string
        }
        Update: {
          changed_by?: string | null
          changed_by_name?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          reason?: string | null
          to_status?: string
          violation_id?: string
        }
        Relationships: []
      }
      violations: {
        Row: {
          agreement_pdf_url: string | null
          agreement_signed_date: string | null
          amount: number
          authority_key: string | null
          confirmation_number: string | null
          created_at: string
          created_by: string | null
          customer_token: string | null
          customer_token_expires_at: string | null
          date_issued: string
          description: string | null
          dispute_method: string | null
          disputed_at: string | null
          document_type: string | null
          driver_id: string | null
          extracted_confidence: number | null
          fee: number
          final_warning_sent_at: string | null
          id: string
          is_orphan: boolean
          legacy_rental_id: string | null
          liability_transfer_generated_at: string | null
          liability_transfer_pdf_url: string | null
          license_plate: string | null
          location: string | null
          mail_override_at: string | null
          mail_override_by: string | null
          mail_override_note: string | null
          mail_packet_printed_at: string | null
          mailed_at: string | null
          notes: string | null
          notice_date: string | null
          ocr_candidates: Json | null
          ocr_secondary_ref: string | null
          paid_at: string | null
          payment_link_url: string | null
          payment_method: string | null
          photo_url: string | null
          reference_number: string | null
          reminder_sent_at: string | null
          rental_id: string | null
          resolution_choice: string | null
          resolution_notes: string | null
          resolution_reason: string | null
          resolved_at: string | null
          response_deadline: string | null
          retro_legacy_rental_id: string | null
          sent_to_customer_at: string | null
          signature_url: string | null
          signed_at: string | null
          signed_ip: string | null
          signed_name: string | null
          signed_pdf_url: string | null
          signed_user_agent: string | null
          status: string
          stripe_payment_intent_id: string | null
          stripe_payment_link_id: string | null
          submission_method: string | null
          submission_notes: string | null
          submitted_to: string | null
          submitted_to_authority_at: string | null
          total_amount: number
          transfer_confirmed_at: string | null
          transfer_packet_generated_at: string | null
          transfer_packet_url: string | null
          type: string
          updated_at: string
          vehicle_id: string
          viewed_at: string | null
          violation_time: string | null
          workflow_stage: string | null
        }
        ComputedFields: never
        Insert: {
          agreement_pdf_url?: string | null
          agreement_signed_date?: string | null
          amount?: number
          authority_key?: string | null
          confirmation_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_token?: string | null
          customer_token_expires_at?: string | null
          date_issued?: string
          description?: string | null
          dispute_method?: string | null
          disputed_at?: string | null
          document_type?: string | null
          driver_id?: string | null
          extracted_confidence?: number | null
          fee?: number
          final_warning_sent_at?: string | null
          id: string
          is_orphan?: boolean
          legacy_rental_id?: string | null
          liability_transfer_generated_at?: string | null
          liability_transfer_pdf_url?: string | null
          license_plate?: string | null
          location?: string | null
          mail_override_at?: string | null
          mail_override_by?: string | null
          mail_override_note?: string | null
          mail_packet_printed_at?: string | null
          mailed_at?: string | null
          notes?: string | null
          notice_date?: string | null
          ocr_candidates?: Json | null
          ocr_secondary_ref?: string | null
          paid_at?: string | null
          payment_link_url?: string | null
          payment_method?: string | null
          photo_url?: string | null
          reference_number?: string | null
          reminder_sent_at?: string | null
          rental_id?: string | null
          resolution_choice?: string | null
          resolution_notes?: string | null
          resolution_reason?: string | null
          resolved_at?: string | null
          response_deadline?: string | null
          retro_legacy_rental_id?: string | null
          sent_to_customer_at?: string | null
          signature_url?: string | null
          signed_at?: string | null
          signed_ip?: string | null
          signed_name?: string | null
          signed_pdf_url?: string | null
          signed_user_agent?: string | null
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_payment_link_id?: string | null
          submission_method?: string | null
          submission_notes?: string | null
          submitted_to?: string | null
          submitted_to_authority_at?: string | null
          total_amount?: number
          transfer_confirmed_at?: string | null
          transfer_packet_generated_at?: string | null
          transfer_packet_url?: string | null
          type?: string
          updated_at?: string
          vehicle_id: string
          viewed_at?: string | null
          violation_time?: string | null
          workflow_stage?: string | null
        }
        Update: {
          agreement_pdf_url?: string | null
          agreement_signed_date?: string | null
          amount?: number
          authority_key?: string | null
          confirmation_number?: string | null
          created_at?: string
          created_by?: string | null
          customer_token?: string | null
          customer_token_expires_at?: string | null
          date_issued?: string
          description?: string | null
          dispute_method?: string | null
          disputed_at?: string | null
          document_type?: string | null
          driver_id?: string | null
          extracted_confidence?: number | null
          fee?: number
          final_warning_sent_at?: string | null
          id?: string
          is_orphan?: boolean
          legacy_rental_id?: string | null
          liability_transfer_generated_at?: string | null
          liability_transfer_pdf_url?: string | null
          license_plate?: string | null
          location?: string | null
          mail_override_at?: string | null
          mail_override_by?: string | null
          mail_override_note?: string | null
          mail_packet_printed_at?: string | null
          mailed_at?: string | null
          notes?: string | null
          notice_date?: string | null
          ocr_candidates?: Json | null
          ocr_secondary_ref?: string | null
          paid_at?: string | null
          payment_link_url?: string | null
          payment_method?: string | null
          photo_url?: string | null
          reference_number?: string | null
          reminder_sent_at?: string | null
          rental_id?: string | null
          resolution_choice?: string | null
          resolution_notes?: string | null
          resolution_reason?: string | null
          resolved_at?: string | null
          response_deadline?: string | null
          retro_legacy_rental_id?: string | null
          sent_to_customer_at?: string | null
          signature_url?: string | null
          signed_at?: string | null
          signed_ip?: string | null
          signed_name?: string | null
          signed_pdf_url?: string | null
          signed_user_agent?: string | null
          status?: string
          stripe_payment_intent_id?: string | null
          stripe_payment_link_id?: string | null
          submission_method?: string | null
          submission_notes?: string | null
          submitted_to?: string | null
          submitted_to_authority_at?: string | null
          total_amount?: number
          transfer_confirmed_at?: string | null
          transfer_packet_generated_at?: string | null
          transfer_packet_url?: string | null
          type?: string
          updated_at?: string
          vehicle_id?: string
          viewed_at?: string | null
          violation_time?: string | null
          workflow_stage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "violations_rental_id_fkey"
            columns: ["rental_id"]
            isOneToOne: false
            referencedRelation: "rentals"
            referencedColumns: ["id"]
          },
        ]
      }
      waitlist_entries: {
        Row: {
          accepts_daily_rate: boolean | null
          accepts_deposit: boolean | null
          admin_notes: string | null
          admin_seen_at: string | null
          campaign_param: string | null
          consent_at: string | null
          consent_note: string | null
          consent_source: Database["public"]["Enums"]["consent_source"] | null
          consent_status: Database["public"]["Enums"]["consent_status"]
          converted_at: string | null
          converted_rental_id: string | null
          courtesy_sms_sent_at: string | null
          created_at: string
          do_not_text: boolean
          docs_approved_at: string | null
          docs_approved_by: string | null
          docs_rejected_at: string | null
          docs_rejection_reason: string | null
          docs_submitted_at: string | null
          drives_rideshare: boolean | null
          email: string
          id: string
          intake_payload: Json | null
          lead_source: Database["public"]["Enums"]["lead_source"] | null
          license_back_url: string | null
          license_expiration: string | null
          license_front_url: string | null
          license_number: string | null
          license_url: string | null
          link_sent_at: string | null
          name: string
          normalized_phone: string | null
          payment_link_sent_at: string | null
          phone: string
          preferred_start: string | null
          priority: string
          qualification_sms_sent_at: string | null
          rental_cadence: string | null
          rental_length: string | null
          rideshare_checkbox: boolean
          rideshare_proof_url: string | null
          selfie_url: string | null
          source: string
          source_detail: string | null
          source_param: string
          status: string
          updated_at: string
          upload_token: string | null
          vehicle_preference: string | null
          vetting_tier: string
        }
        ComputedFields: never
        Insert: {
          accepts_daily_rate?: boolean | null
          accepts_deposit?: boolean | null
          admin_notes?: string | null
          admin_seen_at?: string | null
          campaign_param?: string | null
          consent_at?: string | null
          consent_note?: string | null
          consent_source?: Database["public"]["Enums"]["consent_source"] | null
          consent_status?: Database["public"]["Enums"]["consent_status"]
          converted_at?: string | null
          converted_rental_id?: string | null
          courtesy_sms_sent_at?: string | null
          created_at?: string
          do_not_text?: boolean
          docs_approved_at?: string | null
          docs_approved_by?: string | null
          docs_rejected_at?: string | null
          docs_rejection_reason?: string | null
          docs_submitted_at?: string | null
          drives_rideshare?: boolean | null
          email: string
          id?: string
          intake_payload?: Json | null
          lead_source?: Database["public"]["Enums"]["lead_source"] | null
          license_back_url?: string | null
          license_expiration?: string | null
          license_front_url?: string | null
          license_number?: string | null
          license_url?: string | null
          link_sent_at?: string | null
          name: string
          normalized_phone?: string | null
          payment_link_sent_at?: string | null
          phone: string
          preferred_start?: string | null
          priority?: string
          qualification_sms_sent_at?: string | null
          rental_cadence?: string | null
          rental_length?: string | null
          rideshare_checkbox?: boolean
          rideshare_proof_url?: string | null
          selfie_url?: string | null
          source?: string
          source_detail?: string | null
          source_param?: string
          status?: string
          updated_at?: string
          upload_token?: string | null
          vehicle_preference?: string | null
          vetting_tier?: string
        }
        Update: {
          accepts_daily_rate?: boolean | null
          accepts_deposit?: boolean | null
          admin_notes?: string | null
          admin_seen_at?: string | null
          campaign_param?: string | null
          consent_at?: string | null
          consent_note?: string | null
          consent_source?: Database["public"]["Enums"]["consent_source"] | null
          consent_status?: Database["public"]["Enums"]["consent_status"]
          converted_at?: string | null
          converted_rental_id?: string | null
          courtesy_sms_sent_at?: string | null
          created_at?: string
          do_not_text?: boolean
          docs_approved_at?: string | null
          docs_approved_by?: string | null
          docs_rejected_at?: string | null
          docs_rejection_reason?: string | null
          docs_submitted_at?: string | null
          drives_rideshare?: boolean | null
          email?: string
          id?: string
          intake_payload?: Json | null
          lead_source?: Database["public"]["Enums"]["lead_source"] | null
          license_back_url?: string | null
          license_expiration?: string | null
          license_front_url?: string | null
          license_number?: string | null
          license_url?: string | null
          link_sent_at?: string | null
          name?: string
          normalized_phone?: string | null
          payment_link_sent_at?: string | null
          phone?: string
          preferred_start?: string | null
          priority?: string
          qualification_sms_sent_at?: string | null
          rental_cadence?: string | null
          rental_length?: string | null
          rideshare_checkbox?: boolean
          rideshare_proof_url?: string | null
          selfie_url?: string | null
          source?: string
          source_detail?: string | null
          source_param?: string
          status?: string
          updated_at?: string
          upload_token?: string | null
          vehicle_preference?: string | null
          vetting_tier?: string
        }
        Relationships: []
      }
      waitlist_intake_rate_limits: {
        Row: {
          key_hash: string
          request_count: number
          updated_at: string
          window_started_at: string
        }
        ComputedFields: never
        Insert: {
          key_hash: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Update: {
          key_hash?: string
          request_count?: number
          updated_at?: string
          window_started_at?: string
        }
        Relationships: []
      }
      work_orders: {
        Row: {
          actual_cost: number | null
          admin_signature: string | null
          admin_signed_at: string | null
          assigned_to: string | null
          completed_date: string | null
          completion_notes: string | null
          created_at: string
          created_by: string | null
          description: string
          estimated_cost: number
          field_submitted_at: string | null
          field_token: string | null
          id: string
          mechanic_signature: string | null
          mechanic_signed_at: string | null
          parts_used: string | null
          priority: string
          reviewed_by: string | null
          scheduled_date: string
          service_type: string
          signed_doc_url: string | null
          status: string
          updated_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          actual_cost?: number | null
          admin_signature?: string | null
          admin_signed_at?: string | null
          assigned_to?: string | null
          completed_date?: string | null
          completion_notes?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          estimated_cost?: number
          field_submitted_at?: string | null
          field_token?: string | null
          id: string
          mechanic_signature?: string | null
          mechanic_signed_at?: string | null
          parts_used?: string | null
          priority?: string
          reviewed_by?: string | null
          scheduled_date?: string
          service_type: string
          signed_doc_url?: string | null
          status?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          actual_cost?: number | null
          admin_signature?: string | null
          admin_signed_at?: string | null
          assigned_to?: string | null
          completed_date?: string | null
          completion_notes?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          estimated_cost?: number
          field_submitted_at?: string | null
          field_token?: string | null
          id?: string
          mechanic_signature?: string | null
          mechanic_signed_at?: string | null
          parts_used?: string | null
          priority?: string
          reviewed_by?: string | null
          scheduled_date?: string
          service_type?: string
          signed_doc_url?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_correct_payment_amount: {
        Args: { _new_amount: number; _payment_id: string; _reason: string }
        Returns: undefined
      }
      admin_delete_payment: {
        Args: { _payment_id: string; _reason: string }
        Returns: undefined
      }
      consume_waitlist_intake_rate_limit: {
        Args: {
          _key_hash: string
          _max_requests?: number
          _window_seconds?: number
        }
        Returns: boolean
      }
      current_driver_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_accident_intake_public: {
        Args: { _token: string }
        Returns: {
          accident_report: Json
          driver_full_name: string
          end_date: string
          plate: string
          rental_id: string
          start_date: string
          vehicle: string
        }[]
      }
      get_auto_extension_offer_public: {
        Args: { _token: string }
        Returns: {
          billing_period: string
          consumed_at: string
          current_end_date: string
          driver_full_name: string
          expires_at: string
          extension_token: string
          offer_type: string
          rental_id: string
          rental_rate: number
          rental_weekly_rate: number
          status: string
          token: string
          vehicle_daily_rate: number
          vehicle_make: string
          vehicle_model: string
          vehicle_plate: string
          vehicle_weekly_rate: number
          vehicle_year: number
        }[]
      }
      get_extension_request_public: {
        Args: { _token: string }
        Returns: {
          additional_amount: number
          billing_period: string
          driver_full_name: string
          expires_at: string
          new_end_date: string
          paid_at: string
          period_label: string
          periods: number
          previous_end_date: string
          rate: number
          rental_id: string
          signed_at: string
          status: string
          token: string
          vehicle_make: string
          vehicle_model: string
          vehicle_plate: string
          vehicle_year: number
          weekly_rate: number
        }[]
      }
      get_part_inquiry_public: {
        Args: { _token: string }
        Returns: {
          expired: boolean
          make: string
          model: string
          notes: string
          part_name: string
          plate: string
          quote_availability: string
          quote_notes: string
          quote_price: number
          status: string
          sub_model: string
          supplier_name: string
          token: string
          vin: string
          year: number
        }[]
      }
      get_repair_action_public: {
        Args: { _token: string }
        Returns: {
          action_taken: string
          cost: number
          id: string
          is_accept: boolean
          is_decline: boolean
          issue_description: string
          labor_cost: number
          mechanic_name: string
          mechanic_phone: string
          parts_cost: number
          parts_list: Json
          status: string
          vehicle_make: string
          vehicle_model: string
          vehicle_plate: string
          vehicle_year: number
        }[]
      }
      get_retro_agreement_public: {
        Args: { _token: string }
        Returns: {
          address: string
          color: string
          dl_number: string
          dl_state: string
          dob: string
          email: string
          end_datetime: string
          expired: boolean
          id: string
          phone: string
          plate: string
          renter_name: string
          retro_signed_at: string
          start_datetime: string
          vehicle: string
          year: string
        }[]
      }
      get_share_link_public: {
        Args: { _token: string }
        Returns: {
          billing_period: string
          consumed: boolean
          daily_rate: number
          deposit: number
          expires_at: string
          notes: string
          rate: number
          start_date: string
          token: string
          vehicle_id: string
          vehicle_image_url: string
          vehicle_make: string
          vehicle_model: string
          vehicle_year: number
          weekly_rate: number
        }[]
      }
      get_verification_by_token: {
        Args: { _token: string }
        Returns: {
          cardholder_name: string
          expired: boolean
          rental_id: string
          renter_name: string
          verification_status: string
        }[]
      }
      get_violation_public: {
        Args: { _token: string }
        Returns: {
          amount: number
          date_issued: string
          description: string
          driver_full_name: string
          id: string
          license_plate: string
          paid_at: string
          rental_end_date: string
          rental_start_date: string
          resolution_choice: string
          signed_at: string
          status: string
          total_amount: number
          vehicle_make: string
          vehicle_model: string
          vehicle_plate: string
          vehicle_year: number
          viewed_at: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_violations_access: { Args: { _user_id: string }; Returns: boolean }
      is_staff: { Args: { _uid: string }; Returns: boolean }
      marketing_arm_sender: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      marketing_disarm_sender: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      marketing_schedule_campaign: {
        Args: { _at: string; _id: string }
        Returns: undefined
      }
      marketing_start_campaign: { Args: { _id: string }; Returns: undefined }
      marketing_unschedule_campaign: {
        Args: { _id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "runner" | "driver" | "va"
      consent_source: "online_form" | "manual_note" | "reply_YES"
      consent_status: "unknown" | "opted_in" | "opted_out"
      lead_source:
        | "online_form"
        | "funnel"
        | "manual_entry"
        | "waitlist"
        | "csv_import"
        | "other"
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
  public: {
    Enums: {
      app_role: ["admin", "runner", "driver", "va"],
      consent_source: ["online_form", "manual_note", "reply_YES"],
      consent_status: ["unknown", "opted_in", "opted_out"],
      lead_source: [
        "online_form",
        "funnel",
        "manual_entry",
        "waitlist",
        "csv_import",
        "other",
      ],
    },
  },
} as const
