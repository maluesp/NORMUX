export type UserRole = 'admin' | 'team_lead' | 'employee' | 'auditor'

export type Database = {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string
          name: string
          industry: string | null
          country: string | null
          size: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          industry?: string | null
          country?: string | null
          size?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          industry?: string | null
          country?: string | null
          size?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          org_id: string | null
          full_name: string
          email: string
          role: UserRole
          department_id: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          org_id?: string | null
          full_name: string
          email: string
          role?: UserRole
          department_id?: string | null
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          org_id?: string | null
          full_name?: string
          email?: string
          role?: UserRole
          department_id?: string | null
          avatar_url?: string | null
        }
      }
      departments: {
        Row: {
          id: string
          org_id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          org_id: string
          name: string
          created_at?: string
        }
        Update: {
          org_id?: string
          name?: string
        }
      }
      standards: {
        Row: {
          id: string
          title: string
          code: string
          category: string
          description: string | null
          version: string | null
          published_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          code: string
          category: string
          description?: string | null
          version?: string | null
          published_at?: string | null
          created_at?: string
        }
        Update: {
          title?: string
          code?: string
          category?: string
          description?: string | null
          version?: string | null
          published_at?: string | null
        }
      }
      standard_clauses: {
        Row: {
          id: string
          standard_id: string
          number: string
          title: string
          description: string | null
          parent_clause_id: string | null
          sort_order: number
        }
        Insert: {
          id?: string
          standard_id: string
          number: string
          title: string
          description?: string | null
          parent_clause_id?: string | null
          sort_order?: number
        }
        Update: {
          number?: string
          title?: string
          description?: string | null
          parent_clause_id?: string | null
          sort_order?: number
        }
      }
      gap_assessments: {
        Row: {
          id: string
          org_id: string
          standard_id: string
          created_by: string
          status: 'draft' | 'completed'
          overall_score: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          org_id: string
          standard_id: string
          created_by: string
          status?: 'draft' | 'completed'
          overall_score?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: 'draft' | 'completed'
          overall_score?: number | null
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          org_id: string
          standard_id: string
          name: string
          owner_id: string
          status: 'planning' | 'active' | 'review' | 'certified' | 'paused'
          target_date: string | null
          scope: string | null
          compliance_pct: number
          created_at: string
        }
        Insert: {
          id?: string
          org_id: string
          standard_id: string
          name: string
          owner_id: string
          status?: 'planning' | 'active' | 'review' | 'certified' | 'paused'
          target_date?: string | null
          scope?: string | null
          compliance_pct?: number
          created_at?: string
        }
        Update: {
          name?: string
          status?: 'planning' | 'active' | 'review' | 'certified' | 'paused'
          target_date?: string | null
          scope?: string | null
          compliance_pct?: number
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: {
      user_role: UserRole
    }
  }
}

// Row type exports
export type Organization = Database['public']['Tables']['organizations']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Department = Database['public']['Tables']['departments']['Row']
export type Standard = Database['public']['Tables']['standards']['Row']
export type StandardClause = Database['public']['Tables']['standard_clauses']['Row']
export type GapAssessment = Database['public']['Tables']['gap_assessments']['Row']
export type Project = Database['public']['Tables']['projects']['Row']
