/**
 * Lista de papéis de usuário no sistema.
 */
export const USER_ROLES = ["student", "teacher", "coordinator", "staff", "guardian", "employee", "manager", "admin"] as const;

/**
 * Tipagem dos papeis do usuário no sistema.
 */
export type UserRole = (typeof USER_ROLES)[number];

/**
 * Papéis que são apenas clientes do aplicativo.
 */
const CUSTOMER_ROLES: ReadonlySet<UserRole> = new Set(["student", "teacher", "coordinator", "staff"]);

/**
 * Retorna `true` se o usuário for cliente.
 */
export const isCustomerRole = (role: UserRole): boolean => CUSTOMER_ROLES.has(role);

/**
 * Papéis que são funcionários de lanchonete.
 */
const CAFETERIA_EMPLOYEE_ROLES: ReadonlySet<UserRole> = new Set(["employee", "manager"]);

/**
 * Retorna `true` se o usuário for funcionário de lanchonete.
 */
export const isCafeteriaEmployeeRole = (role: UserRole): boolean => CAFETERIA_EMPLOYEE_ROLES.has(role);
