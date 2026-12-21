import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:gap/gap.dart';
import 'package:go_router/go_router.dart';
import 'package:gosnack_client/core/di/injection_container.dart';
import 'package:gosnack_client/core/extensions/build_context_x.dart';
import 'package:gosnack_client/core/resources/icons.dart';
import 'package:gosnack_client/core/router/routes.dart';
import 'package:gosnack_client/core/theme/dimensions/sizes.dart';
import 'package:gosnack_client/core/theme/dimensions/spacing.dart';
import 'package:gosnack_client/core/widgets/common/texts/form_header.dart';
import 'package:gosnack_client/core/widgets/layout/main_appbar.dart';
import 'package:gosnack_client/core/widgets/ui/button.dart';
import 'package:gosnack_client/features/auth/presentation/bloc/auth_bloc.dart';
import 'package:gosnack_client/features/auth/presentation/widgets/login_form.dart';
import 'package:material_ui/material_ui.dart';

/// Tela de login do aplicativo.
class LoginScreen extends StatelessWidget {
  // Constructors ----------------------------------------------------------- //
  /// Construtor padrão da tela de login.
  const new({super.key});

  // Build Method ----------------------------------------------------------- //
  @override
  Widget build(BuildContext context) {
    final footer = Column(
      spacing: KSizes.spacingBtwItems,
      children: [
        // Botão de Login com o Google
        AppButton(
          label: context.l10n.authSignInWithGoogle,
          // TODO(Google): Adicionar ícone do Google
          fullWidth: true,
          variant: .secondary,
          size: .xl,
          onPressed: () {
            // TODO(Google): Implementar login com Google
          },
        ),

        // Botão de ir pra tela de cadastro
        AppButton(
          label: context.l10n.authSignUpCTA,
          icon: AppIcons.create,
          fullWidth: true,
          variant: .tertiary,
          size: .xl,
          onPressed: () {
            // TODO(Sign-Up): Navegar pra página de cadastro
            context.push(AppRoutes.signUp);
          },
        ),
        // Botão de entrar como convidado
        AppButton(
          label: context.l10n.authEnterAsGuest,
          fullWidth: true,
          variant: .outline,
          size: .lg,
          onPressed: () {
            // TODO(Guest): Ir pra página de cardápio sem autenticação
          },
        ),
      ],
    );

    return BlocProvider(
      create: (context) => sl<AuthBloc>(),
      child: BlocListener<AuthBloc, AuthState>(
        // Escutar apenas quando houver erro de autenticação
        listenWhen: (_, state) => state is AuthError,

        // Exibir uma mensagem de erro quando ocorrer um erro de autenticação
        listener: (context, state) {
          if (state is AuthError) {
            // TODO(SnackBar): Criar SnackBar customizado
            ScaffoldMessenger.of(context)
              ..hideCurrentSnackBar()
              ..showSnackBar(SnackBar(content: Text(state.message)));
          }
        },

        child: Scaffold(
          // AppBar ------------------------------------------------------------- //
          appBar: const MainAppBar(),
          // Body --------------------------------------------------------------- //
          body: SingleChildScrollView(
            child: Padding(
              padding: KSpacing.horizontalScreenPadding.copyWith(
                bottom: KSizes.md,
              ),
              child: Column(
                children: [
                  // Header ----------------------------------------------------- //
                  FormHeader(
                    title: context.l10n.authLoginTitle,
                    subtitle: context.l10n.authLoginSubTitle,
                  ),

                  // Form ------------------------------------------------------- //
                  const LoginForm(),

                  // Footer ----------------------------------------------------- //
                  const Gap(KSizes.xl2),
                  footer,
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
