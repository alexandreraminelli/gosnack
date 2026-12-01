export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      cafeteria: {
        Row: {
          active: boolean;
          id: string;
          location: string | null;
          logo_url: string | null;
          marked_for_deletion: boolean;
          name: string;
          school_unit_id: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          id?: string;
          location?: string | null;
          logo_url?: string | null;
          marked_for_deletion?: boolean;
          name: string;
          school_unit_id: string;
        };
        Update: {
          active?: boolean;
          id?: string;
          location?: string | null;
          logo_url?: string | null;
          marked_for_deletion?: boolean;
          name?: string;
          school_unit_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cafeteria_school_unit_id_fkey";
            columns: ["school_unit_id"];
            isOneToOne: false;
            referencedRelation: "school_unit";
            referencedColumns: ["id"];
          },
        ];
      };
      cafeteria_employee: {
        Row: {
          available_to_prepare_orders: boolean;
          cafeteria_id: string;
          is_manager: boolean;
          profile_uid: string;
        };
        ComputedFields: never;
        Insert: {
          available_to_prepare_orders?: boolean;
          cafeteria_id: string;
          is_manager?: boolean;
          profile_uid: string;
        };
        Update: {
          available_to_prepare_orders?: boolean;
          cafeteria_id?: string;
          is_manager?: boolean;
          profile_uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cafeteria_employee_cafeteria_id_fkey";
            columns: ["cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "cafeteria";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cafeteria_employee_profile_uid_fkey";
            columns: ["profile_uid"];
            isOneToOne: true;
            referencedRelation: "profile";
            referencedColumns: ["uid"];
          },
        ];
      };
      cafeteria_opening_hours: {
        Row: {
          cafeteria_id: string;
          closes_at: string;
          id: string;
          opens_at: string;
          weekly_period: Database["public"]["Enums"]["weekly_period"];
        };
        ComputedFields: never;
        Insert: {
          cafeteria_id: string;
          closes_at: string;
          id?: string;
          opens_at: string;
          weekly_period: Database["public"]["Enums"]["weekly_period"];
        };
        Update: {
          cafeteria_id?: string;
          closes_at?: string;
          id?: string;
          opens_at?: string;
          weekly_period?: Database["public"]["Enums"]["weekly_period"];
        };
        Relationships: [
          {
            foreignKeyName: "cafeteria_opening_hours_cafeteria_id_fkey";
            columns: ["cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "cafeteria";
            referencedColumns: ["id"];
          },
        ];
      };
      category: {
        Row: {
          active: boolean;
          cafeteria_id: string;
          created_at: string;
          icon_url: string | null;
          id: string;
          image_url: string | null;
          marked_for_deletion: boolean;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          cafeteria_id: string;
          created_at?: string;
          icon_url?: string | null;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name: string;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          cafeteria_id?: string;
          created_at?: string;
          icon_url?: string | null;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "category_cafeteria_id_fkey";
            columns: ["cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "cafeteria";
            referencedColumns: ["id"];
          },
        ];
      };
      combo: {
        Row: {
          menu_item_id: string;
        };
        ComputedFields: never;
        Insert: {
          menu_item_id: string;
        };
        Update: {
          menu_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "combo_menu_item_id_fkey";
            columns: ["menu_item_id"];
            isOneToOne: true;
            referencedRelation: "menu_item";
            referencedColumns: ["id"];
          },
        ];
      };
      combo_item: {
        Row: {
          combo_menu_item_id: string;
          product_menu_item_id: string;
          quantity: number;
        };
        ComputedFields: never;
        Insert: {
          combo_menu_item_id: string;
          product_menu_item_id: string;
          quantity?: number;
        };
        Update: {
          combo_menu_item_id?: string;
          product_menu_item_id?: string;
          quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "combo_item_combo_menu_item_id_fkey";
            columns: ["combo_menu_item_id"];
            isOneToOne: false;
            referencedRelation: "combo";
            referencedColumns: ["menu_item_id"];
          },
          {
            foreignKeyName: "combo_item_product_menu_item_id_fkey";
            columns: ["product_menu_item_id"];
            isOneToOne: false;
            referencedRelation: "product";
            referencedColumns: ["menu_item_id"];
          },
        ];
      };
      dietary_restriction: {
        Row: {
          icon_url: string | null;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          icon_url?: string | null;
          id?: string;
          name: string;
        };
        Update: {
          icon_url?: string | null;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      discount: {
        Row: {
          active: boolean;
          end_at: string | null;
          id: string;
          menu_item_id: string;
          percentage: number;
          role: Database["public"]["Enums"]["user_role"];
          start_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          end_at?: string | null;
          id?: string;
          menu_item_id: string;
          percentage: number;
          role: Database["public"]["Enums"]["user_role"];
          start_at?: string | null;
        };
        Update: {
          active?: boolean;
          end_at?: string | null;
          id?: string;
          menu_item_id?: string;
          percentage?: number;
          role?: Database["public"]["Enums"]["user_role"];
          start_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "discount_menu_item_id_fkey";
            columns: ["menu_item_id"];
            isOneToOne: false;
            referencedRelation: "menu_item";
            referencedColumns: ["id"];
          },
        ];
      };
      guard: {
        Row: {
          profile_uid: string;
        };
        ComputedFields: never;
        Insert: {
          profile_uid: string;
        };
        Update: {
          profile_uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "guard_profile_uid_fkey";
            columns: ["profile_uid"];
            isOneToOne: true;
            referencedRelation: "profile";
            referencedColumns: ["uid"];
          },
        ];
      };
      menu_item: {
        Row: {
          available: boolean;
          cafeteria_id: string;
          category_id: string;
          created_at: string;
          description: string | null;
          id: string;
          image_url: string | null;
          marked_for_deletion: boolean;
          name: string;
          price: number;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          available?: boolean;
          cafeteria_id: string;
          category_id: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name: string;
          price: number;
          updated_at?: string;
        };
        Update: {
          available?: boolean;
          cafeteria_id?: string;
          category_id?: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name?: string;
          price?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "menu_item_cafeteria_id_fkey";
            columns: ["cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "cafeteria";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "menu_item_category_fk";
            columns: ["category_id", "cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "category";
            referencedColumns: ["id", "cafeteria_id"];
          },
        ];
      };
      order_item: {
        Row: {
          discount: number;
          id: string;
          item_name: string;
          menu_item_id: string | null;
          notes: string | null;
          order_id: string;
          quantity: number;
          unit_price: number;
        };
        ComputedFields: never;
        Insert: {
          discount?: number;
          id?: string;
          item_name: string;
          menu_item_id?: string | null;
          notes?: string | null;
          order_id: string;
          quantity?: number;
          unit_price: number;
        };
        Update: {
          discount?: number;
          id?: string;
          item_name?: string;
          menu_item_id?: string | null;
          notes?: string | null;
          order_id?: string;
          quantity?: number;
          unit_price?: number;
        };
        Relationships: [
          {
            foreignKeyName: "order_item_menu_item_id_fkey";
            columns: ["menu_item_id"];
            isOneToOne: false;
            referencedRelation: "menu_item";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_item_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
        ];
      };
      orders: {
        Row: {
          cafeteria_employee_profile_uid: string | null;
          cafeteria_id: string;
          canceled_by: Database["public"]["Enums"]["cancellation_source"] | null;
          cancellation_message: string | null;
          created_at: string;
          discount_amount: number;
          id: string;
          pickup_code: string;
          profile_uid: string;
          status: Database["public"]["Enums"]["order_status"];
          subtotal: number;
          total: number | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          cafeteria_employee_profile_uid?: string | null;
          cafeteria_id: string;
          canceled_by?: Database["public"]["Enums"]["cancellation_source"] | null;
          cancellation_message?: string | null;
          created_at?: string;
          discount_amount?: number;
          id?: string;
          pickup_code: string;
          profile_uid: string;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal: number;
          total?: never;
          updated_at?: string;
        };
        Update: {
          cafeteria_employee_profile_uid?: string | null;
          cafeteria_id?: string;
          canceled_by?: Database["public"]["Enums"]["cancellation_source"] | null;
          cancellation_message?: string | null;
          created_at?: string;
          discount_amount?: number;
          id?: string;
          pickup_code?: string;
          profile_uid?: string;
          status?: Database["public"]["Enums"]["order_status"];
          subtotal?: number;
          total?: never;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_cafeteria_employee_profile_uid_fkey";
            columns: ["cafeteria_employee_profile_uid"];
            isOneToOne: false;
            referencedRelation: "cafeteria_employee";
            referencedColumns: ["profile_uid"];
          },
          {
            foreignKeyName: "orders_cafeteria_id_fkey";
            columns: ["cafeteria_id"];
            isOneToOne: false;
            referencedRelation: "cafeteria";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_profile_uid_fkey";
            columns: ["profile_uid"];
            isOneToOne: false;
            referencedRelation: "profile";
            referencedColumns: ["uid"];
          },
        ];
      };
      product: {
        Row: {
          menu_item_id: string;
          stock_quantity: number | null;
          tracks_stock: boolean;
        };
        ComputedFields: never;
        Insert: {
          menu_item_id: string;
          stock_quantity?: number | null;
          tracks_stock?: boolean;
        };
        Update: {
          menu_item_id?: string;
          stock_quantity?: number | null;
          tracks_stock?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "product_menu_item_id_fkey";
            columns: ["menu_item_id"];
            isOneToOne: true;
            referencedRelation: "menu_item";
            referencedColumns: ["id"];
          },
        ];
      };
      product_dietary_restriction: {
        Row: {
          dietary_restriction_id: string;
          product_menu_item_id: string;
        };
        ComputedFields: never;
        Insert: {
          dietary_restriction_id: string;
          product_menu_item_id: string;
        };
        Update: {
          dietary_restriction_id?: string;
          product_menu_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_dietary_restriction_dietary_restriction_id_fkey";
            columns: ["dietary_restriction_id"];
            isOneToOne: false;
            referencedRelation: "dietary_restriction";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_dietary_restriction_product_menu_item_id_fkey";
            columns: ["product_menu_item_id"];
            isOneToOne: false;
            referencedRelation: "product";
            referencedColumns: ["menu_item_id"];
          },
        ];
      };
      profile: {
        Row: {
          active: boolean;
          created_at: string;
          email: string;
          first_name: string;
          last_name: string | null;
          phone: string | null;
          role: Database["public"]["Enums"]["user_role"];
          school_unit_id: string | null;
          stripe_customer_id: string | null;
          uid: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          created_at?: string;
          email: string;
          first_name: string;
          last_name?: string | null;
          phone?: string | null;
          role: Database["public"]["Enums"]["user_role"];
          school_unit_id?: string | null;
          stripe_customer_id?: string | null;
          uid: string;
        };
        Update: {
          active?: boolean;
          created_at?: string;
          email?: string;
          first_name?: string;
          last_name?: string | null;
          phone?: string | null;
          role?: Database["public"]["Enums"]["user_role"];
          school_unit_id?: string | null;
          stripe_customer_id?: string | null;
          uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profile_school_unit_id_fkey";
            columns: ["school_unit_id"];
            isOneToOne: false;
            referencedRelation: "school_unit";
            referencedColumns: ["id"];
          },
        ];
      };
      review: {
        Row: {
          comment: string | null;
          created_at: string;
          order_id: string;
          profile_uid: string;
          rating: number;
        };
        ComputedFields: never;
        Insert: {
          comment?: string | null;
          created_at?: string;
          order_id: string;
          profile_uid: string;
          rating: number;
        };
        Update: {
          comment?: string | null;
          created_at?: string;
          order_id?: string;
          profile_uid?: string;
          rating?: number;
        };
        Relationships: [
          {
            foreignKeyName: "review_order_id_profile_uid_fkey";
            columns: ["order_id", "profile_uid"];
            isOneToOne: true;
            referencedRelation: "orders";
            referencedColumns: ["id", "profile_uid"];
          },
        ];
      };
      school_unit: {
        Row: {
          active: boolean;
          address: string;
          id: string;
          image_url: string | null;
          marked_for_deletion: boolean;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          address: string;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name: string;
        };
        Update: {
          active?: boolean;
          address?: string;
          id?: string;
          image_url?: string | null;
          marked_for_deletion?: boolean;
          name?: string;
        };
        Relationships: [];
      };
      student: {
        Row: {
          profile_uid: string;
        };
        ComputedFields: never;
        Insert: {
          profile_uid: string;
        };
        Update: {
          profile_uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "student_profile_uid_fkey";
            columns: ["profile_uid"];
            isOneToOne: true;
            referencedRelation: "profile";
            referencedColumns: ["uid"];
          },
        ];
      };
      student_guard: {
        Row: {
          guard_profile_uid: string;
          student_profile_uid: string;
        };
        ComputedFields: never;
        Insert: {
          guard_profile_uid: string;
          student_profile_uid: string;
        };
        Update: {
          guard_profile_uid?: string;
          student_profile_uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "student_guard_guard_profile_uid_fkey";
            columns: ["guard_profile_uid"];
            isOneToOne: false;
            referencedRelation: "guard";
            referencedColumns: ["profile_uid"];
          },
          {
            foreignKeyName: "student_guard_student_profile_uid_fkey";
            columns: ["student_profile_uid"];
            isOneToOne: false;
            referencedRelation: "student";
            referencedColumns: ["profile_uid"];
          },
        ];
      };
      user_dietary_restriction: {
        Row: {
          dietary_restriction_id: string;
          profile_uid: string;
        };
        ComputedFields: never;
        Insert: {
          dietary_restriction_id: string;
          profile_uid: string;
        };
        Update: {
          dietary_restriction_id?: string;
          profile_uid?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_dietary_restriction_dietary_restriction_id_fkey";
            columns: ["dietary_restriction_id"];
            isOneToOne: false;
            referencedRelation: "dietary_restriction";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_dietary_restriction_profile_uid_fkey";
            columns: ["profile_uid"];
            isOneToOne: false;
            referencedRelation: "profile";
            referencedColumns: ["uid"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
    };
    Enums: {
      cancellation_source: "customer" | "cafeteria";
      order_status: "pending" | "preparing" | "ready" | "picked_up" | "canceled";
      payment_method: "wallet" | "stripe";
      payment_status: "pending" | "approved" | "declined" | "refunded";
      transaction_type: "deposit" | "purchase" | "refund";
      user_role: "student" | "teacher" | "coordinator" | "staff" | "guardian" | "employee" | "manager" | "admin";
      weekly_period: "weekdays" | "weekend";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"]) | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      cancellation_source: ["customer", "cafeteria"],
      order_status: ["pending", "preparing", "ready", "picked_up", "canceled"],
      payment_method: ["wallet", "stripe"],
      payment_status: ["pending", "approved", "declined", "refunded"],
      transaction_type: ["deposit", "purchase", "refund"],
      user_role: ["student", "teacher", "coordinator", "staff", "guardian", "employee", "manager", "admin"],
      weekly_period: ["weekdays", "weekend"],
    },
  },
} as const;
