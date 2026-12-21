import 'package:gosnack_client/core/theme/colors/app_palette.dart';
import 'package:gosnack_client/core/theme/colors/colors.dart';
import 'package:material_ui/material_ui.dart';

/// Esquema de cores do app para o modo claro e escuro.
abstract final class AppColorSchemes {
  // Properties ------------------------------------------------------------- //

  /// Esquema de cores do app no modo claro.
  static final ColorScheme light = _build(Brightness.light, AppPalette.light);

  /// Esquema de cores do app no modo escuro.
  static final ColorScheme dark = _build(Brightness.dark, AppPalette.dark);

  // Private Methods -------------------------------------------------------- //

  static ColorScheme _build(Brightness brightness, AppPalette palette) {
    return ColorScheme(
      brightness: brightness,

      // Iguais Nos Dois Temas ---------------------------------------------- //
      primary: AppColors.primary,
      onPrimary: AppColors.primaryForeground,

      error: palette.danger,
      onError: palette.dangerForeground,

      // Variam Com O Tema -------------------------------------------------- //
      secondary: palette.defaultColor,
      onSecondary: palette.defaultForeground,

      surface: palette.background,
      onSurface: palette.foreground,
      onSurfaceVariant: palette.muted,
      surfaceContainerLow: palette.surface,
      surfaceContainer: palette.surfaceSecondary,
      surfaceContainerHigh: palette.surfaceTertiary,
      surfaceContainerHighest: palette.surfaceTertiary,

      outline: palette.defaultColor,
      outlineVariant: palette.separatorSecondary,
    );
  }
}
