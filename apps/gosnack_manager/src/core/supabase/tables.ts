/**
 * Nomes das tabelas e colunas do banco de dados.
 */
export const TABLES = {
  /**
   * Tabela de lanchonetes.
   */
  cafeteria: {
    table: "cafeteria",
    columns: {
      id: "id",
      schoolUnitId: "school_unit_id",
      name: "name",
      location: "location",
      logo: "logo_url",
      active: "active",
      markedForDeletion: "marked_for_deletion",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de funcionários da lanchonete.
   */
  cafeteriaEmployee: {
    table: "cafeteria_employee",
    columns: {
      profileId: "profile_uid",
      cafeteriaId: "cafeteria_id",
      isManager: "is_manager",
      availableToPrepareOrders: "available_to_prepare_orders",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de horário de funcionamento da lanchonete.
   */
  cafeteriaOpeningHours: {
    table: "cafeteria_opening_hours",
    columns: {
      id: "id",
      cafeteriaId: "cafeteria_id",
      weeklyPeriod: "weekly_period",
      opensAt: "opens_at",
      closesAt: "closes_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de categorias.
   */
  category: {
    table: "category",
    columns: {
      id: "id",
      cafeteriaId: "cafeteria_id",
      name: "name",
      icon: "icon_url",
      image: "image_url",
      active: "active",
      markedForDeletion: "marked_for_deletion",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de combos.
   */
  combo: {
    table: "combo",
    columns: {
      menu_item_id: "menu_item_id",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens de combo.
   */
  comboItem: {
    table: "combo_item",
    columns: {
      comboMenuItemId: "combo_menu_item_id",
      productMenuItemId: "product_menu_item_id",
      quantity: "quantity",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares.
   */
  dietaryRestriction: {
    table: "dietary_restriction",
    columns: {
      id: "id",
      name: "name",
      icon: "icon_url",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de desconto.
   */
  discount: {
    table: "discount",
    columns: {
      id: "id",
      menuItemId: "menu_item_id",
      role: "role",
      percentage: "percentage",
      active: "active",
      startAt: "start_at",
      endAt: "end_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de pais e responsáveis.
   */
  guard: {
    table: "guard",
    columns: {
      profileId: "profile_uid",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens do cardápio.
   */
  menuItem: {
    table: "menu_item",
    columns: {
      id: "id",
      cafeteriaId: "cafeteria_id",
      categoryId: "category_id",
      name: "name",
      description: "description",
      price: "price",
      image: "image_url",
      available: "available",
      markedForDeletion: "marked_for_deletion",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens do pedido.
   */
  orderItem: {
    table: "order_item",
    columns: {
      id: "id",
      orderId: "order_id",
      menuItemId: "menu_item_id",
      itemName: "item_name",
      unitPrice: "unit_price",
      discount: "discount",
      quantity: "quantity",
      notes: "notes",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de pedidos.
   */
  orders: {
    table: "orders",
    columns: {
      id: "id",
      status: "status",
      cafeteriaId: "cafeteria_id",
      profileId: "profile_uid",
      cafeteriaEmployeeId: "cafeteria_employee_profile_uid",
      subtotal: "subtotal",
      discountAmount: "discount_amount",
      total: "total",
      pickupCode: "pickup_code",
      canceledBy: "canceled_by",
      cancellationMessage: "cancellation_message",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de produtos.
   */
  product: {
    table: "product",
    columns: {
      menuItemId: "menu_item_id",
      tracksStock: "tracks_stock",
      stockQuantity: "stock_quantity",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares de produtos.
   */
  productDietaryRestriction: {
    table: "product_dietary_restriction",
    columns: {
      productMenuItemId: "product_menu_item_id",
      dietaryRestrictionId: "dietary_restriction_id",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de perfil de usuário.
   */
  profile: {
    table: "profile",
    columns: {
      uid: "uid",
      firstName: "first_name",
      lastName: "last_name",
      role: "role",
      email: "email",
      phone: "phone",
      stripeCustomerId: "stripe_customer_id",
      active: "active",
      createdAt: "created_at",
      schoolUnitId: "school_unit_id",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de avaliações de pedidos.
   */
  review: {
    table: "review",
    columns: {
      orderId: "order_id",
      profileId: "profile_uid",
      rating: "rating",
      comment: "text",
      createdAt: "created_at",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de unidade escolar.
   */
  schoolUnit: {
    table: "school_unit",
    columns: {
      id: "id",
      name: "name",
      address: "address",
      image: "image_url",
      active: "active",
      markedForDeletion: "marked_for_deletion",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de aluno.
   */
  student: {
    table: "student",
    columns: {
      profileId: "profile_uid",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela da relação entre alunos e pais/responsáveis.
   */
  studentGuard: {
    table: "student_guard",
    columns: {
      studentProfileId: "student_profile_uid",
      guardProfileId: "guard_profile_uid",
    },
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares dos usuários.
   */
  userDietaryRestriction: {
    table: "user_dietary_restriction",
    columns: {
      dietaryRestrictionId: "dietary_restriction_id",
      profileId: "profile_uid",
    },
  },
} as const;
