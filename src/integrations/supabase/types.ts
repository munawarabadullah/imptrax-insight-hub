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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      ai_capabilities: {
        Row: {
          capability_key: string
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          local_provider: string | null
          name: string
          supports_local: boolean | null
        }
        ComputedFields: never
        Insert: {
          capability_key: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          local_provider?: string | null
          name: string
          supports_local?: boolean | null
        }
        Update: {
          capability_key?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          local_provider?: string | null
          name?: string
          supports_local?: boolean | null
        }
        Relationships: []
      }
      ai_capability_model_pairs: {
        Row: {
          capability_id: string
          created_at: string | null
          free_model_id: string | null
          id: string
          is_active: boolean | null
          organization_id: string | null
          paid_model_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          capability_id: string
          created_at?: string | null
          free_model_id?: string | null
          id?: string
          is_active?: boolean | null
          organization_id?: string | null
          paid_model_id?: string | null
          updated_at?: string | null
        }
        Update: {
          capability_id?: string
          created_at?: string | null
          free_model_id?: string | null
          id?: string
          is_active?: boolean | null
          organization_id?: string | null
          paid_model_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_capability_model_pairs_capability_id_fkey"
            columns: ["capability_id"]
            isOneToOne: false
            referencedRelation: "ai_capabilities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_capability_model_pairs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_logs: {
        Row: {
          action: string | null
          action_type: string
          capability: string | null
          completion_tokens: number | null
          created_at: string | null
          duration_ms: number | null
          fallback_mode: string | null
          id: string
          metadata: Json | null
          model_id: string | null
          new_data: Json | null
          old_data: Json | null
          organization_id: string | null
          prompt_tokens: number | null
          record_id: string | null
          requested_mode: string | null
          table_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action?: string | null
          action_type: string
          capability?: string | null
          completion_tokens?: number | null
          created_at?: string | null
          duration_ms?: number | null
          fallback_mode?: string | null
          id?: string
          metadata?: Json | null
          model_id?: string | null
          new_data?: Json | null
          old_data?: Json | null
          organization_id?: string | null
          prompt_tokens?: number | null
          record_id?: string | null
          requested_mode?: string | null
          table_name?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string | null
          action_type?: string
          capability?: string | null
          completion_tokens?: number | null
          created_at?: string | null
          duration_ms?: number | null
          fallback_mode?: string | null
          id?: string
          metadata?: Json | null
          model_id?: string | null
          new_data?: Json | null
          old_data?: Json | null
          organization_id?: string | null
          prompt_tokens?: number | null
          record_id?: string | null
          requested_mode?: string | null
          table_name?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_logs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_models: {
        Row: {
          capabilities: Json | null
          context_length: number | null
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          model_id: string
          name: string
          pricing_completion: number | null
          pricing_prompt: number | null
          provider: string
        }
        ComputedFields: never
        Insert: {
          capabilities?: Json | null
          context_length?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          model_id: string
          name: string
          pricing_completion?: number | null
          pricing_prompt?: number | null
          provider?: string
        }
        Update: {
          capabilities?: Json | null
          context_length?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          model_id?: string
          name?: string
          pricing_completion?: number | null
          pricing_prompt?: number | null
          provider?: string
        }
        Relationships: []
      }
      ai_settings: {
        Row: {
          api_key: string | null
          auto_fallback_hd: boolean | null
          auto_rank_kb: boolean | null
          created_at: string | null
          fallback_on_local_failure: boolean | null
          id: string
          kb_chunk_overlap: number | null
          kb_chunk_size: number | null
          kb_search_threshold: number | null
          max_tokens: number | null
          organization_id: string | null
          preferred_mode: string
          system_prompt: string | null
          temperature: number | null
          top_p: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          auto_fallback_hd?: boolean | null
          auto_rank_kb?: boolean | null
          created_at?: string | null
          fallback_on_local_failure?: boolean | null
          id?: string
          kb_chunk_overlap?: number | null
          kb_chunk_size?: number | null
          kb_search_threshold?: number | null
          max_tokens?: number | null
          organization_id?: string | null
          preferred_mode?: string
          system_prompt?: string | null
          temperature?: number | null
          top_p?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          api_key?: string | null
          auto_fallback_hd?: boolean | null
          auto_rank_kb?: boolean | null
          created_at?: string | null
          fallback_on_local_failure?: boolean | null
          id?: string
          kb_chunk_overlap?: number | null
          kb_chunk_size?: number | null
          kb_search_threshold?: number | null
          max_tokens?: number | null
          organization_id?: string | null
          preferred_mode?: string
          system_prompt?: string | null
          temperature?: number | null
          top_p?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          category: string | null
          company_id: string
          created_at: string | null
          id: string
          name: string
          status: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          company_id: string
          created_at?: string | null
          id?: string
          name: string
          status?: string | null
        }
        Update: {
          category?: string | null
          company_id?: string
          created_at?: string | null
          id?: string
          name?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brands_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          created_at: string | null
          id: string
          organization_id: string | null
          status: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          organization_id?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          organization_id?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          agent: string | null
          completion_tokens: number | null
          content: string
          conversation_id: string
          created_at: string | null
          id: string
          metadata: Json | null
          mode: string | null
          model_id: string | null
          prompt_tokens: number | null
          role: string
        }
        ComputedFields: never
        Insert: {
          agent?: string | null
          completion_tokens?: number | null
          content: string
          conversation_id: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          mode?: string | null
          model_id?: string | null
          prompt_tokens?: number | null
          role: string
        }
        Update: {
          agent?: string | null
          completion_tokens?: number | null
          content?: string
          conversation_id?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          mode?: string | null
          model_id?: string | null
          prompt_tokens?: number | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string | null
          description: string | null
          focus_area: string | null
          icon: string | null
          id: string
          name: string
          organization_id: string
          slug: string
          theme_color: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          focus_area?: string | null
          icon?: string | null
          id?: string
          name: string
          organization_id: string
          slug: string
          theme_color?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          focus_area?: string | null
          icon?: string | null
          id?: string
          name?: string
          organization_id?: string
          slug?: string
          theme_color?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          additional_notes: string | null
          assigned_to: string | null
          best_time_to_call: string | null
          browser_info: Json | null
          budget_range: string | null
          captcha_nonce: string | null
          captcha_verified: boolean | null
          city: string | null
          company: string | null
          company_size: string | null
          country: string | null
          country_code: string | null
          created_at: string
          cta_source: string | null
          email: string
          first_name: string
          follow_up_date: string | null
          form_completion_time: number | null
          form_interaction_data: Json | null
          id: string
          industry: string | null
          ip_address: unknown
          isp: string | null
          job_title: string | null
          last_name: string
          latitude: number | null
          lead_score: number | null
          lead_status: string | null
          longitude: number | null
          meeting_type: string | null
          message: string | null
          notes: string | null
          organization: string | null
          phone: string | null
          preferred_contact_method: string | null
          project_description: string | null
          referral_page: string | null
          screen_info: Json | null
          services_interested: string[] | null
          session_data: Json | null
          state: string | null
          timeline: string | null
          timezone: string | null
          timezone_info: Json | null
          updated_at: string
          urgency: string | null
          user_agent: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          additional_notes?: string | null
          assigned_to?: string | null
          best_time_to_call?: string | null
          browser_info?: Json | null
          budget_range?: string | null
          captcha_nonce?: string | null
          captcha_verified?: boolean | null
          city?: string | null
          company?: string | null
          company_size?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          cta_source?: string | null
          email: string
          first_name: string
          follow_up_date?: string | null
          form_completion_time?: number | null
          form_interaction_data?: Json | null
          id?: string
          industry?: string | null
          ip_address?: unknown
          isp?: string | null
          job_title?: string | null
          last_name: string
          latitude?: number | null
          lead_score?: number | null
          lead_status?: string | null
          longitude?: number | null
          meeting_type?: string | null
          message?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          preferred_contact_method?: string | null
          project_description?: string | null
          referral_page?: string | null
          screen_info?: Json | null
          services_interested?: string[] | null
          session_data?: Json | null
          state?: string | null
          timeline?: string | null
          timezone?: string | null
          timezone_info?: Json | null
          updated_at?: string
          urgency?: string | null
          user_agent?: string | null
          website?: string | null
        }
        Update: {
          additional_notes?: string | null
          assigned_to?: string | null
          best_time_to_call?: string | null
          browser_info?: Json | null
          budget_range?: string | null
          captcha_nonce?: string | null
          captcha_verified?: boolean | null
          city?: string | null
          company?: string | null
          company_size?: string | null
          country?: string | null
          country_code?: string | null
          created_at?: string
          cta_source?: string | null
          email?: string
          first_name?: string
          follow_up_date?: string | null
          form_completion_time?: number | null
          form_interaction_data?: Json | null
          id?: string
          industry?: string | null
          ip_address?: unknown
          isp?: string | null
          job_title?: string | null
          last_name?: string
          latitude?: number | null
          lead_score?: number | null
          lead_status?: string | null
          longitude?: number | null
          meeting_type?: string | null
          message?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          preferred_contact_method?: string | null
          project_description?: string | null
          referral_page?: string | null
          screen_info?: Json | null
          services_interested?: string[] | null
          session_data?: Json | null
          state?: string | null
          timeline?: string | null
          timezone?: string | null
          timezone_info?: Json | null
          updated_at?: string
          urgency?: string | null
          user_agent?: string | null
          website?: string | null
        }
        Relationships: []
      }
      kb_articles: {
        Row: {
          category: string | null
          content: string | null
          context: string | null
          created_at: string | null
          id: string
          is_public: boolean | null
          last_used_at: string | null
          metadata: Json | null
          organization_id: string | null
          owner_id: string | null
          rank: number | null
          slug: string | null
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          use_count: number | null
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content?: string | null
          context?: string | null
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          last_used_at?: string | null
          metadata?: Json | null
          organization_id?: string | null
          owner_id?: string | null
          rank?: number | null
          slug?: string | null
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          use_count?: number | null
          view_count?: number | null
        }
        Update: {
          category?: string | null
          content?: string | null
          context?: string | null
          created_at?: string | null
          id?: string
          is_public?: boolean | null
          last_used_at?: string | null
          metadata?: Json | null
          organization_id?: string | null
          owner_id?: string | null
          rank?: number | null
          slug?: string | null
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          use_count?: number | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_articles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_builds: {
        Row: {
          build_type: string | null
          completed_at: string | null
          created_by: string | null
          embedding_model: string | null
          error_log: string | null
          failed_articles: number | null
          id: string
          metadata: Json | null
          ocr_mode: string | null
          organization_id: string | null
          processed_articles: number | null
          source_files: Json | null
          started_at: string | null
          status: string | null
          summary: string | null
          total_articles: number | null
          total_chunks: number | null
        }
        ComputedFields: never
        Insert: {
          build_type?: string | null
          completed_at?: string | null
          created_by?: string | null
          embedding_model?: string | null
          error_log?: string | null
          failed_articles?: number | null
          id?: string
          metadata?: Json | null
          ocr_mode?: string | null
          organization_id?: string | null
          processed_articles?: number | null
          source_files?: Json | null
          started_at?: string | null
          status?: string | null
          summary?: string | null
          total_articles?: number | null
          total_chunks?: number | null
        }
        Update: {
          build_type?: string | null
          completed_at?: string | null
          created_by?: string | null
          embedding_model?: string | null
          error_log?: string | null
          failed_articles?: number | null
          id?: string
          metadata?: Json | null
          ocr_mode?: string | null
          organization_id?: string | null
          processed_articles?: number | null
          source_files?: Json | null
          started_at?: string | null
          status?: string | null
          summary?: string | null
          total_articles?: number | null
          total_chunks?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_builds_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_chunks: {
        Row: {
          article_id: string
          chunk_index: number
          chunk_text: string
          created_at: string | null
          embedding: string | null
          id: string
          token_count: number | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          chunk_index: number
          chunk_text: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          token_count?: number | null
        }
        Update: {
          article_id?: string
          chunk_index?: number
          chunk_text?: string
          created_at?: string | null
          embedding?: string | null
          id?: string
          token_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_chunks_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      kb_rankings: {
        Row: {
          article_id: string
          boost: number | null
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          query_pattern: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          article_id: string
          boost?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          query_pattern: string
          updated_at?: string | null
        }
        Update: {
          article_id?: string
          boost?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          query_pattern?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kb_rankings_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "kb_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      keep_alive: {
        Row: {
          id: number
          time: string
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          time?: string
          value: string
        }
        Update: {
          id?: never
          time?: string
          value?: string
        }
        Relationships: []
      }
      lead_change_log: {
        Row: {
          changed_at: string | null
          field_name: string | null
          id: string
          ip_address: unknown
          lead_id: string | null
          new_value: string | null
          old_value: string | null
          operation_type: string
          session_id: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string | null
          field_name?: string | null
          id?: string
          ip_address?: unknown
          lead_id?: string | null
          new_value?: string | null
          old_value?: string | null
          operation_type: string
          session_id?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          changed_at?: string | null
          field_name?: string | null
          id?: string
          ip_address?: unknown
          lead_id?: string | null
          new_value?: string | null
          old_value?: string | null
          operation_type?: string
          session_id?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_change_log_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "contact_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          company_id: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          message: string
          organization_id: string | null
          tag: string | null
          tag_color: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          organization_id?: string | null
          tag?: string | null
          tag_color?: string | null
          title: string
        }
        Update: {
          company_id?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          organization_id?: string | null
          tag?: string | null
          tag_color?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          code_prefix: string | null
          created_at: string | null
          description: string | null
          id: string
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          code_prefix?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          code_prefix?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      quick_memos: {
        Row: {
          content: string
          created_at: string | null
          id: string
          user_email: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          user_email?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          user_email?: string | null
        }
        Relationships: []
      }
      security_audit_log: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: unknown
          resource_id: string | null
          resource_type: string | null
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ssot_entries: {
        Row: {
          confidence: number | null
          created_at: string | null
          hash: string | null
          id: string
          key: string
          metadata: Json | null
          organization_id: string | null
          source_id: string | null
          updated_at: string | null
          value: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string | null
          hash?: string | null
          id?: string
          key: string
          metadata?: Json | null
          organization_id?: string | null
          source_id?: string | null
          updated_at?: string | null
          value?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string | null
          hash?: string | null
          id?: string
          key?: string
          metadata?: Json | null
          organization_id?: string | null
          source_id?: string | null
          updated_at?: string | null
          value?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ssot_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ssot_entries_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "ssot_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      ssot_sources: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          metadata: Json | null
          name: string
          organization_id: string | null
          source_type: string | null
          updated_at: string | null
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          name: string
          organization_id?: string | null
          source_type?: string | null
          updated_at?: string | null
          url?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          name?: string
          organization_id?: string | null
          source_type?: string | null
          updated_at?: string | null
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ssot_sources_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assigned_to: string | null
          brand_id: string | null
          company_id: string | null
          created_at: string | null
          due_date: string | null
          id: string
          notes: string | null
          organization_id: string | null
          priority: string
          status: string
          taxonomy_code: string | null
          title: string
          updated_at: string | null
          work_group_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          brand_id?: string | null
          company_id?: string | null
          created_at?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          priority?: string
          status?: string
          taxonomy_code?: string | null
          title: string
          updated_at?: string | null
          work_group_id?: string | null
        }
        Update: {
          assigned_to?: string | null
          brand_id?: string | null
          company_id?: string | null
          created_at?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          priority?: string
          status?: string
          taxonomy_code?: string | null
          title?: string
          updated_at?: string | null
          work_group_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_work_group_id_fkey"
            columns: ["work_group_id"]
            isOneToOne: false
            referencedRelation: "work_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      taxonomy_rules: {
        Row: {
          category_tag: string | null
          created_at: string | null
          id: string
          org_prefix: string | null
          status_suffix: string | null
        }
        ComputedFields: never
        Insert: {
          category_tag?: string | null
          created_at?: string | null
          id?: string
          org_prefix?: string | null
          status_suffix?: string | null
        }
        Update: {
          category_tag?: string | null
          created_at?: string | null
          id?: string
          org_prefix?: string | null
          status_suffix?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          auth_user_id: string | null
          created_at: string
          email: string
          id: string
          is_sysadmin: boolean
          last_active_at: string | null
          password_hash: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          email: string
          id?: string
          is_sysadmin?: boolean
          last_active_at?: string | null
          password_hash?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          email?: string
          id?: string
          is_sysadmin?: boolean
          last_active_at?: string | null
          password_hash?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      work_groups: {
        Row: {
          code: string
          color_badge: string | null
          display_order: number | null
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          code: string
          color_badge?: string | null
          display_order?: number | null
          id?: string
          title: string
        }
        Update: {
          code?: string
          color_badge?: string | null
          display_order?: number | null
          id?: string
          title?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      chunk_article: {
        Args: {
          p_article_id: string
          p_chunk_overlap?: number
          p_chunk_size?: number
        }
        Returns: number
      }
      cleanup_old_contact_submissions: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      complete_kb_build: {
        Args: {
          p_build_id: string
          p_failed_articles?: number
          p_processed_articles?: number
          p_summary?: string
          p_total_articles?: number
          p_total_chunks?: number
        }
        Returns: undefined
      }
      fail_kb_build: {
        Args: { p_build_id: string; p_error: string }
        Returns: undefined
      }
      get_kb_for_prompt: {
        Args: {
          p_limit?: number
          p_org_id?: string
          p_query: string
          p_query_embedding: string
        }
        Returns: {
          article_id: string
          content: string
          context: string
          score: number
          source: string
          title: string
        }[]
      }
      get_user_role_safe: { Args: { user_uuid?: string }; Returns: string }
      has_permission: {
        Args: { required_role: string; user_uuid?: string }
        Returns: boolean
      }
      increment_kb_use_count: {
        Args: { p_article_id: string }
        Returns: undefined
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_safe: { Args: { user_uuid?: string }; Returns: boolean }
      is_sysadmin: { Args: { _user_id: string }; Returns: boolean }
      log_action: {
        Args: {
          p_action?: string
          p_action_type: string
          p_capability?: string
          p_completion_tokens?: number
          p_duration_ms?: number
          p_fallback_mode?: string
          p_metadata?: Json
          p_model_id?: string
          p_new_data?: Json
          p_old_data?: Json
          p_organization_id?: string
          p_prompt_tokens?: number
          p_record_id?: string
          p_requested_mode?: string
          p_table_name?: string
        }
        Returns: string
      }
      log_lead_change: {
        Args: {
          p_field_name?: string
          p_lead_id: string
          p_new_value?: string
          p_old_value?: string
          p_operation_type: string
          p_session_id?: string
        }
        Returns: string
      }
      search_kb_tier1: {
        Args: { p_limit?: number; p_org_id?: string; p_query: string }
        Returns: {
          article_id: string
          content: string
          context: string
          score: number
          title: string
        }[]
      }
      search_kb_tier2: {
        Args: {
          p_limit?: number
          p_org_id?: string
          p_query_embedding: string
          p_threshold?: number
        }
        Returns: {
          article_id: string
          chunk_text: string
          score: number
          title: string
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      ssot_get: {
        Args: { p_key: string; p_org_id: string }
        Returns: {
          confidence: number
          id: string
          value: string
          verified_at: string
          verified_by: string
        }[]
      }
      ssot_verify: {
        Args: { p_entry_id: string; p_user_id: string }
        Returns: undefined
      }
      start_kb_build: {
        Args: { p_build_type?: string; p_created_by?: string; p_org_id: string }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
