import 'package:flutter/services.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:gap/gap.dart';
import 'package:gosnack_client/core/extensions/build_context_x.dart';
import 'package:gosnack_client/core/resources/icons.dart';
import 'package:gosnack_client/core/theme/dimensions/sizes.dart';
import 'package:gosnack_client/core/widgets/ui/button.dart';
import 'package:gosnack_client/core/widgets/ui/icon_widget.dart';
import 'package:gosnack_client/features/auth/presentation/bloc/auth_bloc.dart';
import 'package:gosnack_client/features/auth/presentation/validators/auth_validators.dart';
import 'package:material_ui/material_ui.dart';

/// Formulário de login com e-mail e senha.
class LoginForm extends StatefulWidget {
  // Constructors ----------------------------------------------------------- //
  /// Construtor padrão do formulário de login.
  const new({super.key});

  // Overrides -------------------------------------------------------------- //
  @override
  State<LoginForm> createState() => _LoginFormState();
}

// -------------------------------------------------------------------------- //

class _LoginFormState extends State<LoginForm> {
  // Controllers ------------------------------------------------------------ //

  final _formKey = GlobalKey<FormState>();

  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();

  // Focus Nodes ------------------------------------------------------------ //

  final _emailFocus = FocusNode();
  final _passwordFocus = FocusNode();

  // Variables -------------------------------------------------------------- //

  bool _obscurePassword = true;

  // Lifecycle Methods ------------------------------------------------------ //

  @override
  void dispose() {
    // Liberar recursos ao descartar o widget
    _emailController.dispose();
    _passwordController.dispose();
    _emailFocus.dispose();
    _passwordFocus.dispose();

    super.dispose();
  }

  // Event Handlers --------------------------------------------------------- //

  /// Função executada ao submeter o formulário.
  void _submit() {
    if (!_formKey.currentState!.validate()) return; // Validar campos

    FocusScope.of(context).unfocus(); // Fechar teclado

    // Permitir que SO ofereça opção de salvar senha
    TextInput.finishAutofillContext();

    // Executar evento do Bloc
    context.read<AuthBloc>().add(
      AuthLoginRequested(
        email: _emailController.text.trim(),
        password: _passwordController.text.trim(),
      ),
    );
  }

  /// Alternar visibilidade da senha
  void _togglePasswordVisibility() {
    setState(() => _obscurePassword = !_obscurePassword);
  }

  // Helper Methods --------------------------------------------------------- //

  // Build Method ----------------------------------------------------------- //
  @override
  Widget build(BuildContext context) {
    // Loading -------------------------------------------------------------- //
    final isLoading = context.select<AuthBloc, bool>(
      (bloc) => bloc.state is AuthLoading,
    );

    // Fields --------------------------------------------------------------- //
    final fields = <Widget>[
      // Email -------------------------------------------------------------- //
      TextFormField(
        decoration: InputDecoration(labelText: context.l10n.authEmailLabel),
        // Controle:
        controller: _emailController,
        focusNode: _emailFocus,
        enabled: !isLoading,
        validator: (value) =>
            AuthValidators.validateEmail(value, context: context),
        onFieldSubmitted: (_) => _passwordFocus.requestFocus(),
        // Teclado:
        keyboardType: TextInputType.emailAddress,
        textInputAction: TextInputAction.next,
        // Autofill:
        autofillHints: const [AutofillHints.email],
      ),

      // Senha -------------------------------------------------------------- //
      TextFormField(
        decoration: InputDecoration(
          labelText: context.l10n.authPasswordLabel,
          // Senha:
          suffix: IconButton(
            onPressed: _togglePasswordVisibility,
            icon: AppIcon(
              icon: _obscurePassword
                  ? AppIcons.hidePassword
                  : AppIcons.showPassword,
            ),
          ),
        ),
        // Controle:
        controller: _passwordController,
        focusNode: _passwordFocus,
        enabled: !isLoading,
        validator: (value) =>
            AuthValidators.validateCurrentPassword(value, context: context),
        // Senha:
        obscureText: _obscurePassword,
        // Teclado:
        keyboardType: TextInputType.visiblePassword,
        textInputAction: TextInputAction.done,
        // Autofill:
        autofillHints: const [AutofillHints.newPassword],
      ),
    ];

    return Form(
      key: _formKey,

      // Validação de campos: ao interagir
      autovalidateMode: AutovalidateMode.onUnfocus,

      // Grupo de autopreenchimento
      child: AutofillGroup(
        child: Column(
          spacing: KSizes.spacingBtwFields,
          children: [
            // Campos
            ...fields,
            const Gap(KSizes.spacingBtwFields),

            // Botão de login
            AppButton(
              label: context.l10n.authLoginSubmit,
              fullWidth: true,
              size: .xl,
              onPressed: isLoading ? null : _submit,
            ),
          ],
        ),
      ),
    );
  }
}
