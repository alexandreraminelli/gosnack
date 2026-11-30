/**
 * Nomes das tabelas e colunas do banco de dados.
 */
export const TABLES = {
  /**
   * Tabela de lanchonetes.
   */
  cafeteria: {
    table: "cafeteria",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de funcionários da lanchonete.
   */
  cafeteriaEmployee: {
    table: "cafeteria_employee",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de horário de funcionamento da lanchonete.
   */
  cafeteriaOpeningHours: {
    table: "cafeteria_opening_hours",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de categorias.
   */
  category: {
    table: "category",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de combos.
   */
  combo: {
    table: "combo",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens de combo.
   */
  comboItem: {
    table: "combo_item",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares.
   */
  dietaryRestriction: {
    table: "dietary_restriction",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de desconto.
   */
  discount: {
    table: "discount",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de pais e responsáveis.
   */
  guard: {
    table: "guard",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens do cardápio.
   */
  menuItem: {
    table: "menu_item",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de itens do pedido.
   */
  orderItem: {
    table: "order_item",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de pedidos.
   */
  orders: {
    table: "orders",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de produtos.
   */
  product: {
    table: "product",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares de produtos.
   */
  productDietaryRestriction: {
    table: "product_dietary_restriction",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de perfil de usuário.
   */
  profile: {
    table: "profile",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de avaliações de pedidos.
   */
  review: {
    table: "review",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de unidade escolar.
   */
  schoolUnit: {
    table: "school_unit",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de aluno.
   */
  student: {
    table: "student",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela da relação entre alunos e pais/responsáveis.
   */
  studentGuard: {
    table: "student_guard",
  },

  /* ------------------------------------------------------------------------ */

  /**
   * Tabela de restrições alimentares dos usuários.
   */
  userDietaryRestriction: {
    table: "user_dietary_restriction",
  },
} as const;
